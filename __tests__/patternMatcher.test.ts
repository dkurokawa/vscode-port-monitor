import { PatternMatcher } from '../src/patternMatcher';

describe('PatternMatcher', () => {
    describe('match', () => {
        it('matches exact port numbers', () => {
            expect(PatternMatcher.match('3000', 3000)).toBe(true);
            expect(PatternMatcher.match('3000', 3001)).toBe(false);
        });

        it('matches "*" wildcard suffix', () => {
            expect(PatternMatcher.match('300*', 3000)).toBe(true);
            expect(PatternMatcher.match('300*', 3009)).toBe(true);
            expect(PatternMatcher.match('300*', 3100)).toBe(false);
        });

        it('matches "*" wildcard prefix', () => {
            expect(PatternMatcher.match('*443', 8443)).toBe(true);
            expect(PatternMatcher.match('*443', 8080)).toBe(false);
        });

        it('matches "?" single-character wildcard', () => {
            expect(PatternMatcher.match('30?0', 3000)).toBe(true);
            expect(PatternMatcher.match('30?0', 3090)).toBe(true);
            expect(PatternMatcher.match('30?0', 3100)).toBe(false);
        });
    });

    describe('findBestMatch', () => {
        it('prefers an exact match over wildcards', () => {
            expect(PatternMatcher.findBestMatch(['3000', '300*', '*'], 3000)).toBe('3000');
        });

        it('prefers the more specific wildcard', () => {
            expect(PatternMatcher.findBestMatch(['*', '300*'], 3000)).toBe('300*');
        });

        it('returns undefined when nothing matches', () => {
            expect(PatternMatcher.findBestMatch(['80', '443'], 3000)).toBeUndefined();
        });
    });

    describe('hasWildcard', () => {
        it('detects wildcard characters', () => {
            expect(PatternMatcher.hasWildcard('300*')).toBe(true);
            expect(PatternMatcher.hasWildcard('30?0')).toBe(true);
            expect(PatternMatcher.hasWildcard('3000')).toBe(false);
        });
    });
});
