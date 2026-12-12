export function getProductDisplayTitle(t: string): string {
    if (
        t === "EQUATIONS: The Game of Creative Mathematics" ||
        t === "EQUATIONS - The Game of Creative Mathematics"
    ) {
        return "EQUATIONS: The Game of Creative Mathematics by Layman E. Allen (University of Michigan)";
    }
    if (t === "ON-SETS: The Game of Set Theory" || t === "ON-SETS") {
        return "ON-SETS: The Game of Set Theory by Layman E. Allen (University of Michigan), Peter Kugel (M.I.T.) and Martin Owens (Mitre Corporation)";
    }
    if (t.toUpperCase().includes("EQUATIONS MASTERY COLLECTION CD")) {
        return "EQUATIONS CHALLENGE MATCHES: By the Instructional Gaming Group: Layman E. Allen, Layman G. Allen, Michael Clever, Joan Ross, and Cliff Stratton";
    }
    if (
        t.toUpperCase().includes("WFF 'N PROOF - THE GAME OF MODERN LOGIC") ||
        t.toUpperCase().includes("WFF N' PROOF - THE GAME OF MODERN LOGIC")
    ) {
        return "WFF ’N PROOF: The Game of Modern Logic by Layman E. Allen (University of Michigan)";
    }
    if (t.toUpperCase().includes("WFF - THE BEGINNERS GAME OF MODERN LOGIC")) {
        return "WFF: The Beginners Game of Modern Logic by Layman E. Allen (University of Michigan)";
    }
    if (t.toUpperCase().includes("TAC-TICKLE")) {
        return "TAC-TICKLE: A Challenging Game of Pure Strategy By Harry D. Ruderman (Hunter College)";
    }
    if (t.toUpperCase().includes("QWIK-SANE") || t.toUpperCase().includes("QUIK-SANE")) {
        return "QUIK-SANE: An Intriguing Topological Puzzle by James R. O’Neal (U.S. Treasury Dept, retired)";
    }
    if (t.toUpperCase().includes("LINGUISHTIK")) {
        return "LinguiSHTIK: A Creative Language Game By Robert W. Allen (Director National Academic Games Project)";
    }
    if (t.toUpperCase().includes("ON-WORDS")) {
        return "ON-WORDS: The Game of Word Structures By Professors Layman E. Allen, and Frederick L. Goodman, and Doris Humphrey and Joan Ross (Research Associates, University of Michigan).";
    }
    if (t.toUpperCase().includes("QUERIES")) {
        return "QUERIES 'N THEORIES: The Game of Science and Language By Layman E. Allen, Joan Ross (University of Michigan) and Peter Krugel (M.I.T.)";
    }
    if (t.toUpperCase().includes("PROPAGANDA")) {
        return "THE PROPAGANDA GAME By Robert W. Allen (Director National Academic Games Project) and Lorne Greene (NBC, Paramount Studios).";
    }
    if (t.toUpperCase() === "REAL NUMBERS") {
        return "REAL NUMBERS by Layman E. Allen (University of Michigan)";
    }
    return t.includes(" - ") ? t.split(" - ")[0] : t.split(": ")[0];
}
