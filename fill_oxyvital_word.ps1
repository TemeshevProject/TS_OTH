$ErrorActionPreference = 'Stop'
. (Join-Path $PSScriptRoot 'fill_ts_helpers.ps1')

$folder = $env:OXYVITAL_FOLDER
$template = $env:OXYVITAL_TEMPLATE
$output = $env:OXYVITAL_OUTPUT
if (-not $folder -or -not $template -or -not $output) { throw 'Missing OXYVITAL_FOLDER, OXYVITAL_TEMPLATE or OXYVITAL_OUTPUT environment variables' }
if (-not $env:OXYVITAL_TRADE_NAME) { throw 'Missing OXYVITAL_TRADE_NAME environment variable' }

Copy-Item -LiteralPath $template -Destination $output -Force

$componentsFile = if ($env:OXYVITAL_COMPONENTS) { $env:OXYVITAL_COMPONENTS } else { Join-Path $folder 'oxyvital_components.json' }
$components = Get-Content $componentsFile -Raw -Encoding UTF8 | ConvertFrom-Json
$main = Get-Content (Join-Path $folder 'oxyvital_main.json') -Raw -Encoding UTF8 | ConvertFrom-Json

$block1 = @{
    TradeName = $env:OXYVITAL_TRADE_NAME
    ProducerName = 'Tesa Medikal Saglik Hizmetleri SAN. TIC. LTD. STI.'
    CountryName = (
        [char]0x0422 + [char]0x0423 + [char]0x0420 + [char]0x0426 + [char]0x0418 + [char]0x042F
    )
    RegNumber = $main.regNumber
    RegDate = $main.regDate
    ValidUntil = (Get-RegistryValidUntil $main)
}

$section4File = if ($env:OXYVITAL_SECTION4_FILE) { $env:OXYVITAL_SECTION4_FILE } else { Join-Path $folder 'section4.txt' }
$section4 = (Get-Content -LiteralPath $section4File -Raw -Encoding UTF8).Trim()

Get-Process WINWORD -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
Start-Sleep -Seconds 1

$word = New-Object -ComObject Word.Application
$word.Visible = $false
$doc = $word.Documents.Open($output)
$t = $doc.Tables.Item(1)

$block4Row = Get-Block4Row -Table $t

Set-Block1Cell -Table $t -WordApp $word -Block1 $block1
$block2Text = if ($env:OXYVITAL_BLOCK2_FILE -and (Test-Path -LiteralPath $env:OXYVITAL_BLOCK2_FILE)) {
    (Get-Content -LiteralPath $env:OXYVITAL_BLOCK2_FILE -Raw -Encoding UTF8).Trim()
} else {
    $main.purpose
}
Set-Block2Cell -Table $t -Purpose $block2Text
Set-Block4Cell -Table $t -Text $section4 | Out-Null

Remove-ExtraComponentTemplateRows -Table $t -WordApp $word -Block4Row $block4Row
Remove-UnusedComponentRows -Table $t -WordApp $word -ComponentCount $components.Count
Add-ExtraComponentRows -Table $t -WordApp $word -ComponentCount $components.Count
Fill-ComponentRows -Table $t -Components $components

Clear-DocumentHighlight -Doc $doc
$doc.Save()
$doc.Close()
$word.Quit()
[System.Runtime.Interopservices.Marshal]::ReleaseComObject($word) | Out-Null
Write-Output "Saved: $output"