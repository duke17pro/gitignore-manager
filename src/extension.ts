import * as vscode from 'vscode';
import * as fs from 'fs';
import * as path from 'path';
import { GitignoreManager } from './gitignore-manager';

export function activate(context: vscode.ExtensionContext) {
    const gitignoreManager = new GitignoreManager();

    let addToGitignoreDisposable = vscode.commands.registerCommand(
        'gitignore-manager.addToGitignore',
        (uri: vscode.Uri, uris: vscode.Uri[]) => {
            const filesToAdd = uris && uris.length > 0 ? uris : [uri];
            filesToAdd.forEach(fileUri => {
                gitignoreManager.addToGitignore(fileUri);
            });
        }
    );

    let removeFromGitignoreDisposable = vscode.commands.registerCommand(
        'gitignore-manager.removeFromGitignore',
        (uri: vscode.Uri, uris: vscode.Uri[]) => {
            const filesToRemove = uris && uris.length > 0 ? uris : [uri];
            filesToRemove.forEach(fileUri => {
                gitignoreManager.removeFromGitignore(fileUri);
            });
        }
    );

    let createGitignoreDisposable = vscode.commands.registerCommand(
        'gitignore-manager.createGitignore',
        (uri: vscode.Uri) => {
            gitignoreManager.createGitignore(uri);
        }
    );

    let addNoteMdToGitignoreDisposable = vscode.commands.registerCommand(
        'gitignore-manager.addNoteMdToGitignore',
        (uri: vscode.Uri) => {
            gitignoreManager.addNoteMdToGitignore(uri);
        }
    );

    context.subscriptions.push(
        addToGitignoreDisposable,
        removeFromGitignoreDisposable,
        createGitignoreDisposable,
        addNoteMdToGitignoreDisposable
    );
}

export function deactivate() {}
