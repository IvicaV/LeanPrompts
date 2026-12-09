/**
 * ============================================================================
 * LeanPrompts Studio
 * @author       Ivica Vrgoc
 * @link         https://github.com/IvicaV/LeanPrompts
 * @copyright    Copyright (c) 2025-present Ivica Vrgoc. All rights reserved.
 * @license      AGPL-3.0
 * ============================================================================
 */

/**
 * Checks whether the current editor content differs from the latest snapshot.
 * Returns true only if at least one snapshot exists and the trimmed content differs.
 *
 * @param {string} currentContent
 * @param {Array<{ content?: string }>} versions
 * @returns {boolean}
 */
export function hasPendingSnapshot(currentContent, versions) {
    if (typeof currentContent !== 'string') return false;
    if (!Array.isArray(versions) || versions.length === 0) return false;

    const latestContent = versions[0]?.content;
    if (typeof latestContent !== 'string') return false;

    if (currentContent === latestContent) return false;

    return currentContent.trim() !== latestContent.trim();
}
