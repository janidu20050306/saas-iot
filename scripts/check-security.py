import os
import re

def audit():
    has_errors = False
    print("\033[96m🔍 Auditing EnergyPulse Security...\033[0m")

    # 1. Check for .env file
    if os.path.exists(".env"):
        print("\033[92m[✅] .env file exists.\033[0m")
    else:
        print("\033[91m[❌] .env file missing!\033[0m")
        has_errors = True

    # 2. Check for hardcoded secrets in compose
    if os.path.exists("docker-compose.yml"):
        with open("docker-compose.yml", "r") as f:
            content = f.read()
            # Check if POSTGRES_PASSWORD exists but doesn't have ${
            if re.search(r"POSTGRES_PASSWORD=(?!\$\{)", content):
                print("\033[91m[❌] Hardcoded POSTGRES_PASSWORD found in docker-compose.yml!\033[0m")
                has_errors = True
            else:
                print("\033[92m[✅] No hardcoded passwords in docker-compose.yml.\033[0m")
            
            # 3. Check for public port bindings
            if "0.0.0.0:" in content:
                print("\033[91m[❌] Public port binding (0.0.0.0) found in docker-compose.yml!\033[0m")
                has_errors = True
            else:
                print("\033[92m[✅] No public 0.0.0.0 port bindings found.\033[0m")

    # 4. Check for .gitignore protection
    if os.path.exists(".gitignore"):
        with open(".gitignore", "r") as f:
            ignore = f.read().splitlines()
            if ".env" in [line.strip() for line in ignore]:
                print("\033[92m[✅] .env is protected by .gitignore.\033[0m")
            else:
                print("\033[91m[❌] .env NOT found in .gitignore!\033[0m")
                has_errors = True

    if has_errors:
        print("\n\033[91m⚠️ Security audit failed. Please review the findings above.\033[0m")
        exit(1)
    else:
        print("\n\033[92m💎 Security audit passed. Infrastructure is hardened.\033[0m")
        exit(0)

if __name__ == "__main__":
    audit()
