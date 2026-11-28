
#!/usr/bin/env bash

set -e

# ==========================================
# NODE.JS CHECK
# ==========================================

install_node() {
    if ! command -v curl >/dev/null 2>&1; then
        echo "curl is required."
        exit 1
    fi

    curl -fsSL https://fnm.vercel.app/install | bash

    export PATH="$HOME/.local/share/fnm:$HOME/.fnm:$PATH"

    eval "$(fnm env --shell bash)"

    fnm install --lts
    fnm use --lts
}

if ! command -v node >/dev/null 2>&1; then
    read -r -p "Node.js is missing. Install it? (y/n): " answer

    if [[ "${answer,,}" == "y" ]]; then
        install_node
    else
        exit 1
    fi
fi

if ! command -v npm >/dev/null 2>&1; then
    echo "npm is missing."
    exit 1
fi

echo "Node: $(node -v)"
echo "NPM: $(npm -v)"


# ==========================================
# PROJECT INITIALIZATION
# ==========================================

initialize_project() {
    if [[ ! -f package.json ]]; then
        npm init -y
    fi

    mkdir -p src
}


# ==========================================
# TYPESCRIPT CONFIGURATION
# ==========================================

configure_typescript() {
    cat > tsconfig.json <<'EOF'
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "rootDir": "./src",
    "outDir": "./dist",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "verbatimModuleSyntax": false,
    "types": ["node"],
    "noUncheckedIndexedAccess": true,
    "exactOptionalPropertyTypes": true
  },
  "include": ["src"],
  "exclude": ["node_modules", "dist"]
}
EOF
}


# ==========================================
# PACKAGE CONFIGURATION
# ==========================================

configure_package() {
    npm pkg set "type=module"
    npm pkg set "main=dist/$ENTRY.js"
    npm pkg set "scripts.dev=nodemon --watch src --ext ts,json --exec tsx src/$ENTRY.ts"
    npm pkg set "scripts.build=tsc"
    npm pkg set "scripts.check=tsc --noEmit"
    npm pkg set "scripts.start=node dist/$ENTRY.js"
}


# ==========================================
# GITIGNORE
# ==========================================

configure_gitignore() {
    touch .gitignore

    for item in node_modules dist .env; do
        if ! grep -qxF "$item/" .gitignore; then
            echo "$item/" >> .gitignore
        fi
    done
}


# ==========================================
# LEVEL 1 - TYPESCRIPT
# ==========================================

installForLvlOne() {
    initialize_project

    npm install -D typescript @types/node

    configure_typescript

    echo "Level 1 completed."
}


# ==========================================
# LEVEL 2 - EXPRESS
# ==========================================

installForLvlTwo() {
    installForLvlOne

    npm install express

    npm install -D tsx nodemon @types/express

    read -r -p "Enter entry filename (without extension): " ENTRY

    ENTRY="${ENTRY:-server}"

    if [[ ! "$ENTRY" =~ ^[a-zA-Z0-9_-]+$ ]]; then
        echo "Invalid filename."
        exit 1
    fi

    touch "src/$ENTRY.ts"

    configure_package

    echo "Level 2 completed."
}


# ==========================================
# LEVEL 3 - PROJECT STRUCTURE
# ==========================================

installForLvlThree() {
    installForLvlTwo

    mkdir -p \
        src/models \
        src/controllers \
        src/routes \
        src/middleware

    echo "Level 3 completed."
}


# ==========================================
# LEVEL 4 - MONGODB & SWAGGER
# ==========================================

installForLvlFour() {
    installForLvlThree

    npm install mongoose dotenv swagger-jsdoc swagger-ui-express

    npm install -D \
        @types/swagger-jsdoc \
        @types/swagger-ui-express

    mkdir -p src/config

    touch \
        src/config/db.ts \
        src/config/swagger.ts

    if [[ ! -f .env ]]; then
        cat > .env <<'EOF'
PORT=3000
MONGO_URI=
EOF
    fi

    if [[ ! -f .env.example ]]; then
        cat > .env.example <<'EOF'
PORT=3000
MONGO_URI=your-mongodb-atlas-connection-string
EOF
    fi

    echo "Level 4 completed."
}


# ==========================================
# LEVEL 5 - AUTHENTICATION
# ==========================================

installForLvlFive() {
    installForLvlFour

    npm install cookie-parser jsonwebtoken

    npm install -D \
        @types/cookie-parser \
        @types/jsonwebtoken

    touch src/middleware/auth.middleware.ts

    if ! grep -q '^JWT_SECRET=' .env; then
        echo "JWT_SECRET=" >> .env
    fi

    if ! grep -q '^JWT_EXPIRES_IN=' .env; then
        echo "JWT_EXPIRES_IN=1d" >> .env
    fi

    cat >> .env.example <<'EOF'
JWT_SECRET=your-secret-key
JWT_EXPIRES_IN=1d
EOF

    echo "Level 5 completed."
}


# ==========================================
# LEVEL SELECTION
# ==========================================

echo ""
echo "======================================"
echo "     starting setup"
echo "======================================"
echo ""
echo "1. TypeScript"
echo "2. Express"
echo "3. Project Structure"
echo "4. MongoDB + Swagger"
echo "5. Authentication"
echo ""

while true
do
    read -r -p "Choose your level (1-5): " lvl

    if [[ "$lvl" =~ ^[1-5]$ ]]; then
        break
    fi

    echo "Invalid level. Choose between 1 and 5."
done


case "$lvl" in
    1) installForLvlOne ;;
    2) installForLvlTwo ;;
    3) installForLvlThree ;;
    4) installForLvlFour ;;
    5) installForLvlFive ;;
esac

configure_gitignore

echo ""
echo "======================================"
echo "       SETUP COMPLETED!"
echo "======================================"
echo ""
echo "Generated project structure:"
find src -print | sort
echo ""
echo "Available commands:"
echo "npm run build"
echo "npm run check"

if [[ "$lvl" -ge 2 ]]; then
    echo "npm run dev"
    echo "npm start"
fi

