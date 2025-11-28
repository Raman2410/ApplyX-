# Login and get token
$loginBody = @{
    email = "test@example.com"
    password = "Test123!"
} | ConvertTo-Json

$loginResponse = Invoke-RestMethod -Uri "http://localhost:5000/api/auth/login" -Method POST -Body $loginBody -ContentType "application/json"
$token = $loginResponse.token
Write-Host "Token obtained: $($token.Substring(0, 20))..."

# Upload resume
$resumePath = "d:\AllProjects\jobtracker\test_resume.pdf"
$boundary = [System.Guid]::NewGuid().ToString()
$LF = "`r`n"

# Read file content
$fileBytes = [System.IO.File]::ReadAllBytes($resumePath)
$fileContent = [System.Text.Encoding]::GetEncoding("iso-8859-1").GetString($fileBytes)

# Build multipart form data
$bodyLines = (
    "--$boundary",
    "Content-Disposition: form-data; name=`"resume`"; filename=`"test_resume.pdf`"",
    "Content-Type: application/pdf$LF",
    $fileContent,
    "--$boundary",
    "Content-Disposition: form-data; name=`"isPrimary`"$LF",
    "true",
    "--$boundary--$LF"
) -join $LF

# Upload
$headers = @{
    "Authorization" = "Bearer $token"
}

try {
    $uploadResponse = Invoke-RestMethod -Uri "http://localhost:5000/api/resumes" -Method POST -Headers $headers -ContentType "multipart/form-data; boundary=$boundary" -Body $bodyLines
    Write-Host "Resume uploaded successfully!"
    Write-Host ($uploadResponse | ConvertTo-Json -Depth 10)
} catch {
    Write-Host "Error uploading resume:"
    Write-Host $_.Exception.Message
    Write-Host $_.ErrorDetails.Message
}
