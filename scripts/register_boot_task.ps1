$taskName = "LandingPage_NextJS"
$cmdPath = "C:\Users\Administrator\Desktop\landing_page\start-landing.cmd"
$workDir = "C:\Users\Administrator\Desktop\landing_page"

# Action
$action = New-ScheduledTaskAction -Execute "cmd.exe" -Argument "/c `"$cmdPath`"" -WorkingDirectory $workDir

# Triggers: 1 at Boot (with 15s delay) and 1 at Logon
$bootTrigger = New-ScheduledTaskTrigger -AtStartup
$bootTrigger.Delay = 'PT15S'

$logonTrigger = New-ScheduledTaskTrigger -AtLogOn

# Principal: Highest privileges under SYSTEM (guarantees running before/without login)
$principal = New-ScheduledTaskPrincipal -UserId "NT AUTHORITY\SYSTEM" -LogonType ServiceAccount -RunLevel Highest

# Settings: Never time out, restart on failure up to 99 times, ignore battery restrictions
$settings = New-ScheduledTaskSettingsSet -AllowStartIfOnBatteries `
                                        -DontStopIfGoingOnBatteries `
                                        -StartWhenAvailable `
                                        -RestartInterval (New-TimeSpan -Minutes 1) `
                                        -RestartCount 99 `
                                        -ExecutionTimeLimit (New-TimeSpan -Days 0) `
                                        -Priority 4

# Unregister old task if exists
Unregister-ScheduledTask -TaskName $taskName -Confirm:$false -ErrorAction SilentlyContinue

# Register the new robust task
Register-ScheduledTask -TaskName $taskName `
                       -Action $action `
                       -Trigger @($bootTrigger, $logonTrigger) `
                       -Principal $principal `
                       -Settings $settings `
                       -Description "Auto start nemarkdigital.com Next.js production server on port 3020 at boot and keep running 24/7"

Write-Host "Scheduled task $taskName registered successfully!"
