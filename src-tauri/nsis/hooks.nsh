; Custom Notchtiva NSIS installer styling and copy (injected after MUI2.nsh, before pages).
!define MUI_WELCOMEFINISHPAGE_BITMAP_NOSTRETCH
!define MUI_HEADERIMAGE_BITMAP_NOSTRETCH
!define MUI_HEADERIMAGE_RIGHT
!define MUI_ABORTWARNING

; Sleek dark install-log console inside the progress page
!define MUI_INSTFILESPAGE_COLORS "F3F3F1 0D0F13"

; Clean, concise Welcome and Finish pages
!define MUI_WELCOMEPAGE_TITLE "Install Notchtiva"
!define MUI_WELCOMEPAGE_TITLE_3LINES
!define MUI_WELCOMEPAGE_TEXT "A lightweight top-edge overlay featuring optical Liquid Glass, Bezel Notch mode, music with synced lyrics, quick tools, prayer times, and hydration tracking.$\r$\n$\r$\nInstalls for your user account (no admin UAC prompt required).$\r$\n$\r$\nClick Next to continue."

!define MUI_FINISHPAGE_TITLE "Notchtiva is ready"
!define MUI_FINISHPAGE_TITLE_3LINES
!define MUI_FINISHPAGE_TEXT "Notchtiva has been installed cleanly for your Windows user account.$\r$\n$\r$\nHover the top edge of your screen or press Ctrl+Alt+N to open the island. Startup launch remains off until you enable it in Settings."

!macro NSIS_HOOK_POSTINSTALL
  ; Autostart stays disabled by default; users opt in via Settings > System & Keys > Run on Windows Startup.
!macroend
