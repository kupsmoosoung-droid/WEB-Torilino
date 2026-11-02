# SINKRONISASI DATA DARI DOWNLOADS KE PROYEK TORILINO
$dl = Join-Path ([Environment]::GetFolderPath('UserProfile')) 'Downloads'
$targetJs = Join-Path $PSScriptRoot 'js\data.js'
$dlJs = Join-Path $dl 'data.js'

if (Test-Path $dlJs) {
    Write-Host "[INFO] Menemukan file data.js terbaru di folder Downloads!" -ForegroundColor Green
    Copy-Item $dlJs -Destination $targetJs -Force
    Remove-Item $dlJs -Force
    Write-Host "[BERHASIL] File js/data.js lokal telah diperbarui dari Downloads." -ForegroundColor Green
} else {
    $backups = Get-ChildItem -Path $dl -Filter 'torilino_backup_*.json' -ErrorAction SilentlyContinue | Sort-Object LastWriteTime -Descending
    if ($backups -and $backups.Count -gt 0) {
        $latest = $backups[0]
        Write-Host ("[INFO] Menemukan file cadangan " + $latest.Name + " di folder Downloads!") -ForegroundColor Green
        $jsonContent = [System.IO.File]::ReadAllText($latest.FullName, [System.Text.Encoding]::UTF8)
        $ts = [DateTimeOffset]::UtcNow.ToUnixTimeMilliseconds()
        $jsText = @"
/**
 * SANGGAR SENI TORILINO - DATA MANAGEMENT STORE
 * Automatically synced from admin backup: $($latest.Name)
 */

const TORILINO_DEFAULT_DATA = $jsonContent;

const STORAGE_KEY = 'torilino_site_data_v$ts';

function getTorilinoData() {
  try {
    for (let i = 1; i <= 50; i++) {
      const oldKey = 'torilino_site_data_v' + i;
      if (localStorage.getItem(oldKey) && oldKey !== STORAGE_KEY) {
        localStorage.removeItem(oldKey);
      }
    }
    const raw = localStorage.getItem(STORAGE_KEY);
    let data;
    if (!raw) {
      saveTorilinoData(TORILINO_DEFAULT_DATA);
      data = JSON.parse(JSON.stringify(TORILINO_DEFAULT_DATA));
    } else {
      data = JSON.parse(raw);
    }
    if (data && data.berita) {
      data.berita.forEach(b => {
        if (!b.images || !Array.isArray(b.images) || b.images.length === 0) {
          b.images = b.image ? [b.image] : ['assets/images/padiatapa-bainaa-1.jpg'];
        }
      });
    }
    return data;
  } catch (e) {
    return JSON.parse(JSON.stringify(TORILINO_DEFAULT_DATA));
  }
}

function saveTorilinoData(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    window.dispatchEvent(new Event('torilino-data-updated'));
    return true;
  } catch (e) { return false; }
}

function resetTorilinoData() {
  saveTorilinoData(TORILINO_DEFAULT_DATA);
}
"@
        $utf8NoBom = New-Object System.Text.UTF8Encoding($false)
        [System.IO.File]::WriteAllText($targetJs, $jsText, $utf8NoBom)
        Write-Host "[BERHASIL] js/data.js lokal telah diperbarui dari cadangan admin." -ForegroundColor Green
    } else {
        Write-Host "[INFO] Tidak ada file pembaruan baru di folder Downloads. Menggunakan file data.js lokal saat ini." -ForegroundColor Gray
    }
}