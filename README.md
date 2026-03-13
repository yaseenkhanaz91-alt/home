# home

GitHub Copilot Chat setup helper.

## Fixing “Chat took too long to get ready”

If VS Code shows **“Chat took too long to get ready. Please ensure you are signed in to GitHub and that the extension GitHub.copilot-chat is installed and enabled. Click restart to try again if this issue persists.”**, use the checklist below:

1. Sign in: open VS Code Accounts (bottom-left), choose **Sign in to GitHub**, and confirm the account shows as **Signed In**.
2. Install Copilot Chat: in the Extensions view, search for **GitHub.copilot-chat** and install; also ensure **GitHub.copilot** is present.
3. Enable the extensions: if either is disabled, click **Enable** and reload the window.
4. Restart: run **Developer: Reload Window** or fully restart VS Code to reinitialize Copilot Chat.
5. If it still fails, briefly disable any network proxy/VPN or firewall rule that might block GitHub domains, then retry.

## Quick verification

- Accounts menu shows your GitHub login.
- Extensions view lists **GitHub Copilot Chat** as **Enabled** with no errors.
- The Copilot status bar icon appears without warning badges after reload.
