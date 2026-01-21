import React from 'react';

export default function WorktreeArchitectureTab() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-blue-900/30 border border-blue-700/50 rounded-lg p-6">
        <h2 className="text-2xl font-bold text-blue-400 mb-2">Worktree Architecture Research</h2>
        <p className="text-gray-300">
          Deep analysis of VK worktree architecture and how it works on Fly.io. Created Jan 18, 2026.
          This research informed our understanding of skip_worktree and Jarvis mode implementation.
        </p>
      </div>

      {/* Current Error */}
      <div className="bg-card rounded-lg p-6 border border-gray-700">
        <h3 className="text-xl font-semibold text-red-400 mb-4">🔴 Current Error</h3>
        <pre className="bg-[#1a1a1a] p-4 rounded text-sm text-gray-300 overflow-x-auto">
{`{
  "success": false,
  "message": "ContainerError: Invalid repository: git command failed:
    --- stdout
    Preparing worktree (new branch 'vk/b163-hi')
    fatal: a branch named 'vk/b163-hi' already exists"
}`}
        </pre>
        <p className="text-gray-400 mt-4">
          This error happens when trying to start a workspace session. The branch exists but the worktree doesn't.
        </p>
      </div>

      {/* Root Cause Analysis */}
      <div className="bg-card rounded-lg p-6 border border-gray-700">
        <h3 className="text-xl font-semibold text-yellow-400 mb-4">🔍 Root Cause Analysis</h3>

        <div className="space-y-6">
          {/* The Core Problem */}
          <div className="bg-[#252525] rounded-lg p-4">
            <h4 className="text-lg font-semibold text-white mb-3">The Core Problem: Orphaned Branches</h4>
            <p className="text-gray-300 mb-4">
              VK has a fundamental design assumption that breaks on Fly.io:
            </p>
            <div className="bg-[#1a1a1a] p-4 rounded border-l-4 border-red-500">
              <p className="text-gray-300">
                <strong className="text-red-400">Assumption:</strong> Git branches and their worktrees live together.
                <br/><br/>
                <strong className="text-red-400">Reality on Fly.io:</strong> Branches persist (in /data volume), but worktrees were deleted (from ephemeral /var/tmp).
              </p>
            </div>
          </div>

          {/* The Timeline */}
          <div className="bg-[#252525] rounded-lg p-4">
            <h4 className="text-lg font-semibold text-white mb-3">What Happened (Timeline)</h4>
            <ol className="space-y-3 text-gray-300 list-decimal list-inside">
              <li><strong>Jan 17:</strong> First workspace created on Fly.io, worktree at <code className="text-blue-300">/var/tmp/vibe-kanban/worktrees/</code></li>
              <li><strong>Machine stopped:</strong> Fly.io machine auto-stopped (ephemeral /var/tmp wiped)</li>
              <li><strong>Jan 18:</strong> Machine restarted - /var/tmp is empty, but <code className="text-blue-300">/data/agent/react-test/.git/refs/heads/vk/*</code> still has branches</li>
              <li><strong>We set VK_TEMP_DIR=/data/worktrees:</strong> New worktrees go to persistent storage</li>
              <li><strong>Problem:</strong> VK tries to create worktree for existing branch → git says "branch already exists"</li>
            </ol>
          </div>

          {/* The Git State */}
          <div className="bg-[#252525] rounded-lg p-4">
            <h4 className="text-lg font-semibold text-white mb-3">Current Git State on Fly.io</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-[#1a1a1a] p-4 rounded">
                <h5 className="text-green-400 font-semibold mb-2">✅ What EXISTS</h5>
                <ul className="text-gray-300 text-sm space-y-1">
                  <li>• /data/agent/react-test/.git/ (full git repo)</li>
                  <li>• /data/agent/react-test/.git/refs/heads/vk/* (branches)</li>
                  <li>• /data/worktrees/worktrees/ (empty folders)</li>
                  <li>• /data/agent/db.sqlite (session data)</li>
                </ul>
              </div>
              <div className="bg-[#1a1a1a] p-4 rounded">
                <h5 className="text-red-400 font-semibold mb-2">❌ What's MISSING</h5>
                <ul className="text-gray-300 text-sm space-y-1">
                  <li>• /data/agent/react-test/.git/worktrees/ (metadata folder)</li>
                  <li>• Actual worktree checkouts in /data/worktrees/</li>
                  <li>• Linkage between branches and worktrees</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* VK Worktree Architecture */}
      <div className="bg-card rounded-lg p-6 border border-gray-700">
        <h3 className="text-xl font-semibold text-blue-400 mb-4">📐 VK Worktree Architecture</h3>

        <div className="space-y-6">
          {/* The Flow */}
          <div className="bg-[#252525] rounded-lg p-4">
            <h4 className="text-lg font-semibold text-white mb-3">How VK Creates a Workspace</h4>
            <pre className="bg-[#1a1a1a] p-4 rounded text-sm text-gray-300 overflow-x-auto">
{`1. User clicks "Start Session" on a task
   ↓
2. API calls ensure_container_exists()
   [crates/local-deployment/src/container.rs:979]
   ↓
3. WorkspaceManager::ensure_workspace_exists()
   [crates/services/src/services/workspace_manager.rs:141]
   ↓
4. For each repo: WorktreeManager::ensure_worktree_exists()
   [crates/services/src/services/worktree_manager.rs:90]
   ↓
5. Checks is_worktree_properly_set_up()
   [worktree_manager.rs:158]
   ↓
6. If not set up: recreate_worktree_internal()
   [worktree_manager.rs:121]
   ↓
7. comprehensive_worktree_cleanup_async() → git worktree add
   ↓
8. ERROR: "a branch named 'vk/xxx' already exists"`}
            </pre>
          </div>

          {/* Key Functions */}
          <div className="bg-[#252525] rounded-lg p-4">
            <h4 className="text-lg font-semibold text-white mb-3">Key Code Paths</h4>

            <div className="space-y-4">
              <div className="bg-[#1a1a1a] p-3 rounded">
                <h5 className="text-yellow-400 font-mono text-sm">is_worktree_properly_set_up()</h5>
                <p className="text-gray-400 text-sm mt-1">
                  Checks if worktree exists on filesystem AND is registered in .git/worktrees.
                  Returns false if either condition fails → triggers recreation.
                </p>
              </div>

              <div className="bg-[#1a1a1a] p-3 rounded">
                <h5 className="text-yellow-400 font-mono text-sm">find_worktree_git_internal_name()</h5>
                <p className="text-gray-400 text-sm mt-1">
                  Reads .git/worktrees/ directory to find worktree metadata.
                  <span className="text-green-400"> ✓ Fixed Jan 18:</span> Now handles missing directory gracefully.
                </p>
              </div>

              <div className="bg-[#1a1a1a] p-3 rounded">
                <h5 className="text-red-400 font-mono text-sm">create_worktree_with_retry()</h5>
                <p className="text-gray-400 text-sm mt-1">
                  Calls <code>git worktree add --checkout [path] [branch]</code>.
                  <span className="text-red-400"> ✗ Problem:</span> If branch exists but worktree doesn't, git errors.
                </p>
              </div>

              <div className="bg-[#1a1a1a] p-3 rounded">
                <h5 className="text-yellow-400 font-mono text-sm">comprehensive_worktree_cleanup()</h5>
                <p className="text-gray-400 text-sm mt-1">
                  Tries to clean up old worktree state before recreation.
                  Calls <code>git worktree remove</code> and prunes metadata.
                  <span className="text-yellow-400"> ⚠ Doesn't delete the branch itself.</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* The Solution Options */}
      <div className="bg-card rounded-lg p-6 border border-gray-700">
        <h3 className="text-xl font-semibold text-green-400 mb-4">💡 Solution Options</h3>

        <div className="space-y-6">
          {/* Option 1 */}
          <div className="bg-[#252525] rounded-lg p-4 border-l-4 border-blue-500">
            <h4 className="text-lg font-semibold text-blue-400 mb-2">Option 1: Delete Orphaned Branch Before Recreation</h4>
            <p className="text-gray-300 mb-3">
              In <code>create_worktree_with_retry()</code>, if git says "branch already exists", delete it first.
            </p>
            <pre className="bg-[#1a1a1a] p-3 rounded text-sm text-gray-300">
{`// In worktree_manager.rs
if error_contains("branch named .* already exists") {
    git.branch_delete(repo_path, branch_name)?;  // Delete orphaned branch
    // Retry worktree creation with new branch
    git.worktree_add(repo_path, worktree_path, branch_name, true)?;
}`}
            </pre>
            <div className="mt-3 flex gap-2">
              <span className="text-green-400 text-sm">✓ Simple fix</span>
              <span className="text-yellow-400 text-sm">⚠ Loses branch commits</span>
            </div>
          </div>

          {/* Option 2 */}
          <div className="bg-[#252525] rounded-lg p-4 border-l-4 border-green-500">
            <h4 className="text-lg font-semibold text-green-400 mb-2">Option 2: Reuse Existing Branch (Recommended)</h4>
            <p className="text-gray-300 mb-3">
              If branch exists, don't try to create it. Just create worktree with existing branch.
            </p>
            <pre className="bg-[#1a1a1a] p-3 rounded text-sm text-gray-300">
{`// In worktree_manager.rs create_worktree_with_retry()
// Check if branch exists first
let branch_exists = git.branch_exists(repo_path, branch_name)?;

if branch_exists {
    // Use worktree add without -b flag (use existing branch)
    git.worktree_add_existing_branch(repo_path, worktree_path, branch_name)?;
} else {
    // Create new branch with worktree
    git.worktree_add(repo_path, worktree_path, branch_name, true)?;
}`}
            </pre>
            <div className="mt-3 flex gap-2">
              <span className="text-green-400 text-sm">✓ Preserves commits</span>
              <span className="text-green-400 text-sm">✓ Handles ephemeral storage</span>
            </div>
          </div>

          {/* Option 3 */}
          <div className="bg-[#252525] rounded-lg p-4 border-l-4 border-yellow-500">
            <h4 className="text-lg font-semibold text-yellow-400 mb-2">Option 3: Immediate Cleanup of Orphans</h4>
            <p className="text-gray-300 mb-3">
              On startup, detect and clean up orphaned branches (branches without worktrees).
            </p>
            <pre className="bg-[#1a1a1a] p-3 rounded text-sm text-gray-300">
{`// On VK startup:
1. List all branches starting with vk/*
2. List all worktrees
3. For each vk/* branch not in worktree list:
   - Delete the branch (it's orphaned)
   - Or mark for cleanup on next workspace creation`}
            </pre>
            <div className="mt-3 flex gap-2">
              <span className="text-green-400 text-sm">✓ Proactive cleanup</span>
              <span className="text-yellow-400 text-sm">⚠ May delete user work</span>
            </div>
          </div>
        </div>
      </div>

      {/* Comparison to My Jarvis Agent */}
      <div className="bg-card rounded-lg p-6 border border-gray-700">
        <h3 className="text-xl font-semibold text-purple-400 mb-4">🔄 Comparison: VK vs My Jarvis Agent</h3>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-600">
                <th className="text-left py-2 text-gray-400">Aspect</th>
                <th className="text-left py-2 text-green-400">My Jarvis Agent (Working)</th>
                <th className="text-left py-2 text-red-400">VK Agent (Broken)</th>
              </tr>
            </thead>
            <tbody className="text-gray-300">
              <tr className="border-b border-gray-700">
                <td className="py-2">Git Usage</td>
                <td className="py-2">Simple - user's repo as-is</td>
                <td className="py-2">Complex - worktrees for isolation</td>
              </tr>
              <tr className="border-b border-gray-700">
                <td className="py-2">Branch Model</td>
                <td className="py-2">Works on main branch directly</td>
                <td className="py-2">Creates vk/* branches per task</td>
              </tr>
              <tr className="border-b border-gray-700">
                <td className="py-2">Storage</td>
                <td className="py-2">/home/node (persistent volume)</td>
                <td className="py-2">/data + /var/tmp (mixed!)</td>
              </tr>
              <tr className="border-b border-gray-700">
                <td className="py-2">State</td>
                <td className="py-2">Stateless - clone on demand</td>
                <td className="py-2">Stateful - tracks branches/worktrees</td>
              </tr>
              <tr className="border-b border-gray-700">
                <td className="py-2">Ephemeral Handling</td>
                <td className="py-2">N/A - no temp storage used</td>
                <td className="py-2">Assumed non-ephemeral /var/tmp</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mt-4 bg-[#252525] p-4 rounded">
          <h4 className="text-white font-semibold mb-2">Key Insight</h4>
          <p className="text-gray-300">
            My Jarvis Agent is simpler because it doesn't need multi-task isolation.
            VK's worktree model is powerful but fragile on ephemeral infrastructure.
            The fix needs to make VK's worktree management resilient to storage loss.
          </p>
        </div>
      </div>

      {/* Files to Modify */}
      <div className="bg-card rounded-lg p-6 border border-gray-700">
        <h3 className="text-xl font-semibold text-orange-400 mb-4">📁 Files to Modify</h3>

        <div className="space-y-4">
          <div className="bg-[#252525] rounded-lg p-4">
            <h4 className="text-white font-mono text-sm mb-2">
              crates/services/src/services/worktree_manager.rs
            </h4>
            <ul className="text-gray-300 text-sm space-y-1">
              <li>• <code>create_worktree_with_retry()</code> - Handle existing branch case</li>
              <li>• <code>comprehensive_worktree_cleanup()</code> - Optionally delete orphaned branch</li>
            </ul>
          </div>

          <div className="bg-[#252525] rounded-lg p-4">
            <h4 className="text-white font-mono text-sm mb-2">
              crates/services/src/services/git.rs (or git/cli.rs)
            </h4>
            <ul className="text-gray-300 text-sm space-y-1">
              <li>• Add <code>branch_exists()</code> check function</li>
              <li>• Add <code>worktree_add_existing_branch()</code> (no -b flag)</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Recommended Fix */}
      <div className="bg-green-900/30 border border-green-700/50 rounded-lg p-6">
        <h3 className="text-xl font-semibold text-green-400 mb-4">✅ Recommended Implementation</h3>

        <ol className="space-y-4 text-gray-300">
          <li className="flex gap-3">
            <span className="text-green-400 font-bold">1.</span>
            <div>
              <strong>Add branch existence check</strong>
              <p className="text-gray-400 text-sm">Before attempting worktree creation, check if the branch already exists.</p>
            </div>
          </li>
          <li className="flex gap-3">
            <span className="text-green-400 font-bold">2.</span>
            <div>
              <strong>Modify git worktree add command</strong>
              <p className="text-gray-400 text-sm">
                If branch exists: <code>git worktree add [path] [branch]</code> (no -b)<br/>
                If branch doesn't exist: <code>git worktree add -b [branch] [path] [base]</code>
              </p>
            </div>
          </li>
          <li className="flex gap-3">
            <span className="text-green-400 font-bold">3.</span>
            <div>
              <strong>Test on Fly.io</strong>
              <p className="text-gray-400 text-sm">With existing orphaned branches, verify worktree is created successfully.</p>
            </div>
          </li>
        </ol>
      </div>

      {/* Current Status */}
      <div className="bg-card rounded-lg p-6 border border-gray-700">
        <h3 className="text-xl font-semibold text-white mb-4">📊 Current Status</h3>

        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-green-400">✓</span>
            <span className="text-gray-300">VK_TEMP_DIR environment variable added</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-green-400">✓</span>
            <span className="text-gray-300">Worktrees now go to /data/worktrees (persistent)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-green-400">✓</span>
            <span className="text-gray-300">Missing .git/worktrees directory handled gracefully</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-red-400">✗</span>
            <span className="text-gray-300">Orphaned branches still cause "branch exists" error</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-yellow-400">○</span>
            <span className="text-gray-300">Need to add branch existence check + conditional worktree add</span>
          </div>
        </div>
      </div>
    </div>
  );
}
