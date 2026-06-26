import * as vscode from 'vscode';
import { exec } from 'child_process';

export function activate(context: vscode.ExtensionContext) {
  let disposable = vscode.commands.registerCommand('open-in-browser-md.open', (uri: vscode.Uri) => {
    const filePath = uri?.fsPath;
    if (!filePath) {
      vscode.window.showErrorMessage('No file selected');
      return;
    }

    openInChrome(filePath);
  });

  context.subscriptions.push(disposable);
}

function openInChrome(filePath: string) {
  const chromePaths = {
    darwin: 'open -a "Google Chrome"',
    win32: 'start chrome',
    linux: 'google-chrome'
  };

  const platform = process.platform as keyof typeof chromePaths;
  const command = chromePaths[platform];

  if (!command) {
    vscode.window.showErrorMessage(`Unsupported platform: ${process.platform}`);
    return;
  }

  exec(`${command} "${filePath}"`, (error) => {
    if (error) {
      vscode.window.showErrorMessage(`Failed to open Chrome: ${error.message}`);
    }
  });
}

export function deactivate() {}
