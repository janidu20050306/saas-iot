import { PrismaClient, OrgPlan, DeviceCategory } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // 1. Create Organization
  const org = await prisma.organization.create({
    data: {
      name: 'Global Industrial Solutions',
      plan: OrgPlan.enterprise,
      costPerKwh: 0.12,
      timezone: 'America/New_York',
    }
  });

  // 2. Create Locations
  const loc1 = await prisma.location.create({
    data: {
      orgId: org.id,
      name: 'Northeast Manufacturing Hub',
      address: '123 Industrial Way, Scranton, PA',
      timezone: 'America/New_York',
      businessHours: { start: '06:00', end: '22:00', days: [1, 2, 3, 4, 5] }
    }
  });

  // 3. Create Devices
  await prisma.device.createMany({
    data: [
      {
        orgId: org.id,
        locationId: loc1.id,
        name: 'Main Incoming Meter',
        deviceType: DeviceCategory.smart_meter,
        manufacturer: 'Schneider Electric',
        model: 'PowerLogic PM5000',
        metadata: { circuit_id: 'MAIN-01', phase: '3-phase' }
      },
      {
        orgId: org.id,
        locationId: loc1.id,
        name: 'HVAC System A',
        deviceType: DeviceCategory.hvac,
        manufacturer: 'Trane',
        model: 'Voyager III',
        metadata: { rated_capacity_kw: 150 }
      },
      {
        orgId: org.id,
        locationId: loc1.id,
        name: 'Production Line 1 - Motor',
        deviceType: DeviceCategory.machinery,
        manufacturer: 'ABB',
        model: 'M3BP 355',
        metadata: { rated_power: '250kW' }
      }
    ]
  });

  console.log('✅ Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
