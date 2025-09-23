#!/bin/bash

# Script untuk generate downloadable package
# Jalankan script ini untuk membuat ZIP file yang siap diupload ke GitHub

echo "📦 Membuat package untuk upload ke GitHub..."

# Buat direktori temporary
mkdir -p deutsch-lernen-package

# Copy file-file penting
echo "📁 Menyalin file-file konfigurasi..."
cp package.json deutsch-lernen-package/
cp package-lock.json deutsch-lernen-package/
cp next.config.ts deutsch-lernen-package/
cp tsconfig.json deutsch-lernen-package/
cp tailwind.config.ts deutsch-lernen-package/
cp .gitignore deutsch-lernen-package/
cp README.md deutsch-lernen-package/
cp COMMIT_TEMPLATE.md deutsch-lernen-package/

# Copy source code
echo "📁 Menyalin source code..."
cp -r src/ deutsch-lernen-package/
cp -r prisma/ deutsch-lernen-package/
cp -r public/ deutsch-lernen-package/
cp -r components.json deutsch-lernen-package/
cp -r postcss.config.mjs deutsch-lernen-package/
cp -r eslint.config.mjs deutsch-lernen-package/

# Copy dokumentasi tambahan
echo "📁 Menyalin dokumentasi..."
cp deploy-to-github.sh deutsch-lernen-package/
mkdir -p deutsch-lernen-package/.github/workflows
cp .github/workflows/deploy.yml deutsch-lernen-package/.github/workflows/

# Buat ZIP file
echo "📦 Membuat ZIP file..."
cd deutsch-lernen-package
zip -r ../deutsch-lernen-platform.zip .
cd ..

# Hapus direktori temporary
rm -rf deutsch-lernen-package/

echo "✅ Package berhasil dibuat: deutsch-lernen-platform.zip"
echo ""
echo "Cara upload ke GitHub:"
echo "1. Download file deutsch-lernen-platform.zip"
echo "2. Extract file ZIP tersebut"
echo "3. Buat repository baru di GitHub"
echo "4. Upload semua file ke repository GitHub"
echo "5. Commit dengan message: 'Initial commit: Deutsch Lernen Platform'"