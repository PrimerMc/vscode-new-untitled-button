const vscode = require("vscode");

function activate(context) {
  context.subscriptions.push(
    vscode.commands.registerCommand("newUntitledButton.newFile", () =>
      vscode.commands.executeCommand("workbench.action.files.newUntitledFile")
    )
  );
}

module.exports = { activate };
