# Script para solucionar errores de build de Next.js
# Ejecutar: .\fix-build.ps1

Write-Host "1. Cierra el servidor de desarrollo (npm run dev) si está corriendo." -ForegroundColor Yellow
Write-Host "2. Cierra Cursor/VS Code temporalmente si el error persiste." -ForegroundColor Yellow
Write-Host ""

# Eliminar caché
Write-Host "Eliminando carpeta .next..." -ForegroundColor Cyan
Remove-Item -Recurse -Force .next -ErrorAction SilentlyContinue

Write-Host "Eliminando node_modules\.cache..." -ForegroundColor Cyan
Remove-Item -Recurse -Force node_modules\.cache -ErrorAction SilentlyContinue

Write-Host ""
Write-Host "Listo. Ahora ejecuta: npm run dev" -ForegroundColor Green
Write-Host "O para build: npm run build" -ForegroundColor Green
