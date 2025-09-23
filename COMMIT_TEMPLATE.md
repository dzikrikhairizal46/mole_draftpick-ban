# Commit Message Template untuk Deutsch Lernen Platform

## Format Commit Message:
<type>(<scope>): <description>

## Types:
- feat: Fitur baru
- fix: Perbaikan bug
- docs: Perubahan dokumentasi
- style: Perubahan formatting (tidak mengubah kode)
- refactor: Perubahan kode yang tidak menambah fitur atau perbaikan bug
- test: Menambah atau memperbaiki test
- chore: Perubahan build process atau dependency

## Contoh:

### Fitur Baru:
feat(auth): tambahkan login dengan Google OAuth
feat(learning): implementasi modul reading baru
feat(gamification): tambahkan sistem achievement badges

### Perbaikan Bug:
fix(auth): perbaiki session timeout issue
fix(database): resolve Prisma connection error
fix(ui): perbaiki responsive design pada mobile

### Dokumentasi:
docs(readme): update installation instructions
docs(api): tambahkan dokumentasi endpoint baru

### Refactoring:
 refactor(auth): simplify authentication flow
 refactor(ui): extract reusable components

### Testing:
test(auth): tambahkan unit test untuk login
test(api): tambahkan integration test untuk progress endpoint

### Maintenance:
chore(deps): update Next.js ke versi terbaru
chore(build): optimize webpack configuration

## Contoh Commit Message Lengkap:

feat(learning): implementasi modul conversation dengan AI

- Tambahkan conversation partner dengan AI response
- Implementasi real-time chat dengan Socket.IO
- Tambahkan scoring system untuk conversation practice
- Update UI dengan chat interface yang lebih intuitif
- Tambahkan loading states dan error handling

🤖 Generated with [Claude Code](https://claude.ai/code)

Co-Authored-By: Claude <noreply@anthropic.com>