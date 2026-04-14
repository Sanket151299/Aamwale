$port = 8080
$path = "c:\Google Antigravity"
$listener = New-Object Net.HttpListener
$listener.Prefixes.Add("http://localhost:$port/")
$listener.Start()
Write-Host "Listening on http://localhost:$port/ ..."

while ($true) {
    try {
        $context = $listener.GetContext()
        $request = $context.Request
        $response = $context.Response

        $urlPath = $request.Url.LocalPath.TrimStart("/")
        if ($urlPath -eq "") { $urlPath = "index.html" }
        $fullPath = Join-Path $path $urlPath

        if (Test-Path $fullPath -PathType Leaf) {
            $ext = [IO.Path]::GetExtension($fullPath)
            if ($ext -eq ".css") { $response.ContentType = "text/css" }
            elseif ($ext -eq ".js") { $response.ContentType = "text/javascript" }
            elseif ($ext -eq ".png") { $response.ContentType = "image/png" }
            else { $response.ContentType = "text/html" }
            
            $bytes = [IO.File]::ReadAllBytes($fullPath)
            $response.ContentLength64 = $bytes.Length
            $response.OutputStream.Write($bytes, 0, $bytes.Length)
        } else {
            $response.StatusCode = 404
        }
    } catch {
        # ignore context errors and continue
    } finally {
        if ($response) { $response.Close() }
    }
}
