/* © 2026 Artem — BadChess. All rights reserved. Unauthorized redistribution or resale prohibited. Contact @BadChess on TikTok. */
(() => {
  // node_modules/chess.js/dist/esm/chess.js
  function rootNode(comment) {
    return comment !== null ? { comment, variations: [] } : { variations: [] };
  }
  function node(move, suffix, nag, comment, variations) {
    const node2 = { move, variations };
    if (suffix) {
      node2.suffix = suffix;
    }
    if (nag) {
      node2.nag = nag;
    }
    if (comment !== null) {
      node2.comment = comment;
    }
    return node2;
  }
  function lineToTree(...nodes) {
    const [root, ...rest] = nodes;
    let parent = root;
    for (const child of rest) {
      if (child !== null) {
        parent.variations = [child, ...child.variations];
        child.variations = [];
        parent = child;
      }
    }
    return root;
  }
  function pgn(headers, game) {
    if (game.marker && game.marker.comment) {
      let node2 = game.root;
      while (true) {
        const next = node2.variations[0];
        if (!next) {
          node2.comment = game.marker.comment;
          break;
        }
        node2 = next;
      }
    }
    return {
      headers,
      root: game.root,
      result: (game.marker && game.marker.result) ?? void 0
    };
  }
  function peg$subclass(child, parent) {
    function C() {
      this.constructor = child;
    }
    C.prototype = parent.prototype;
    child.prototype = new C();
  }
  function peg$SyntaxError(message, expected, found, location2) {
    var self = Error.call(this, message);
    if (Object.setPrototypeOf) {
      Object.setPrototypeOf(self, peg$SyntaxError.prototype);
    }
    self.expected = expected;
    self.found = found;
    self.location = location2;
    self.name = "SyntaxError";
    return self;
  }
  peg$subclass(peg$SyntaxError, Error);
  function peg$padEnd(str, targetLength, padString) {
    padString = padString || " ";
    if (str.length > targetLength) {
      return str;
    }
    targetLength -= str.length;
    padString += padString.repeat(targetLength);
    return str + padString.slice(0, targetLength);
  }
  peg$SyntaxError.prototype.format = function(sources) {
    var str = "Error: " + this.message;
    if (this.location) {
      var src = null;
      var k;
      for (k = 0; k < sources.length; k++) {
        if (sources[k].source === this.location.source) {
          src = sources[k].text.split(/\r\n|\n|\r/g);
          break;
        }
      }
      var s = this.location.start;
      var offset_s = this.location.source && typeof this.location.source.offset === "function" ? this.location.source.offset(s) : s;
      var loc = this.location.source + ":" + offset_s.line + ":" + offset_s.column;
      if (src) {
        var e = this.location.end;
        var filler = peg$padEnd("", offset_s.line.toString().length, " ");
        var line = src[s.line - 1];
        var last = s.line === e.line ? e.column : line.length + 1;
        var hatLen = last - s.column || 1;
        str += "\n --> " + loc + "\n" + filler + " |\n" + offset_s.line + " | " + line + "\n" + filler + " | " + peg$padEnd("", s.column - 1, " ") + peg$padEnd("", hatLen, "^");
      } else {
        str += "\n at " + loc;
      }
    }
    return str;
  };
  peg$SyntaxError.buildMessage = function(expected, found) {
    var DESCRIBE_EXPECTATION_FNS = {
      literal: function(expectation) {
        return '"' + literalEscape(expectation.text) + '"';
      },
      class: function(expectation) {
        var escapedParts = expectation.parts.map(function(part) {
          return Array.isArray(part) ? classEscape(part[0]) + "-" + classEscape(part[1]) : classEscape(part);
        });
        return "[" + (expectation.inverted ? "^" : "") + escapedParts.join("") + "]";
      },
      any: function() {
        return "any character";
      },
      end: function() {
        return "end of input";
      },
      other: function(expectation) {
        return expectation.description;
      }
    };
    function hex(ch) {
      return ch.charCodeAt(0).toString(16).toUpperCase();
    }
    function literalEscape(s) {
      return s.replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\0/g, "\\0").replace(/\t/g, "\\t").replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/[\x00-\x0F]/g, function(ch) {
        return "\\x0" + hex(ch);
      }).replace(/[\x10-\x1F\x7F-\x9F]/g, function(ch) {
        return "\\x" + hex(ch);
      });
    }
    function classEscape(s) {
      return s.replace(/\\/g, "\\\\").replace(/\]/g, "\\]").replace(/\^/g, "\\^").replace(/-/g, "\\-").replace(/\0/g, "\\0").replace(/\t/g, "\\t").replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/[\x00-\x0F]/g, function(ch) {
        return "\\x0" + hex(ch);
      }).replace(/[\x10-\x1F\x7F-\x9F]/g, function(ch) {
        return "\\x" + hex(ch);
      });
    }
    function describeExpectation(expectation) {
      return DESCRIBE_EXPECTATION_FNS[expectation.type](expectation);
    }
    function describeExpected(expected2) {
      var descriptions = expected2.map(describeExpectation);
      var i, j;
      descriptions.sort();
      if (descriptions.length > 0) {
        for (i = 1, j = 1; i < descriptions.length; i++) {
          if (descriptions[i - 1] !== descriptions[i]) {
            descriptions[j] = descriptions[i];
            j++;
          }
        }
        descriptions.length = j;
      }
      switch (descriptions.length) {
        case 1:
          return descriptions[0];
        case 2:
          return descriptions[0] + " or " + descriptions[1];
        default:
          return descriptions.slice(0, -1).join(", ") + ", or " + descriptions[descriptions.length - 1];
      }
    }
    function describeFound(found2) {
      return found2 ? '"' + literalEscape(found2) + '"' : "end of input";
    }
    return "Expected " + describeExpected(expected) + " but " + describeFound(found) + " found.";
  };
  function peg$parse(input, options) {
    options = options !== void 0 ? options : {};
    var peg$FAILED = {};
    var peg$source = options.grammarSource;
    var peg$startRuleFunctions = { pgn: peg$parsepgn };
    var peg$startRuleFunction = peg$parsepgn;
    var peg$c0 = "[";
    var peg$c1 = '"';
    var peg$c2 = "]";
    var peg$c3 = ".";
    var peg$c4 = "O-O-O";
    var peg$c5 = "O-O";
    var peg$c6 = "0-0-0";
    var peg$c7 = "0-0";
    var peg$c8 = "$";
    var peg$c9 = "{";
    var peg$c10 = "}";
    var peg$c11 = ";";
    var peg$c12 = "(";
    var peg$c13 = ")";
    var peg$c14 = "1-0";
    var peg$c15 = "0-1";
    var peg$c16 = "1/2-1/2";
    var peg$c17 = "*";
    var peg$r0 = /^[a-zA-Z]/;
    var peg$r1 = /^[^"]/;
    var peg$r2 = /^[0-9]/;
    var peg$r3 = /^[.]/;
    var peg$r4 = /^[a-zA-Z1-8\-=]/;
    var peg$r5 = /^[+#]/;
    var peg$r6 = /^[!?]/;
    var peg$r7 = /^[^}]/;
    var peg$r8 = /^[^\r\n]/;
    var peg$r9 = /^[ \t\r\n]/;
    var peg$e0 = peg$otherExpectation("tag pair");
    var peg$e1 = peg$literalExpectation("[", false);
    var peg$e2 = peg$literalExpectation('"', false);
    var peg$e3 = peg$literalExpectation("]", false);
    var peg$e4 = peg$otherExpectation("tag name");
    var peg$e5 = peg$classExpectation([["a", "z"], ["A", "Z"]], false, false);
    var peg$e6 = peg$otherExpectation("tag value");
    var peg$e7 = peg$classExpectation(['"'], true, false);
    var peg$e8 = peg$otherExpectation("move number");
    var peg$e9 = peg$classExpectation([["0", "9"]], false, false);
    var peg$e10 = peg$literalExpectation(".", false);
    var peg$e11 = peg$classExpectation(["."], false, false);
    var peg$e12 = peg$otherExpectation("standard algebraic notation");
    var peg$e13 = peg$literalExpectation("O-O-O", false);
    var peg$e14 = peg$literalExpectation("O-O", false);
    var peg$e15 = peg$literalExpectation("0-0-0", false);
    var peg$e16 = peg$literalExpectation("0-0", false);
    var peg$e17 = peg$classExpectation([["a", "z"], ["A", "Z"], ["1", "8"], "-", "="], false, false);
    var peg$e18 = peg$classExpectation(["+", "#"], false, false);
    var peg$e19 = peg$otherExpectation("suffix annotation");
    var peg$e20 = peg$classExpectation(["!", "?"], false, false);
    var peg$e21 = peg$otherExpectation("NAG");
    var peg$e22 = peg$literalExpectation("$", false);
    var peg$e23 = peg$otherExpectation("brace comment");
    var peg$e24 = peg$literalExpectation("{", false);
    var peg$e25 = peg$classExpectation(["}"], true, false);
    var peg$e26 = peg$literalExpectation("}", false);
    var peg$e27 = peg$otherExpectation("rest of line comment");
    var peg$e28 = peg$literalExpectation(";", false);
    var peg$e29 = peg$classExpectation(["\r", "\n"], true, false);
    var peg$e30 = peg$otherExpectation("variation");
    var peg$e31 = peg$literalExpectation("(", false);
    var peg$e32 = peg$literalExpectation(")", false);
    var peg$e33 = peg$otherExpectation("game termination marker");
    var peg$e34 = peg$literalExpectation("1-0", false);
    var peg$e35 = peg$literalExpectation("0-1", false);
    var peg$e36 = peg$literalExpectation("1/2-1/2", false);
    var peg$e37 = peg$literalExpectation("*", false);
    var peg$e38 = peg$otherExpectation("whitespace");
    var peg$e39 = peg$classExpectation([" ", "	", "\r", "\n"], false, false);
    var peg$f0 = function(headers, game) {
      return pgn(headers, game);
    };
    var peg$f1 = function(tagPairs) {
      return Object.fromEntries(tagPairs);
    };
    var peg$f2 = function(tagName, tagValue) {
      return [tagName, tagValue];
    };
    var peg$f3 = function(root, marker) {
      return { root, marker };
    };
    var peg$f4 = function(comment, moves) {
      return lineToTree(rootNode(comment), ...moves.flat());
    };
    var peg$f5 = function(san, suffix, nag, comment, variations) {
      return node(san, suffix, nag, comment, variations);
    };
    var peg$f6 = function(nag) {
      return nag;
    };
    var peg$f7 = function(comment) {
      return comment.replace(/[\r\n]+/g, " ");
    };
    var peg$f8 = function(comment) {
      return comment.trim();
    };
    var peg$f9 = function(line) {
      return line;
    };
    var peg$f10 = function(result, comment) {
      return { result, comment };
    };
    var peg$currPos = options.peg$currPos | 0;
    var peg$posDetailsCache = [{ line: 1, column: 1 }];
    var peg$maxFailPos = peg$currPos;
    var peg$maxFailExpected = options.peg$maxFailExpected || [];
    var peg$silentFails = options.peg$silentFails | 0;
    var peg$result;
    if (options.startRule) {
      if (!(options.startRule in peg$startRuleFunctions)) {
        throw new Error(`Can't start parsing from rule "` + options.startRule + '".');
      }
      peg$startRuleFunction = peg$startRuleFunctions[options.startRule];
    }
    function peg$literalExpectation(text, ignoreCase) {
      return { type: "literal", text, ignoreCase };
    }
    function peg$classExpectation(parts, inverted, ignoreCase) {
      return { type: "class", parts, inverted, ignoreCase };
    }
    function peg$endExpectation() {
      return { type: "end" };
    }
    function peg$otherExpectation(description) {
      return { type: "other", description };
    }
    function peg$computePosDetails(pos) {
      var details = peg$posDetailsCache[pos];
      var p;
      if (details) {
        return details;
      } else {
        if (pos >= peg$posDetailsCache.length) {
          p = peg$posDetailsCache.length - 1;
        } else {
          p = pos;
          while (!peg$posDetailsCache[--p]) {
          }
        }
        details = peg$posDetailsCache[p];
        details = {
          line: details.line,
          column: details.column
        };
        while (p < pos) {
          if (input.charCodeAt(p) === 10) {
            details.line++;
            details.column = 1;
          } else {
            details.column++;
          }
          p++;
        }
        peg$posDetailsCache[pos] = details;
        return details;
      }
    }
    function peg$computeLocation(startPos, endPos, offset) {
      var startPosDetails = peg$computePosDetails(startPos);
      var endPosDetails = peg$computePosDetails(endPos);
      var res = {
        source: peg$source,
        start: {
          offset: startPos,
          line: startPosDetails.line,
          column: startPosDetails.column
        },
        end: {
          offset: endPos,
          line: endPosDetails.line,
          column: endPosDetails.column
        }
      };
      return res;
    }
    function peg$fail(expected) {
      if (peg$currPos < peg$maxFailPos) {
        return;
      }
      if (peg$currPos > peg$maxFailPos) {
        peg$maxFailPos = peg$currPos;
        peg$maxFailExpected = [];
      }
      peg$maxFailExpected.push(expected);
    }
    function peg$buildStructuredError(expected, found, location2) {
      return new peg$SyntaxError(
        peg$SyntaxError.buildMessage(expected, found),
        expected,
        found,
        location2
      );
    }
    function peg$parsepgn() {
      var s0, s1, s2;
      s0 = peg$currPos;
      s1 = peg$parsetagPairSection();
      s2 = peg$parsemoveTextSection();
      s0 = peg$f0(s1, s2);
      return s0;
    }
    function peg$parsetagPairSection() {
      var s0, s1, s2;
      s0 = peg$currPos;
      s1 = [];
      s2 = peg$parsetagPair();
      while (s2 !== peg$FAILED) {
        s1.push(s2);
        s2 = peg$parsetagPair();
      }
      s2 = peg$parse_();
      s0 = peg$f1(s1);
      return s0;
    }
    function peg$parsetagPair() {
      var s0, s2, s4, s6, s7, s8, s10;
      peg$silentFails++;
      s0 = peg$currPos;
      peg$parse_();
      if (input.charCodeAt(peg$currPos) === 91) {
        s2 = peg$c0;
        peg$currPos++;
      } else {
        s2 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e1);
        }
      }
      if (s2 !== peg$FAILED) {
        peg$parse_();
        s4 = peg$parsetagName();
        if (s4 !== peg$FAILED) {
          peg$parse_();
          if (input.charCodeAt(peg$currPos) === 34) {
            s6 = peg$c1;
            peg$currPos++;
          } else {
            s6 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e2);
            }
          }
          if (s6 !== peg$FAILED) {
            s7 = peg$parsetagValue();
            if (input.charCodeAt(peg$currPos) === 34) {
              s8 = peg$c1;
              peg$currPos++;
            } else {
              s8 = peg$FAILED;
              if (peg$silentFails === 0) {
                peg$fail(peg$e2);
              }
            }
            if (s8 !== peg$FAILED) {
              peg$parse_();
              if (input.charCodeAt(peg$currPos) === 93) {
                s10 = peg$c2;
                peg$currPos++;
              } else {
                s10 = peg$FAILED;
                if (peg$silentFails === 0) {
                  peg$fail(peg$e3);
                }
              }
              if (s10 !== peg$FAILED) {
                s0 = peg$f2(s4, s7);
              } else {
                peg$currPos = s0;
                s0 = peg$FAILED;
              }
            } else {
              peg$currPos = s0;
              s0 = peg$FAILED;
            }
          } else {
            peg$currPos = s0;
            s0 = peg$FAILED;
          }
        } else {
          peg$currPos = s0;
          s0 = peg$FAILED;
        }
      } else {
        peg$currPos = s0;
        s0 = peg$FAILED;
      }
      peg$silentFails--;
      if (s0 === peg$FAILED) {
        if (peg$silentFails === 0) {
          peg$fail(peg$e0);
        }
      }
      return s0;
    }
    function peg$parsetagName() {
      var s0, s1, s2;
      peg$silentFails++;
      s0 = peg$currPos;
      s1 = [];
      s2 = input.charAt(peg$currPos);
      if (peg$r0.test(s2)) {
        peg$currPos++;
      } else {
        s2 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e5);
        }
      }
      if (s2 !== peg$FAILED) {
        while (s2 !== peg$FAILED) {
          s1.push(s2);
          s2 = input.charAt(peg$currPos);
          if (peg$r0.test(s2)) {
            peg$currPos++;
          } else {
            s2 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e5);
            }
          }
        }
      } else {
        s1 = peg$FAILED;
      }
      if (s1 !== peg$FAILED) {
        s0 = input.substring(s0, peg$currPos);
      } else {
        s0 = s1;
      }
      peg$silentFails--;
      if (s0 === peg$FAILED) {
        s1 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e4);
        }
      }
      return s0;
    }
    function peg$parsetagValue() {
      var s0, s1, s2;
      peg$silentFails++;
      s0 = peg$currPos;
      s1 = [];
      s2 = input.charAt(peg$currPos);
      if (peg$r1.test(s2)) {
        peg$currPos++;
      } else {
        s2 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e7);
        }
      }
      while (s2 !== peg$FAILED) {
        s1.push(s2);
        s2 = input.charAt(peg$currPos);
        if (peg$r1.test(s2)) {
          peg$currPos++;
        } else {
          s2 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e7);
          }
        }
      }
      s0 = input.substring(s0, peg$currPos);
      peg$silentFails--;
      s1 = peg$FAILED;
      if (peg$silentFails === 0) {
        peg$fail(peg$e6);
      }
      return s0;
    }
    function peg$parsemoveTextSection() {
      var s0, s1, s3;
      s0 = peg$currPos;
      s1 = peg$parseline();
      peg$parse_();
      s3 = peg$parsegameTerminationMarker();
      if (s3 === peg$FAILED) {
        s3 = null;
      }
      peg$parse_();
      s0 = peg$f3(s1, s3);
      return s0;
    }
    function peg$parseline() {
      var s0, s1, s2, s3;
      s0 = peg$currPos;
      s1 = peg$parsecomment();
      if (s1 === peg$FAILED) {
        s1 = null;
      }
      s2 = [];
      s3 = peg$parsemove();
      while (s3 !== peg$FAILED) {
        s2.push(s3);
        s3 = peg$parsemove();
      }
      s0 = peg$f4(s1, s2);
      return s0;
    }
    function peg$parsemove() {
      var s0, s4, s5, s6, s7, s8, s9, s10;
      s0 = peg$currPos;
      peg$parse_();
      peg$parsemoveNumber();
      peg$parse_();
      s4 = peg$parsesan();
      if (s4 !== peg$FAILED) {
        s5 = peg$parsesuffixAnnotation();
        if (s5 === peg$FAILED) {
          s5 = null;
        }
        s6 = [];
        s7 = peg$parsenag();
        while (s7 !== peg$FAILED) {
          s6.push(s7);
          s7 = peg$parsenag();
        }
        s7 = peg$parse_();
        s8 = peg$parsecomment();
        if (s8 === peg$FAILED) {
          s8 = null;
        }
        s9 = [];
        s10 = peg$parsevariation();
        while (s10 !== peg$FAILED) {
          s9.push(s10);
          s10 = peg$parsevariation();
        }
        s0 = peg$f5(s4, s5, s6, s8, s9);
      } else {
        peg$currPos = s0;
        s0 = peg$FAILED;
      }
      return s0;
    }
    function peg$parsemoveNumber() {
      var s0, s1, s2, s3, s4, s5;
      peg$silentFails++;
      s0 = peg$currPos;
      s1 = [];
      s2 = input.charAt(peg$currPos);
      if (peg$r2.test(s2)) {
        peg$currPos++;
      } else {
        s2 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e9);
        }
      }
      while (s2 !== peg$FAILED) {
        s1.push(s2);
        s2 = input.charAt(peg$currPos);
        if (peg$r2.test(s2)) {
          peg$currPos++;
        } else {
          s2 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e9);
          }
        }
      }
      if (input.charCodeAt(peg$currPos) === 46) {
        s2 = peg$c3;
        peg$currPos++;
      } else {
        s2 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e10);
        }
      }
      if (s2 !== peg$FAILED) {
        s3 = peg$parse_();
        s4 = [];
        s5 = input.charAt(peg$currPos);
        if (peg$r3.test(s5)) {
          peg$currPos++;
        } else {
          s5 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e11);
          }
        }
        while (s5 !== peg$FAILED) {
          s4.push(s5);
          s5 = input.charAt(peg$currPos);
          if (peg$r3.test(s5)) {
            peg$currPos++;
          } else {
            s5 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e11);
            }
          }
        }
        s1 = [s1, s2, s3, s4];
        s0 = s1;
      } else {
        peg$currPos = s0;
        s0 = peg$FAILED;
      }
      peg$silentFails--;
      if (s0 === peg$FAILED) {
        s1 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e8);
        }
      }
      return s0;
    }
    function peg$parsesan() {
      var s0, s1, s2, s3, s4, s5;
      peg$silentFails++;
      s0 = peg$currPos;
      s1 = peg$currPos;
      if (input.substr(peg$currPos, 5) === peg$c4) {
        s2 = peg$c4;
        peg$currPos += 5;
      } else {
        s2 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e13);
        }
      }
      if (s2 === peg$FAILED) {
        if (input.substr(peg$currPos, 3) === peg$c5) {
          s2 = peg$c5;
          peg$currPos += 3;
        } else {
          s2 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e14);
          }
        }
        if (s2 === peg$FAILED) {
          if (input.substr(peg$currPos, 5) === peg$c6) {
            s2 = peg$c6;
            peg$currPos += 5;
          } else {
            s2 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e15);
            }
          }
          if (s2 === peg$FAILED) {
            if (input.substr(peg$currPos, 3) === peg$c7) {
              s2 = peg$c7;
              peg$currPos += 3;
            } else {
              s2 = peg$FAILED;
              if (peg$silentFails === 0) {
                peg$fail(peg$e16);
              }
            }
            if (s2 === peg$FAILED) {
              s2 = peg$currPos;
              s3 = input.charAt(peg$currPos);
              if (peg$r0.test(s3)) {
                peg$currPos++;
              } else {
                s3 = peg$FAILED;
                if (peg$silentFails === 0) {
                  peg$fail(peg$e5);
                }
              }
              if (s3 !== peg$FAILED) {
                s4 = [];
                s5 = input.charAt(peg$currPos);
                if (peg$r4.test(s5)) {
                  peg$currPos++;
                } else {
                  s5 = peg$FAILED;
                  if (peg$silentFails === 0) {
                    peg$fail(peg$e17);
                  }
                }
                if (s5 !== peg$FAILED) {
                  while (s5 !== peg$FAILED) {
                    s4.push(s5);
                    s5 = input.charAt(peg$currPos);
                    if (peg$r4.test(s5)) {
                      peg$currPos++;
                    } else {
                      s5 = peg$FAILED;
                      if (peg$silentFails === 0) {
                        peg$fail(peg$e17);
                      }
                    }
                  }
                } else {
                  s4 = peg$FAILED;
                }
                if (s4 !== peg$FAILED) {
                  s3 = [s3, s4];
                  s2 = s3;
                } else {
                  peg$currPos = s2;
                  s2 = peg$FAILED;
                }
              } else {
                peg$currPos = s2;
                s2 = peg$FAILED;
              }
            }
          }
        }
      }
      if (s2 !== peg$FAILED) {
        s3 = input.charAt(peg$currPos);
        if (peg$r5.test(s3)) {
          peg$currPos++;
        } else {
          s3 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e18);
          }
        }
        if (s3 === peg$FAILED) {
          s3 = null;
        }
        s2 = [s2, s3];
        s1 = s2;
      } else {
        peg$currPos = s1;
        s1 = peg$FAILED;
      }
      if (s1 !== peg$FAILED) {
        s0 = input.substring(s0, peg$currPos);
      } else {
        s0 = s1;
      }
      peg$silentFails--;
      if (s0 === peg$FAILED) {
        s1 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e12);
        }
      }
      return s0;
    }
    function peg$parsesuffixAnnotation() {
      var s0, s1, s2;
      peg$silentFails++;
      s0 = peg$currPos;
      s1 = [];
      s2 = input.charAt(peg$currPos);
      if (peg$r6.test(s2)) {
        peg$currPos++;
      } else {
        s2 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e20);
        }
      }
      while (s2 !== peg$FAILED) {
        s1.push(s2);
        if (s1.length >= 2) {
          s2 = peg$FAILED;
        } else {
          s2 = input.charAt(peg$currPos);
          if (peg$r6.test(s2)) {
            peg$currPos++;
          } else {
            s2 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e20);
            }
          }
        }
      }
      if (s1.length < 1) {
        peg$currPos = s0;
        s0 = peg$FAILED;
      } else {
        s0 = s1;
      }
      peg$silentFails--;
      if (s0 === peg$FAILED) {
        s1 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e19);
        }
      }
      return s0;
    }
    function peg$parsenag() {
      var s0, s2, s3, s4, s5;
      peg$silentFails++;
      s0 = peg$currPos;
      peg$parse_();
      if (input.charCodeAt(peg$currPos) === 36) {
        s2 = peg$c8;
        peg$currPos++;
      } else {
        s2 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e22);
        }
      }
      if (s2 !== peg$FAILED) {
        s3 = peg$currPos;
        s4 = [];
        s5 = input.charAt(peg$currPos);
        if (peg$r2.test(s5)) {
          peg$currPos++;
        } else {
          s5 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e9);
          }
        }
        if (s5 !== peg$FAILED) {
          while (s5 !== peg$FAILED) {
            s4.push(s5);
            s5 = input.charAt(peg$currPos);
            if (peg$r2.test(s5)) {
              peg$currPos++;
            } else {
              s5 = peg$FAILED;
              if (peg$silentFails === 0) {
                peg$fail(peg$e9);
              }
            }
          }
        } else {
          s4 = peg$FAILED;
        }
        if (s4 !== peg$FAILED) {
          s3 = input.substring(s3, peg$currPos);
        } else {
          s3 = s4;
        }
        if (s3 !== peg$FAILED) {
          s0 = peg$f6(s3);
        } else {
          peg$currPos = s0;
          s0 = peg$FAILED;
        }
      } else {
        peg$currPos = s0;
        s0 = peg$FAILED;
      }
      peg$silentFails--;
      if (s0 === peg$FAILED) {
        if (peg$silentFails === 0) {
          peg$fail(peg$e21);
        }
      }
      return s0;
    }
    function peg$parsecomment() {
      var s0;
      s0 = peg$parsebraceComment();
      if (s0 === peg$FAILED) {
        s0 = peg$parserestOfLineComment();
      }
      return s0;
    }
    function peg$parsebraceComment() {
      var s0, s1, s2, s3, s4;
      peg$silentFails++;
      s0 = peg$currPos;
      if (input.charCodeAt(peg$currPos) === 123) {
        s1 = peg$c9;
        peg$currPos++;
      } else {
        s1 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e24);
        }
      }
      if (s1 !== peg$FAILED) {
        s2 = peg$currPos;
        s3 = [];
        s4 = input.charAt(peg$currPos);
        if (peg$r7.test(s4)) {
          peg$currPos++;
        } else {
          s4 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e25);
          }
        }
        while (s4 !== peg$FAILED) {
          s3.push(s4);
          s4 = input.charAt(peg$currPos);
          if (peg$r7.test(s4)) {
            peg$currPos++;
          } else {
            s4 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e25);
            }
          }
        }
        s2 = input.substring(s2, peg$currPos);
        if (input.charCodeAt(peg$currPos) === 125) {
          s3 = peg$c10;
          peg$currPos++;
        } else {
          s3 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e26);
          }
        }
        if (s3 !== peg$FAILED) {
          s0 = peg$f7(s2);
        } else {
          peg$currPos = s0;
          s0 = peg$FAILED;
        }
      } else {
        peg$currPos = s0;
        s0 = peg$FAILED;
      }
      peg$silentFails--;
      if (s0 === peg$FAILED) {
        s1 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e23);
        }
      }
      return s0;
    }
    function peg$parserestOfLineComment() {
      var s0, s1, s2, s3, s4;
      peg$silentFails++;
      s0 = peg$currPos;
      if (input.charCodeAt(peg$currPos) === 59) {
        s1 = peg$c11;
        peg$currPos++;
      } else {
        s1 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e28);
        }
      }
      if (s1 !== peg$FAILED) {
        s2 = peg$currPos;
        s3 = [];
        s4 = input.charAt(peg$currPos);
        if (peg$r8.test(s4)) {
          peg$currPos++;
        } else {
          s4 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e29);
          }
        }
        while (s4 !== peg$FAILED) {
          s3.push(s4);
          s4 = input.charAt(peg$currPos);
          if (peg$r8.test(s4)) {
            peg$currPos++;
          } else {
            s4 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e29);
            }
          }
        }
        s2 = input.substring(s2, peg$currPos);
        s0 = peg$f8(s2);
      } else {
        peg$currPos = s0;
        s0 = peg$FAILED;
      }
      peg$silentFails--;
      if (s0 === peg$FAILED) {
        s1 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e27);
        }
      }
      return s0;
    }
    function peg$parsevariation() {
      var s0, s2, s3, s5;
      peg$silentFails++;
      s0 = peg$currPos;
      peg$parse_();
      if (input.charCodeAt(peg$currPos) === 40) {
        s2 = peg$c12;
        peg$currPos++;
      } else {
        s2 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e31);
        }
      }
      if (s2 !== peg$FAILED) {
        s3 = peg$parseline();
        if (s3 !== peg$FAILED) {
          peg$parse_();
          if (input.charCodeAt(peg$currPos) === 41) {
            s5 = peg$c13;
            peg$currPos++;
          } else {
            s5 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e32);
            }
          }
          if (s5 !== peg$FAILED) {
            s0 = peg$f9(s3);
          } else {
            peg$currPos = s0;
            s0 = peg$FAILED;
          }
        } else {
          peg$currPos = s0;
          s0 = peg$FAILED;
        }
      } else {
        peg$currPos = s0;
        s0 = peg$FAILED;
      }
      peg$silentFails--;
      if (s0 === peg$FAILED) {
        if (peg$silentFails === 0) {
          peg$fail(peg$e30);
        }
      }
      return s0;
    }
    function peg$parsegameTerminationMarker() {
      var s0, s1, s3;
      peg$silentFails++;
      s0 = peg$currPos;
      if (input.substr(peg$currPos, 3) === peg$c14) {
        s1 = peg$c14;
        peg$currPos += 3;
      } else {
        s1 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e34);
        }
      }
      if (s1 === peg$FAILED) {
        if (input.substr(peg$currPos, 3) === peg$c15) {
          s1 = peg$c15;
          peg$currPos += 3;
        } else {
          s1 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e35);
          }
        }
        if (s1 === peg$FAILED) {
          if (input.substr(peg$currPos, 7) === peg$c16) {
            s1 = peg$c16;
            peg$currPos += 7;
          } else {
            s1 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e36);
            }
          }
          if (s1 === peg$FAILED) {
            if (input.charCodeAt(peg$currPos) === 42) {
              s1 = peg$c17;
              peg$currPos++;
            } else {
              s1 = peg$FAILED;
              if (peg$silentFails === 0) {
                peg$fail(peg$e37);
              }
            }
          }
        }
      }
      if (s1 !== peg$FAILED) {
        peg$parse_();
        s3 = peg$parsecomment();
        if (s3 === peg$FAILED) {
          s3 = null;
        }
        s0 = peg$f10(s1, s3);
      } else {
        peg$currPos = s0;
        s0 = peg$FAILED;
      }
      peg$silentFails--;
      if (s0 === peg$FAILED) {
        s1 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e33);
        }
      }
      return s0;
    }
    function peg$parse_() {
      var s0, s1;
      peg$silentFails++;
      s0 = [];
      s1 = input.charAt(peg$currPos);
      if (peg$r9.test(s1)) {
        peg$currPos++;
      } else {
        s1 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e39);
        }
      }
      while (s1 !== peg$FAILED) {
        s0.push(s1);
        s1 = input.charAt(peg$currPos);
        if (peg$r9.test(s1)) {
          peg$currPos++;
        } else {
          s1 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e39);
          }
        }
      }
      peg$silentFails--;
      s1 = peg$FAILED;
      if (peg$silentFails === 0) {
        peg$fail(peg$e38);
      }
      return s0;
    }
    peg$result = peg$startRuleFunction();
    if (options.peg$library) {
      return (
        /** @type {any} */
        {
          peg$result,
          peg$currPos,
          peg$FAILED,
          peg$maxFailExpected,
          peg$maxFailPos
        }
      );
    }
    if (peg$result !== peg$FAILED && peg$currPos === input.length) {
      return peg$result;
    } else {
      if (peg$result !== peg$FAILED && peg$currPos < input.length) {
        peg$fail(peg$endExpectation());
      }
      throw peg$buildStructuredError(
        peg$maxFailExpected,
        peg$maxFailPos < input.length ? input.charAt(peg$maxFailPos) : null,
        peg$maxFailPos < input.length ? peg$computeLocation(peg$maxFailPos, peg$maxFailPos + 1) : peg$computeLocation(peg$maxFailPos, peg$maxFailPos)
      );
    }
  }
  var MASK64 = 0xffffffffffffffffn;
  function rotl(x, k) {
    return (x << k | x >> 64n - k) & 0xffffffffffffffffn;
  }
  function wrappingMul(x, y) {
    return x * y & MASK64;
  }
  function xoroshiro128(state) {
    return function() {
      let s0 = BigInt(state & MASK64);
      let s1 = BigInt(state >> 64n & MASK64);
      const result = wrappingMul(rotl(wrappingMul(s0, 5n), 7n), 9n);
      s1 ^= s0;
      s0 = (rotl(s0, 24n) ^ s1 ^ s1 << 16n) & MASK64;
      s1 = rotl(s1, 37n);
      state = s1 << 64n | s0;
      return result;
    };
  }
  var rand = xoroshiro128(0xa187eb39cdcaed8f31c4b365b102e01en);
  var PIECE_KEYS = Array.from({ length: 2 }, () => Array.from({ length: 6 }, () => Array.from({ length: 128 }, () => rand())));
  var EP_KEYS = Array.from({ length: 8 }, () => rand());
  var CASTLING_KEYS = Array.from({ length: 16 }, () => rand());
  var SIDE_KEY = rand();
  var WHITE = "w";
  var BLACK = "b";
  var PAWN = "p";
  var KNIGHT = "n";
  var BISHOP = "b";
  var ROOK = "r";
  var QUEEN = "q";
  var KING = "k";
  var DEFAULT_POSITION = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";
  var Move = class {
    color;
    from;
    to;
    piece;
    captured;
    promotion;
    /**
     * @deprecated This field is deprecated and will be removed in version 2.0.0.
     * Please use move descriptor functions instead: `isCapture`, `isPromotion`,
     * `isEnPassant`, `isKingsideCastle`, `isQueensideCastle`, `isCastle`, and
     * `isBigPawn`
     */
    flags;
    san;
    lan;
    before;
    after;
    constructor(chess, internal) {
      const { color, piece, from, to, flags, captured, promotion } = internal;
      const fromAlgebraic = algebraic(from);
      const toAlgebraic = algebraic(to);
      this.color = color;
      this.piece = piece;
      this.from = fromAlgebraic;
      this.to = toAlgebraic;
      this.san = chess["_moveToSan"](internal, chess["_moves"]({ legal: true }));
      this.lan = fromAlgebraic + toAlgebraic;
      this.before = chess.fen();
      chess["_makeMove"](internal);
      this.after = chess.fen();
      chess["_undoMove"]();
      this.flags = "";
      for (const flag in BITS) {
        if (BITS[flag] & flags) {
          this.flags += FLAGS[flag];
        }
      }
      if (captured) {
        this.captured = captured;
      }
      if (promotion) {
        this.promotion = promotion;
        this.lan += promotion;
      }
    }
    isCapture() {
      return this.flags.indexOf(FLAGS["CAPTURE"]) > -1;
    }
    isPromotion() {
      return this.flags.indexOf(FLAGS["PROMOTION"]) > -1;
    }
    isEnPassant() {
      return this.flags.indexOf(FLAGS["EP_CAPTURE"]) > -1;
    }
    isKingsideCastle() {
      return this.flags.indexOf(FLAGS["KSIDE_CASTLE"]) > -1;
    }
    isQueensideCastle() {
      return this.flags.indexOf(FLAGS["QSIDE_CASTLE"]) > -1;
    }
    isBigPawn() {
      return this.flags.indexOf(FLAGS["BIG_PAWN"]) > -1;
    }
  };
  var EMPTY = -1;
  var FLAGS = {
    NORMAL: "n",
    CAPTURE: "c",
    BIG_PAWN: "b",
    EP_CAPTURE: "e",
    PROMOTION: "p",
    KSIDE_CASTLE: "k",
    QSIDE_CASTLE: "q",
    NULL_MOVE: "-"
  };
  var BITS = {
    NORMAL: 1,
    CAPTURE: 2,
    BIG_PAWN: 4,
    EP_CAPTURE: 8,
    PROMOTION: 16,
    KSIDE_CASTLE: 32,
    QSIDE_CASTLE: 64,
    NULL_MOVE: 128
  };
  var SEVEN_TAG_ROSTER = {
    Event: "?",
    Site: "?",
    Date: "????.??.??",
    Round: "?",
    White: "?",
    Black: "?",
    Result: "*"
  };
  var SUPLEMENTAL_TAGS = {
    WhiteTitle: null,
    BlackTitle: null,
    WhiteElo: null,
    BlackElo: null,
    WhiteUSCF: null,
    BlackUSCF: null,
    WhiteNA: null,
    BlackNA: null,
    WhiteType: null,
    BlackType: null,
    EventDate: null,
    EventSponsor: null,
    Section: null,
    Stage: null,
    Board: null,
    Opening: null,
    Variation: null,
    SubVariation: null,
    ECO: null,
    NIC: null,
    Time: null,
    UTCTime: null,
    UTCDate: null,
    TimeControl: null,
    SetUp: null,
    FEN: null,
    Termination: null,
    Annotator: null,
    Mode: null,
    PlyCount: null
  };
  var HEADER_TEMPLATE = {
    ...SEVEN_TAG_ROSTER,
    ...SUPLEMENTAL_TAGS
  };
  var Ox88 = {
    a8: 0,
    b8: 1,
    c8: 2,
    d8: 3,
    e8: 4,
    f8: 5,
    g8: 6,
    h8: 7,
    a7: 16,
    b7: 17,
    c7: 18,
    d7: 19,
    e7: 20,
    f7: 21,
    g7: 22,
    h7: 23,
    a6: 32,
    b6: 33,
    c6: 34,
    d6: 35,
    e6: 36,
    f6: 37,
    g6: 38,
    h6: 39,
    a5: 48,
    b5: 49,
    c5: 50,
    d5: 51,
    e5: 52,
    f5: 53,
    g5: 54,
    h5: 55,
    a4: 64,
    b4: 65,
    c4: 66,
    d4: 67,
    e4: 68,
    f4: 69,
    g4: 70,
    h4: 71,
    a3: 80,
    b3: 81,
    c3: 82,
    d3: 83,
    e3: 84,
    f3: 85,
    g3: 86,
    h3: 87,
    a2: 96,
    b2: 97,
    c2: 98,
    d2: 99,
    e2: 100,
    f2: 101,
    g2: 102,
    h2: 103,
    a1: 112,
    b1: 113,
    c1: 114,
    d1: 115,
    e1: 116,
    f1: 117,
    g1: 118,
    h1: 119
  };
  var PAWN_OFFSETS = {
    b: [16, 32, 17, 15],
    w: [-16, -32, -17, -15]
  };
  var PIECE_OFFSETS = {
    n: [-18, -33, -31, -14, 18, 33, 31, 14],
    b: [-17, -15, 17, 15],
    r: [-16, 1, 16, -1],
    q: [-17, -16, -15, 1, 17, 16, 15, -1],
    k: [-17, -16, -15, 1, 17, 16, 15, -1]
  };
  var ATTACKS = [
    20,
    0,
    0,
    0,
    0,
    0,
    0,
    24,
    0,
    0,
    0,
    0,
    0,
    0,
    20,
    0,
    0,
    20,
    0,
    0,
    0,
    0,
    0,
    24,
    0,
    0,
    0,
    0,
    0,
    20,
    0,
    0,
    0,
    0,
    20,
    0,
    0,
    0,
    0,
    24,
    0,
    0,
    0,
    0,
    20,
    0,
    0,
    0,
    0,
    0,
    0,
    20,
    0,
    0,
    0,
    24,
    0,
    0,
    0,
    20,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    20,
    0,
    0,
    24,
    0,
    0,
    20,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    20,
    2,
    24,
    2,
    20,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    2,
    53,
    56,
    53,
    2,
    0,
    0,
    0,
    0,
    0,
    0,
    24,
    24,
    24,
    24,
    24,
    24,
    56,
    0,
    56,
    24,
    24,
    24,
    24,
    24,
    24,
    0,
    0,
    0,
    0,
    0,
    0,
    2,
    53,
    56,
    53,
    2,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    20,
    2,
    24,
    2,
    20,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    20,
    0,
    0,
    24,
    0,
    0,
    20,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    20,
    0,
    0,
    0,
    24,
    0,
    0,
    0,
    20,
    0,
    0,
    0,
    0,
    0,
    0,
    20,
    0,
    0,
    0,
    0,
    24,
    0,
    0,
    0,
    0,
    20,
    0,
    0,
    0,
    0,
    20,
    0,
    0,
    0,
    0,
    0,
    24,
    0,
    0,
    0,
    0,
    0,
    20,
    0,
    0,
    20,
    0,
    0,
    0,
    0,
    0,
    0,
    24,
    0,
    0,
    0,
    0,
    0,
    0,
    20
  ];
  var RAYS = [
    17,
    0,
    0,
    0,
    0,
    0,
    0,
    16,
    0,
    0,
    0,
    0,
    0,
    0,
    15,
    0,
    0,
    17,
    0,
    0,
    0,
    0,
    0,
    16,
    0,
    0,
    0,
    0,
    0,
    15,
    0,
    0,
    0,
    0,
    17,
    0,
    0,
    0,
    0,
    16,
    0,
    0,
    0,
    0,
    15,
    0,
    0,
    0,
    0,
    0,
    0,
    17,
    0,
    0,
    0,
    16,
    0,
    0,
    0,
    15,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    17,
    0,
    0,
    16,
    0,
    0,
    15,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    17,
    0,
    16,
    0,
    15,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    17,
    16,
    15,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    0,
    -1,
    -1,
    -1,
    -1,
    -1,
    -1,
    -1,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    -15,
    -16,
    -17,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    -15,
    0,
    -16,
    0,
    -17,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    -15,
    0,
    0,
    -16,
    0,
    0,
    -17,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    -15,
    0,
    0,
    0,
    -16,
    0,
    0,
    0,
    -17,
    0,
    0,
    0,
    0,
    0,
    0,
    -15,
    0,
    0,
    0,
    0,
    -16,
    0,
    0,
    0,
    0,
    -17,
    0,
    0,
    0,
    0,
    -15,
    0,
    0,
    0,
    0,
    0,
    -16,
    0,
    0,
    0,
    0,
    0,
    -17,
    0,
    0,
    -15,
    0,
    0,
    0,
    0,
    0,
    0,
    -16,
    0,
    0,
    0,
    0,
    0,
    0,
    -17
  ];
  var PIECE_MASKS = { p: 1, n: 2, b: 4, r: 8, q: 16, k: 32 };
  var SYMBOLS = "pnbrqkPNBRQK";
  var PROMOTIONS = [KNIGHT, BISHOP, ROOK, QUEEN];
  var RANK_1 = 7;
  var RANK_2 = 6;
  var RANK_7 = 1;
  var RANK_8 = 0;
  var SIDES = {
    [KING]: BITS.KSIDE_CASTLE,
    [QUEEN]: BITS.QSIDE_CASTLE
  };
  var ROOKS = {
    w: [
      { square: Ox88.a1, flag: BITS.QSIDE_CASTLE },
      { square: Ox88.h1, flag: BITS.KSIDE_CASTLE }
    ],
    b: [
      { square: Ox88.a8, flag: BITS.QSIDE_CASTLE },
      { square: Ox88.h8, flag: BITS.KSIDE_CASTLE }
    ]
  };
  var SECOND_RANK = { b: RANK_7, w: RANK_2 };
  var SAN_NULLMOVE = "--";
  function rank(square) {
    return square >> 4;
  }
  function file(square) {
    return square & 15;
  }
  function isDigit(c) {
    return "0123456789".indexOf(c) !== -1;
  }
  function algebraic(square) {
    const f = file(square);
    const r = rank(square);
    return "abcdefgh".substring(f, f + 1) + "87654321".substring(r, r + 1);
  }
  function swapColor(color) {
    return color === WHITE ? BLACK : WHITE;
  }
  function validateFen(fen) {
    const tokens = fen.split(/\s+/);
    if (tokens.length !== 6) {
      return {
        ok: false,
        error: "Invalid FEN: must contain six space-delimited fields"
      };
    }
    const moveNumber = parseInt(tokens[5], 10);
    if (isNaN(moveNumber) || moveNumber <= 0) {
      return {
        ok: false,
        error: "Invalid FEN: move number must be a positive integer"
      };
    }
    const halfMoves = parseInt(tokens[4], 10);
    if (isNaN(halfMoves) || halfMoves < 0) {
      return {
        ok: false,
        error: "Invalid FEN: half move counter number must be a non-negative integer"
      };
    }
    if (!/^(-|[abcdefgh][36])$/.test(tokens[3])) {
      return { ok: false, error: "Invalid FEN: en-passant square is invalid" };
    }
    if (/[^kKqQ-]/.test(tokens[2])) {
      return { ok: false, error: "Invalid FEN: castling availability is invalid" };
    }
    if (!/^(w|b)$/.test(tokens[1])) {
      return { ok: false, error: "Invalid FEN: side-to-move is invalid" };
    }
    const rows = tokens[0].split("/");
    if (rows.length !== 8) {
      return {
        ok: false,
        error: "Invalid FEN: piece data does not contain 8 '/'-delimited rows"
      };
    }
    for (let i = 0; i < rows.length; i++) {
      let sumFields = 0;
      let previousWasNumber = false;
      for (let k = 0; k < rows[i].length; k++) {
        if (isDigit(rows[i][k])) {
          if (previousWasNumber) {
            return {
              ok: false,
              error: "Invalid FEN: piece data is invalid (consecutive number)"
            };
          }
          sumFields += parseInt(rows[i][k], 10);
          previousWasNumber = true;
        } else {
          if (!/^[prnbqkPRNBQK]$/.test(rows[i][k])) {
            return {
              ok: false,
              error: "Invalid FEN: piece data is invalid (invalid piece)"
            };
          }
          sumFields += 1;
          previousWasNumber = false;
        }
      }
      if (sumFields !== 8) {
        return {
          ok: false,
          error: "Invalid FEN: piece data is invalid (too many squares in rank)"
        };
      }
    }
    if (tokens[3][1] == "3" && tokens[1] == "w" || tokens[3][1] == "6" && tokens[1] == "b") {
      return { ok: false, error: "Invalid FEN: illegal en-passant square" };
    }
    const kings = [
      { color: "white", regex: /K/g },
      { color: "black", regex: /k/g }
    ];
    for (const { color, regex } of kings) {
      if (!regex.test(tokens[0])) {
        return { ok: false, error: `Invalid FEN: missing ${color} king` };
      }
      if ((tokens[0].match(regex) || []).length > 1) {
        return { ok: false, error: `Invalid FEN: too many ${color} kings` };
      }
    }
    if (Array.from(rows[0] + rows[7]).some((char) => char.toUpperCase() === "P")) {
      return {
        ok: false,
        error: "Invalid FEN: some pawns are on the edge rows"
      };
    }
    return { ok: true };
  }
  function getDisambiguator(move, moves) {
    const from = move.from;
    const to = move.to;
    const piece = move.piece;
    let ambiguities = 0;
    let sameRank = 0;
    let sameFile = 0;
    for (let i = 0, len = moves.length; i < len; i++) {
      const ambigFrom = moves[i].from;
      const ambigTo = moves[i].to;
      const ambigPiece = moves[i].piece;
      if (piece === ambigPiece && from !== ambigFrom && to === ambigTo) {
        ambiguities++;
        if (rank(from) === rank(ambigFrom)) {
          sameRank++;
        }
        if (file(from) === file(ambigFrom)) {
          sameFile++;
        }
      }
    }
    if (ambiguities > 0) {
      if (sameRank > 0 && sameFile > 0) {
        return algebraic(from);
      } else if (sameFile > 0) {
        return algebraic(from).charAt(1);
      } else {
        return algebraic(from).charAt(0);
      }
    }
    return "";
  }
  function addMove(moves, color, from, to, piece, captured = void 0, flags = BITS.NORMAL) {
    const r = rank(to);
    if (piece === PAWN && (r === RANK_1 || r === RANK_8)) {
      for (let i = 0; i < PROMOTIONS.length; i++) {
        const promotion = PROMOTIONS[i];
        moves.push({
          color,
          from,
          to,
          piece,
          captured,
          promotion,
          flags: flags | BITS.PROMOTION
        });
      }
    } else {
      moves.push({
        color,
        from,
        to,
        piece,
        captured,
        flags
      });
    }
  }
  function inferPieceType(san) {
    let pieceType = san.charAt(0);
    if (pieceType >= "a" && pieceType <= "h") {
      const matches = san.match(/[a-h]\d.*[a-h]\d/);
      if (matches) {
        return void 0;
      }
      return PAWN;
    }
    pieceType = pieceType.toLowerCase();
    if (pieceType === "o") {
      return KING;
    }
    return pieceType;
  }
  function strippedSan(move) {
    return move.replace(/=/, "").replace(/[+#]?[?!]*$/, "");
  }
  var Chess = class {
    _board = new Array(128);
    _turn = WHITE;
    _header = {};
    _kings = { w: EMPTY, b: EMPTY };
    _epSquare = -1;
    _halfMoves = 0;
    _moveNumber = 0;
    _history = [];
    _comments = {};
    _castling = { w: 0, b: 0 };
    _hash = 0n;
    // tracks number of times a position has been seen for repetition checking
    _positionCount = /* @__PURE__ */ new Map();
    constructor(fen = DEFAULT_POSITION, { skipValidation = false } = {}) {
      this.load(fen, { skipValidation });
    }
    clear({ preserveHeaders = false } = {}) {
      this._board = new Array(128);
      this._kings = { w: EMPTY, b: EMPTY };
      this._turn = WHITE;
      this._castling = { w: 0, b: 0 };
      this._epSquare = EMPTY;
      this._halfMoves = 0;
      this._moveNumber = 1;
      this._history = [];
      this._comments = {};
      this._header = preserveHeaders ? this._header : { ...HEADER_TEMPLATE };
      this._hash = this._computeHash();
      this._positionCount = /* @__PURE__ */ new Map();
      this._header["SetUp"] = null;
      this._header["FEN"] = null;
    }
    load(fen, { skipValidation = false, preserveHeaders = false } = {}) {
      let tokens = fen.split(/\s+/);
      if (tokens.length >= 2 && tokens.length < 6) {
        const adjustments = ["-", "-", "0", "1"];
        fen = tokens.concat(adjustments.slice(-(6 - tokens.length))).join(" ");
      }
      tokens = fen.split(/\s+/);
      if (!skipValidation) {
        const { ok, error } = validateFen(fen);
        if (!ok) {
          throw new Error(error);
        }
      }
      const position = tokens[0];
      let square = 0;
      this.clear({ preserveHeaders });
      for (let i = 0; i < position.length; i++) {
        const piece = position.charAt(i);
        if (piece === "/") {
          square += 8;
        } else if (isDigit(piece)) {
          square += parseInt(piece, 10);
        } else {
          const color = piece < "a" ? WHITE : BLACK;
          this._put({ type: piece.toLowerCase(), color }, algebraic(square));
          square++;
        }
      }
      this._turn = tokens[1];
      if (tokens[2].indexOf("K") > -1) {
        this._castling.w |= BITS.KSIDE_CASTLE;
      }
      if (tokens[2].indexOf("Q") > -1) {
        this._castling.w |= BITS.QSIDE_CASTLE;
      }
      if (tokens[2].indexOf("k") > -1) {
        this._castling.b |= BITS.KSIDE_CASTLE;
      }
      if (tokens[2].indexOf("q") > -1) {
        this._castling.b |= BITS.QSIDE_CASTLE;
      }
      this._epSquare = tokens[3] === "-" ? EMPTY : Ox88[tokens[3]];
      this._halfMoves = parseInt(tokens[4], 10);
      this._moveNumber = parseInt(tokens[5], 10);
      this._hash = this._computeHash();
      this._updateSetup(fen);
      this._incPositionCount();
    }
    fen({ forceEnpassantSquare = false } = {}) {
      let empty = 0;
      let fen = "";
      for (let i = Ox88.a8; i <= Ox88.h1; i++) {
        if (this._board[i]) {
          if (empty > 0) {
            fen += empty;
            empty = 0;
          }
          const { color, type: piece } = this._board[i];
          fen += color === WHITE ? piece.toUpperCase() : piece.toLowerCase();
        } else {
          empty++;
        }
        if (i + 1 & 136) {
          if (empty > 0) {
            fen += empty;
          }
          if (i !== Ox88.h1) {
            fen += "/";
          }
          empty = 0;
          i += 8;
        }
      }
      let castling = "";
      if (this._castling[WHITE] & BITS.KSIDE_CASTLE) {
        castling += "K";
      }
      if (this._castling[WHITE] & BITS.QSIDE_CASTLE) {
        castling += "Q";
      }
      if (this._castling[BLACK] & BITS.KSIDE_CASTLE) {
        castling += "k";
      }
      if (this._castling[BLACK] & BITS.QSIDE_CASTLE) {
        castling += "q";
      }
      castling = castling || "-";
      let epSquare = "-";
      if (this._epSquare !== EMPTY) {
        if (forceEnpassantSquare) {
          epSquare = algebraic(this._epSquare);
        } else {
          const bigPawnSquare = this._epSquare + (this._turn === WHITE ? 16 : -16);
          const squares = [bigPawnSquare + 1, bigPawnSquare - 1];
          for (const square of squares) {
            if (square & 136) {
              continue;
            }
            const color = this._turn;
            if (this._board[square]?.color === color && this._board[square]?.type === PAWN) {
              this._makeMove({
                color,
                from: square,
                to: this._epSquare,
                piece: PAWN,
                captured: PAWN,
                flags: BITS.EP_CAPTURE
              });
              const isLegal = !this._isKingAttacked(color);
              this._undoMove();
              if (isLegal) {
                epSquare = algebraic(this._epSquare);
                break;
              }
            }
          }
        }
      }
      return [
        fen,
        this._turn,
        castling,
        epSquare,
        this._halfMoves,
        this._moveNumber
      ].join(" ");
    }
    _pieceKey(i) {
      if (!this._board[i]) {
        return 0n;
      }
      const { color, type } = this._board[i];
      const colorIndex = {
        w: 0,
        b: 1
      }[color];
      const typeIndex = {
        p: 0,
        n: 1,
        b: 2,
        r: 3,
        q: 4,
        k: 5
      }[type];
      return PIECE_KEYS[colorIndex][typeIndex][i];
    }
    _epKey() {
      return this._epSquare === EMPTY ? 0n : EP_KEYS[this._epSquare & 7];
    }
    _castlingKey() {
      const index = this._castling.w >> 5 | this._castling.b >> 3;
      return CASTLING_KEYS[index];
    }
    _computeHash() {
      let hash = 0n;
      for (let i = Ox88.a8; i <= Ox88.h1; i++) {
        if (i & 136) {
          i += 7;
          continue;
        }
        if (this._board[i]) {
          hash ^= this._pieceKey(i);
        }
      }
      hash ^= this._epKey();
      hash ^= this._castlingKey();
      if (this._turn === "b") {
        hash ^= SIDE_KEY;
      }
      return hash;
    }
    /*
     * Called when the initial board setup is changed with put() or remove().
     * modifies the SetUp and FEN properties of the header object. If the FEN
     * is equal to the default position, the SetUp and FEN are deleted the setup
     * is only updated if history.length is zero, ie moves haven't been made.
     */
    _updateSetup(fen) {
      if (this._history.length > 0)
        return;
      if (fen !== DEFAULT_POSITION) {
        this._header["SetUp"] = "1";
        this._header["FEN"] = fen;
      } else {
        this._header["SetUp"] = null;
        this._header["FEN"] = null;
      }
    }
    reset() {
      this.load(DEFAULT_POSITION);
    }
    get(square) {
      return this._board[Ox88[square]];
    }
    findPiece(piece) {
      const squares = [];
      for (let i = Ox88.a8; i <= Ox88.h1; i++) {
        if (i & 136) {
          i += 7;
          continue;
        }
        if (!this._board[i] || this._board[i]?.color !== piece.color) {
          continue;
        }
        if (this._board[i].color === piece.color && this._board[i].type === piece.type) {
          squares.push(algebraic(i));
        }
      }
      return squares;
    }
    put({ type, color }, square) {
      if (this._put({ type, color }, square)) {
        this._updateCastlingRights();
        this._updateEnPassantSquare();
        this._updateSetup(this.fen());
        return true;
      }
      return false;
    }
    _set(sq, piece) {
      this._hash ^= this._pieceKey(sq);
      this._board[sq] = piece;
      this._hash ^= this._pieceKey(sq);
    }
    _put({ type, color }, square) {
      if (SYMBOLS.indexOf(type.toLowerCase()) === -1) {
        return false;
      }
      if (!(square in Ox88)) {
        return false;
      }
      const sq = Ox88[square];
      if (type == KING && !(this._kings[color] == EMPTY || this._kings[color] == sq)) {
        return false;
      }
      const currentPieceOnSquare = this._board[sq];
      if (currentPieceOnSquare && currentPieceOnSquare.type === KING) {
        this._kings[currentPieceOnSquare.color] = EMPTY;
      }
      this._set(sq, { type, color });
      if (type === KING) {
        this._kings[color] = sq;
      }
      return true;
    }
    _clear(sq) {
      this._hash ^= this._pieceKey(sq);
      delete this._board[sq];
    }
    remove(square) {
      const piece = this.get(square);
      this._clear(Ox88[square]);
      if (piece && piece.type === KING) {
        this._kings[piece.color] = EMPTY;
      }
      this._updateCastlingRights();
      this._updateEnPassantSquare();
      this._updateSetup(this.fen());
      return piece;
    }
    _updateCastlingRights() {
      this._hash ^= this._castlingKey();
      const whiteKingInPlace = this._board[Ox88.e1]?.type === KING && this._board[Ox88.e1]?.color === WHITE;
      const blackKingInPlace = this._board[Ox88.e8]?.type === KING && this._board[Ox88.e8]?.color === BLACK;
      if (!whiteKingInPlace || this._board[Ox88.a1]?.type !== ROOK || this._board[Ox88.a1]?.color !== WHITE) {
        this._castling.w &= -65;
      }
      if (!whiteKingInPlace || this._board[Ox88.h1]?.type !== ROOK || this._board[Ox88.h1]?.color !== WHITE) {
        this._castling.w &= -33;
      }
      if (!blackKingInPlace || this._board[Ox88.a8]?.type !== ROOK || this._board[Ox88.a8]?.color !== BLACK) {
        this._castling.b &= -65;
      }
      if (!blackKingInPlace || this._board[Ox88.h8]?.type !== ROOK || this._board[Ox88.h8]?.color !== BLACK) {
        this._castling.b &= -33;
      }
      this._hash ^= this._castlingKey();
    }
    _updateEnPassantSquare() {
      if (this._epSquare === EMPTY) {
        return;
      }
      const startSquare = this._epSquare + (this._turn === WHITE ? -16 : 16);
      const currentSquare = this._epSquare + (this._turn === WHITE ? 16 : -16);
      const attackers = [currentSquare + 1, currentSquare - 1];
      if (this._board[startSquare] !== null || this._board[this._epSquare] !== null || this._board[currentSquare]?.color !== swapColor(this._turn) || this._board[currentSquare]?.type !== PAWN) {
        this._hash ^= this._epKey();
        this._epSquare = EMPTY;
        return;
      }
      const canCapture = (square) => !(square & 136) && this._board[square]?.color === this._turn && this._board[square]?.type === PAWN;
      if (!attackers.some(canCapture)) {
        this._hash ^= this._epKey();
        this._epSquare = EMPTY;
      }
    }
    _attacked(color, square, verbose) {
      const attackers = [];
      for (let i = Ox88.a8; i <= Ox88.h1; i++) {
        if (i & 136) {
          i += 7;
          continue;
        }
        if (this._board[i] === void 0 || this._board[i].color !== color) {
          continue;
        }
        const piece = this._board[i];
        const difference = i - square;
        if (difference === 0) {
          continue;
        }
        const index = difference + 119;
        if (ATTACKS[index] & PIECE_MASKS[piece.type]) {
          if (piece.type === PAWN) {
            if (difference > 0 && piece.color === WHITE || difference <= 0 && piece.color === BLACK) {
              if (!verbose) {
                return true;
              } else {
                attackers.push(algebraic(i));
              }
            }
            continue;
          }
          if (piece.type === "n" || piece.type === "k") {
            if (!verbose) {
              return true;
            } else {
              attackers.push(algebraic(i));
              continue;
            }
          }
          const offset = RAYS[index];
          let j = i + offset;
          let blocked = false;
          while (j !== square) {
            if (this._board[j] != null) {
              blocked = true;
              break;
            }
            j += offset;
          }
          if (!blocked) {
            if (!verbose) {
              return true;
            } else {
              attackers.push(algebraic(i));
              continue;
            }
          }
        }
      }
      if (verbose) {
        return attackers;
      } else {
        return false;
      }
    }
    attackers(square, attackedBy) {
      if (!attackedBy) {
        return this._attacked(this._turn, Ox88[square], true);
      } else {
        return this._attacked(attackedBy, Ox88[square], true);
      }
    }
    _isKingAttacked(color) {
      const square = this._kings[color];
      return square === -1 ? false : this._attacked(swapColor(color), square);
    }
    hash() {
      return this._hash.toString(16);
    }
    isAttacked(square, attackedBy) {
      return this._attacked(attackedBy, Ox88[square]);
    }
    isCheck() {
      return this._isKingAttacked(this._turn);
    }
    inCheck() {
      return this.isCheck();
    }
    isCheckmate() {
      return this.isCheck() && this._moves().length === 0;
    }
    isStalemate() {
      return !this.isCheck() && this._moves().length === 0;
    }
    isInsufficientMaterial() {
      const pieces2 = {
        b: 0,
        n: 0,
        r: 0,
        q: 0,
        k: 0,
        p: 0
      };
      const bishops = [];
      let numPieces = 0;
      let squareColor = 0;
      for (let i = Ox88.a8; i <= Ox88.h1; i++) {
        squareColor = (squareColor + 1) % 2;
        if (i & 136) {
          i += 7;
          continue;
        }
        const piece = this._board[i];
        if (piece) {
          pieces2[piece.type] = piece.type in pieces2 ? pieces2[piece.type] + 1 : 1;
          if (piece.type === BISHOP) {
            bishops.push(squareColor);
          }
          numPieces++;
        }
      }
      if (numPieces === 2) {
        return true;
      } else if (
        // k vs. kn .... or .... k vs. kb
        numPieces === 3 && (pieces2[BISHOP] === 1 || pieces2[KNIGHT] === 1)
      ) {
        return true;
      } else if (numPieces === pieces2[BISHOP] + 2) {
        let sum = 0;
        const len = bishops.length;
        for (let i = 0; i < len; i++) {
          sum += bishops[i];
        }
        if (sum === 0 || sum === len) {
          return true;
        }
      }
      return false;
    }
    isThreefoldRepetition() {
      return this._getPositionCount(this._hash) >= 3;
    }
    isDrawByFiftyMoves() {
      return this._halfMoves >= 100;
    }
    isDraw() {
      return this.isDrawByFiftyMoves() || this.isStalemate() || this.isInsufficientMaterial() || this.isThreefoldRepetition();
    }
    isGameOver() {
      return this.isCheckmate() || this.isDraw();
    }
    moves({ verbose = false, square = void 0, piece = void 0 } = {}) {
      const moves = this._moves({ square, piece });
      if (verbose) {
        return moves.map((move) => new Move(this, move));
      } else {
        return moves.map((move) => this._moveToSan(move, moves));
      }
    }
    _moves({ legal = true, piece = void 0, square = void 0 } = {}) {
      const forSquare = square ? square.toLowerCase() : void 0;
      const forPiece = piece?.toLowerCase();
      const moves = [];
      const us = this._turn;
      const them = swapColor(us);
      let firstSquare = Ox88.a8;
      let lastSquare = Ox88.h1;
      let singleSquare = false;
      if (forSquare) {
        if (!(forSquare in Ox88)) {
          return [];
        } else {
          firstSquare = lastSquare = Ox88[forSquare];
          singleSquare = true;
        }
      }
      for (let from = firstSquare; from <= lastSquare; from++) {
        if (from & 136) {
          from += 7;
          continue;
        }
        if (!this._board[from] || this._board[from].color === them) {
          continue;
        }
        const { type } = this._board[from];
        let to;
        if (type === PAWN) {
          if (forPiece && forPiece !== type)
            continue;
          to = from + PAWN_OFFSETS[us][0];
          if (!this._board[to]) {
            addMove(moves, us, from, to, PAWN);
            to = from + PAWN_OFFSETS[us][1];
            if (SECOND_RANK[us] === rank(from) && !this._board[to]) {
              addMove(moves, us, from, to, PAWN, void 0, BITS.BIG_PAWN);
            }
          }
          for (let j = 2; j < 4; j++) {
            to = from + PAWN_OFFSETS[us][j];
            if (to & 136)
              continue;
            if (this._board[to]?.color === them) {
              addMove(moves, us, from, to, PAWN, this._board[to].type, BITS.CAPTURE);
            } else if (to === this._epSquare) {
              addMove(moves, us, from, to, PAWN, PAWN, BITS.EP_CAPTURE);
            }
          }
        } else {
          if (forPiece && forPiece !== type)
            continue;
          for (let j = 0, len = PIECE_OFFSETS[type].length; j < len; j++) {
            const offset = PIECE_OFFSETS[type][j];
            to = from;
            while (true) {
              to += offset;
              if (to & 136)
                break;
              if (!this._board[to]) {
                addMove(moves, us, from, to, type);
              } else {
                if (this._board[to].color === us)
                  break;
                addMove(moves, us, from, to, type, this._board[to].type, BITS.CAPTURE);
                break;
              }
              if (type === KNIGHT || type === KING)
                break;
            }
          }
        }
      }
      if (forPiece === void 0 || forPiece === KING) {
        if (!singleSquare || lastSquare === this._kings[us]) {
          if (this._castling[us] & BITS.KSIDE_CASTLE) {
            const castlingFrom = this._kings[us];
            const castlingTo = castlingFrom + 2;
            if (!this._board[castlingFrom + 1] && !this._board[castlingTo] && !this._attacked(them, this._kings[us]) && !this._attacked(them, castlingFrom + 1) && !this._attacked(them, castlingTo)) {
              addMove(moves, us, this._kings[us], castlingTo, KING, void 0, BITS.KSIDE_CASTLE);
            }
          }
          if (this._castling[us] & BITS.QSIDE_CASTLE) {
            const castlingFrom = this._kings[us];
            const castlingTo = castlingFrom - 2;
            if (!this._board[castlingFrom - 1] && !this._board[castlingFrom - 2] && !this._board[castlingFrom - 3] && !this._attacked(them, this._kings[us]) && !this._attacked(them, castlingFrom - 1) && !this._attacked(them, castlingTo)) {
              addMove(moves, us, this._kings[us], castlingTo, KING, void 0, BITS.QSIDE_CASTLE);
            }
          }
        }
      }
      if (!legal || this._kings[us] === -1) {
        return moves;
      }
      const legalMoves = [];
      for (let i = 0, len = moves.length; i < len; i++) {
        this._makeMove(moves[i]);
        if (!this._isKingAttacked(us)) {
          legalMoves.push(moves[i]);
        }
        this._undoMove();
      }
      return legalMoves;
    }
    move(move, { strict = false } = {}) {
      let moveObj = null;
      if (typeof move === "string") {
        moveObj = this._moveFromSan(move, strict);
      } else if (move === null) {
        moveObj = this._moveFromSan(SAN_NULLMOVE, strict);
      } else if (typeof move === "object") {
        const moves = this._moves();
        for (let i = 0, len = moves.length; i < len; i++) {
          if (move.from === algebraic(moves[i].from) && move.to === algebraic(moves[i].to) && (!("promotion" in moves[i]) || move.promotion === moves[i].promotion)) {
            moveObj = moves[i];
            break;
          }
        }
      }
      if (!moveObj) {
        if (typeof move === "string") {
          throw new Error(`Invalid move: ${move}`);
        } else {
          throw new Error(`Invalid move: ${JSON.stringify(move)}`);
        }
      }
      if (this.isCheck() && moveObj.flags & BITS.NULL_MOVE) {
        throw new Error("Null move not allowed when in check");
      }
      const prettyMove = new Move(this, moveObj);
      this._makeMove(moveObj);
      this._incPositionCount();
      return prettyMove;
    }
    _push(move) {
      this._history.push({
        move,
        kings: { b: this._kings.b, w: this._kings.w },
        turn: this._turn,
        castling: { b: this._castling.b, w: this._castling.w },
        epSquare: this._epSquare,
        halfMoves: this._halfMoves,
        moveNumber: this._moveNumber
      });
    }
    _movePiece(from, to) {
      this._hash ^= this._pieceKey(from);
      this._board[to] = this._board[from];
      delete this._board[from];
      this._hash ^= this._pieceKey(to);
    }
    _makeMove(move) {
      const us = this._turn;
      const them = swapColor(us);
      this._push(move);
      if (move.flags & BITS.NULL_MOVE) {
        if (us === BLACK) {
          this._moveNumber++;
        }
        this._halfMoves++;
        this._turn = them;
        this._epSquare = EMPTY;
        return;
      }
      this._hash ^= this._epKey();
      this._hash ^= this._castlingKey();
      if (move.captured) {
        this._hash ^= this._pieceKey(move.to);
      }
      this._movePiece(move.from, move.to);
      if (move.flags & BITS.EP_CAPTURE) {
        if (this._turn === BLACK) {
          this._clear(move.to - 16);
        } else {
          this._clear(move.to + 16);
        }
      }
      if (move.promotion) {
        this._clear(move.to);
        this._set(move.to, { type: move.promotion, color: us });
      }
      if (this._board[move.to].type === KING) {
        this._kings[us] = move.to;
        if (move.flags & BITS.KSIDE_CASTLE) {
          const castlingTo = move.to - 1;
          const castlingFrom = move.to + 1;
          this._movePiece(castlingFrom, castlingTo);
        } else if (move.flags & BITS.QSIDE_CASTLE) {
          const castlingTo = move.to + 1;
          const castlingFrom = move.to - 2;
          this._movePiece(castlingFrom, castlingTo);
        }
        this._castling[us] = 0;
      }
      if (this._castling[us]) {
        for (let i = 0, len = ROOKS[us].length; i < len; i++) {
          if (move.from === ROOKS[us][i].square && this._castling[us] & ROOKS[us][i].flag) {
            this._castling[us] ^= ROOKS[us][i].flag;
            break;
          }
        }
      }
      if (this._castling[them]) {
        for (let i = 0, len = ROOKS[them].length; i < len; i++) {
          if (move.to === ROOKS[them][i].square && this._castling[them] & ROOKS[them][i].flag) {
            this._castling[them] ^= ROOKS[them][i].flag;
            break;
          }
        }
      }
      this._hash ^= this._castlingKey();
      if (move.flags & BITS.BIG_PAWN) {
        let epSquare;
        if (us === BLACK) {
          epSquare = move.to - 16;
        } else {
          epSquare = move.to + 16;
        }
        if (!(move.to - 1 & 136) && this._board[move.to - 1]?.type === PAWN && this._board[move.to - 1]?.color === them || !(move.to + 1 & 136) && this._board[move.to + 1]?.type === PAWN && this._board[move.to + 1]?.color === them) {
          this._epSquare = epSquare;
          this._hash ^= this._epKey();
        } else {
          this._epSquare = EMPTY;
        }
      } else {
        this._epSquare = EMPTY;
      }
      if (move.piece === PAWN) {
        this._halfMoves = 0;
      } else if (move.flags & (BITS.CAPTURE | BITS.EP_CAPTURE)) {
        this._halfMoves = 0;
      } else {
        this._halfMoves++;
      }
      if (us === BLACK) {
        this._moveNumber++;
      }
      this._turn = them;
      this._hash ^= SIDE_KEY;
    }
    undo() {
      const hash = this._hash;
      const move = this._undoMove();
      if (move) {
        const prettyMove = new Move(this, move);
        this._decPositionCount(hash);
        return prettyMove;
      }
      return null;
    }
    _undoMove() {
      const old = this._history.pop();
      if (old === void 0) {
        return null;
      }
      this._hash ^= this._epKey();
      this._hash ^= this._castlingKey();
      const move = old.move;
      this._kings = old.kings;
      this._turn = old.turn;
      this._castling = old.castling;
      this._epSquare = old.epSquare;
      this._halfMoves = old.halfMoves;
      this._moveNumber = old.moveNumber;
      this._hash ^= this._epKey();
      this._hash ^= this._castlingKey();
      this._hash ^= SIDE_KEY;
      const us = this._turn;
      const them = swapColor(us);
      if (move.flags & BITS.NULL_MOVE) {
        return move;
      }
      this._movePiece(move.to, move.from);
      if (move.piece) {
        this._clear(move.from);
        this._set(move.from, { type: move.piece, color: us });
      }
      if (move.captured) {
        if (move.flags & BITS.EP_CAPTURE) {
          let index;
          if (us === BLACK) {
            index = move.to - 16;
          } else {
            index = move.to + 16;
          }
          this._set(index, { type: PAWN, color: them });
        } else {
          this._set(move.to, { type: move.captured, color: them });
        }
      }
      if (move.flags & (BITS.KSIDE_CASTLE | BITS.QSIDE_CASTLE)) {
        let castlingTo, castlingFrom;
        if (move.flags & BITS.KSIDE_CASTLE) {
          castlingTo = move.to + 1;
          castlingFrom = move.to - 1;
        } else {
          castlingTo = move.to - 2;
          castlingFrom = move.to + 1;
        }
        this._movePiece(castlingFrom, castlingTo);
      }
      return move;
    }
    pgn({ newline = "\n", maxWidth = 0 } = {}) {
      const result = [];
      let headerExists = false;
      for (const i in this._header) {
        const headerTag = this._header[i];
        if (headerTag)
          result.push(`[${i} "${this._header[i]}"]` + newline);
        headerExists = true;
      }
      if (headerExists && this._history.length) {
        result.push(newline);
      }
      const appendComment = (moveString2) => {
        const comment = this._comments[this.fen()];
        if (typeof comment !== "undefined") {
          const delimiter = moveString2.length > 0 ? " " : "";
          moveString2 = `${moveString2}${delimiter}{${comment}}`;
        }
        return moveString2;
      };
      const reversedHistory = [];
      while (this._history.length > 0) {
        reversedHistory.push(this._undoMove());
      }
      const moves = [];
      let moveString = "";
      if (reversedHistory.length === 0) {
        moves.push(appendComment(""));
      }
      while (reversedHistory.length > 0) {
        moveString = appendComment(moveString);
        const move = reversedHistory.pop();
        if (!move) {
          break;
        }
        if (!this._history.length && move.color === "b") {
          const prefix = `${this._moveNumber}. ...`;
          moveString = moveString ? `${moveString} ${prefix}` : prefix;
        } else if (move.color === "w") {
          if (moveString.length) {
            moves.push(moveString);
          }
          moveString = this._moveNumber + ".";
        }
        moveString = moveString + " " + this._moveToSan(move, this._moves({ legal: true }));
        this._makeMove(move);
      }
      if (moveString.length) {
        moves.push(appendComment(moveString));
      }
      moves.push(this._header.Result || "*");
      if (maxWidth === 0) {
        return result.join("") + moves.join(" ");
      }
      const strip = function() {
        if (result.length > 0 && result[result.length - 1] === " ") {
          result.pop();
          return true;
        }
        return false;
      };
      const wrapComment = function(width, move) {
        for (const token of move.split(" ")) {
          if (!token) {
            continue;
          }
          if (width + token.length > maxWidth) {
            while (strip()) {
              width--;
            }
            result.push(newline);
            width = 0;
          }
          result.push(token);
          width += token.length;
          result.push(" ");
          width++;
        }
        if (strip()) {
          width--;
        }
        return width;
      };
      let currentWidth = 0;
      for (let i = 0; i < moves.length; i++) {
        if (currentWidth + moves[i].length > maxWidth) {
          if (moves[i].includes("{")) {
            currentWidth = wrapComment(currentWidth, moves[i]);
            continue;
          }
        }
        if (currentWidth + moves[i].length > maxWidth && i !== 0) {
          if (result[result.length - 1] === " ") {
            result.pop();
          }
          result.push(newline);
          currentWidth = 0;
        } else if (i !== 0) {
          result.push(" ");
          currentWidth++;
        }
        result.push(moves[i]);
        currentWidth += moves[i].length;
      }
      return result.join("");
    }
    /**
     * @deprecated Use `setHeader` and `getHeaders` instead. This method will return null header tags (which is not what you want)
     */
    header(...args) {
      for (let i = 0; i < args.length; i += 2) {
        if (typeof args[i] === "string" && typeof args[i + 1] === "string") {
          this._header[args[i]] = args[i + 1];
        }
      }
      return this._header;
    }
    // TODO: value validation per spec
    setHeader(key2, value2) {
      this._header[key2] = value2 ?? SEVEN_TAG_ROSTER[key2] ?? null;
      return this.getHeaders();
    }
    removeHeader(key2) {
      if (key2 in this._header) {
        this._header[key2] = SEVEN_TAG_ROSTER[key2] || null;
        return true;
      }
      return false;
    }
    // return only non-null headers (omit placemarker nulls)
    getHeaders() {
      const nonNullHeaders = {};
      for (const [key2, value2] of Object.entries(this._header)) {
        if (value2 !== null) {
          nonNullHeaders[key2] = value2;
        }
      }
      return nonNullHeaders;
    }
    loadPgn(pgn2, { strict = false, newlineChar = "\r?\n" } = {}) {
      if (newlineChar !== "\r?\n") {
        pgn2 = pgn2.replace(new RegExp(newlineChar, "g"), "\n");
      }
      const parsedPgn = peg$parse(pgn2);
      this.reset();
      const headers = parsedPgn.headers;
      let fen = "";
      for (const key2 in headers) {
        if (key2.toLowerCase() === "fen") {
          fen = headers[key2];
        }
        this.header(key2, headers[key2]);
      }
      if (!strict) {
        if (fen) {
          this.load(fen, { preserveHeaders: true });
        }
      } else {
        if (headers["SetUp"] === "1") {
          if (!("FEN" in headers)) {
            throw new Error("Invalid PGN: FEN tag must be supplied with SetUp tag");
          }
          this.load(headers["FEN"], { preserveHeaders: true });
        }
      }
      let node2 = parsedPgn.root;
      while (node2) {
        if (node2.move) {
          const move = this._moveFromSan(node2.move, strict);
          if (move == null) {
            throw new Error(`Invalid move in PGN: ${node2.move}`);
          } else {
            this._makeMove(move);
            this._incPositionCount();
          }
        }
        if (node2.comment !== void 0) {
          this._comments[this.fen()] = node2.comment;
        }
        node2 = node2.variations[0];
      }
      const result = parsedPgn.result;
      if (result && Object.keys(this._header).length && this._header["Result"] !== result) {
        this.setHeader("Result", result);
      }
    }
    /*
     * Convert a move from 0x88 coordinates to Standard Algebraic Notation
     * (SAN)
     *
     * @param {boolean} strict Use the strict SAN parser. It will throw errors
     * on overly disambiguated moves (see below):
     *
     * r1bqkbnr/ppp2ppp/2n5/1B1pP3/4P3/8/PPPP2PP/RNBQK1NR b KQkq - 2 4
     * 4. ... Nge7 is overly disambiguated because the knight on c6 is pinned
     * 4. ... Ne7 is technically the valid SAN
     */
    _moveToSan(move, moves) {
      let output = "";
      if (move.flags & BITS.KSIDE_CASTLE) {
        output = "O-O";
      } else if (move.flags & BITS.QSIDE_CASTLE) {
        output = "O-O-O";
      } else if (move.flags & BITS.NULL_MOVE) {
        return SAN_NULLMOVE;
      } else {
        if (move.piece !== PAWN) {
          const disambiguator = getDisambiguator(move, moves);
          output += move.piece.toUpperCase() + disambiguator;
        }
        if (move.flags & (BITS.CAPTURE | BITS.EP_CAPTURE)) {
          if (move.piece === PAWN) {
            output += algebraic(move.from)[0];
          }
          output += "x";
        }
        output += algebraic(move.to);
        if (move.promotion) {
          output += "=" + move.promotion.toUpperCase();
        }
      }
      this._makeMove(move);
      if (this.isCheck()) {
        if (this.isCheckmate()) {
          output += "#";
        } else {
          output += "+";
        }
      }
      this._undoMove();
      return output;
    }
    // convert a move from Standard Algebraic Notation (SAN) to 0x88 coordinates
    _moveFromSan(move, strict = false) {
      let cleanMove = strippedSan(move);
      if (!strict) {
        if (cleanMove === "0-0") {
          cleanMove = "O-O";
        } else if (cleanMove === "0-0-0") {
          cleanMove = "O-O-O";
        }
      }
      if (cleanMove == SAN_NULLMOVE) {
        const res = {
          color: this._turn,
          from: 0,
          to: 0,
          piece: "k",
          flags: BITS.NULL_MOVE
        };
        return res;
      }
      let pieceType = inferPieceType(cleanMove);
      let moves = this._moves({ legal: true, piece: pieceType });
      for (let i = 0, len = moves.length; i < len; i++) {
        if (cleanMove === strippedSan(this._moveToSan(moves[i], moves))) {
          return moves[i];
        }
      }
      if (strict) {
        return null;
      }
      let piece = void 0;
      let matches = void 0;
      let from = void 0;
      let to = void 0;
      let promotion = void 0;
      let overlyDisambiguated = false;
      matches = cleanMove.match(/([pnbrqkPNBRQK])?([a-h][1-8])x?-?([a-h][1-8])([qrbnQRBN])?/);
      if (matches) {
        piece = matches[1];
        from = matches[2];
        to = matches[3];
        promotion = matches[4];
        if (from.length == 1) {
          overlyDisambiguated = true;
        }
      } else {
        matches = cleanMove.match(/([pnbrqkPNBRQK])?([a-h]?[1-8]?)x?-?([a-h][1-8])([qrbnQRBN])?/);
        if (matches) {
          piece = matches[1];
          from = matches[2];
          to = matches[3];
          promotion = matches[4];
          if (from.length == 1) {
            overlyDisambiguated = true;
          }
        }
      }
      pieceType = inferPieceType(cleanMove);
      moves = this._moves({
        legal: true,
        piece: piece ? piece : pieceType
      });
      if (!to) {
        return null;
      }
      for (let i = 0, len = moves.length; i < len; i++) {
        if (!from) {
          if (cleanMove === strippedSan(this._moveToSan(moves[i], moves)).replace("x", "")) {
            return moves[i];
          }
        } else if ((!piece || piece.toLowerCase() == moves[i].piece) && Ox88[from] == moves[i].from && Ox88[to] == moves[i].to && (!promotion || promotion.toLowerCase() == moves[i].promotion)) {
          return moves[i];
        } else if (overlyDisambiguated) {
          const square = algebraic(moves[i].from);
          if ((!piece || piece.toLowerCase() == moves[i].piece) && Ox88[to] == moves[i].to && (from == square[0] || from == square[1]) && (!promotion || promotion.toLowerCase() == moves[i].promotion)) {
            return moves[i];
          }
        }
      }
      return null;
    }
    ascii() {
      let s = "   +------------------------+\n";
      for (let i = Ox88.a8; i <= Ox88.h1; i++) {
        if (file(i) === 0) {
          s += " " + "87654321"[rank(i)] + " |";
        }
        if (this._board[i]) {
          const piece = this._board[i].type;
          const color = this._board[i].color;
          const symbol = color === WHITE ? piece.toUpperCase() : piece.toLowerCase();
          s += " " + symbol + " ";
        } else {
          s += " . ";
        }
        if (i + 1 & 136) {
          s += "|\n";
          i += 8;
        }
      }
      s += "   +------------------------+\n";
      s += "     a  b  c  d  e  f  g  h";
      return s;
    }
    perft(depth2) {
      const moves = this._moves({ legal: false });
      let nodes = 0;
      const color = this._turn;
      for (let i = 0, len = moves.length; i < len; i++) {
        this._makeMove(moves[i]);
        if (!this._isKingAttacked(color)) {
          if (depth2 - 1 > 0) {
            nodes += this.perft(depth2 - 1);
          } else {
            nodes++;
          }
        }
        this._undoMove();
      }
      return nodes;
    }
    setTurn(color) {
      if (this._turn == color) {
        return false;
      }
      this.move("--");
      return true;
    }
    turn() {
      return this._turn;
    }
    board() {
      const output = [];
      let row = [];
      for (let i = Ox88.a8; i <= Ox88.h1; i++) {
        if (this._board[i] == null) {
          row.push(null);
        } else {
          row.push({
            square: algebraic(i),
            type: this._board[i].type,
            color: this._board[i].color
          });
        }
        if (i + 1 & 136) {
          output.push(row);
          row = [];
          i += 8;
        }
      }
      return output;
    }
    squareColor(square) {
      if (square in Ox88) {
        const sq = Ox88[square];
        return (rank(sq) + file(sq)) % 2 === 0 ? "light" : "dark";
      }
      return null;
    }
    history({ verbose = false } = {}) {
      const reversedHistory = [];
      const moveHistory = [];
      while (this._history.length > 0) {
        reversedHistory.push(this._undoMove());
      }
      while (true) {
        const move = reversedHistory.pop();
        if (!move) {
          break;
        }
        if (verbose) {
          moveHistory.push(new Move(this, move));
        } else {
          moveHistory.push(this._moveToSan(move, this._moves()));
        }
        this._makeMove(move);
      }
      return moveHistory;
    }
    /*
     * Keeps track of position occurrence counts for the purpose of repetition
     * checking. Old positions are removed from the map if their counts are reduced to 0.
     */
    _getPositionCount(hash) {
      return this._positionCount.get(hash) ?? 0;
    }
    _incPositionCount() {
      this._positionCount.set(this._hash, (this._positionCount.get(this._hash) ?? 0) + 1);
    }
    _decPositionCount(hash) {
      const currentCount = this._positionCount.get(hash) ?? 0;
      if (currentCount === 1) {
        this._positionCount.delete(hash);
      } else {
        this._positionCount.set(hash, currentCount - 1);
      }
    }
    _pruneComments() {
      const reversedHistory = [];
      const currentComments = {};
      const copyComment = (fen) => {
        if (fen in this._comments) {
          currentComments[fen] = this._comments[fen];
        }
      };
      while (this._history.length > 0) {
        reversedHistory.push(this._undoMove());
      }
      copyComment(this.fen());
      while (true) {
        const move = reversedHistory.pop();
        if (!move) {
          break;
        }
        this._makeMove(move);
        copyComment(this.fen());
      }
      this._comments = currentComments;
    }
    getComment() {
      return this._comments[this.fen()];
    }
    setComment(comment) {
      this._comments[this.fen()] = comment.replace("{", "[").replace("}", "]");
    }
    /**
     * @deprecated Renamed to `removeComment` for consistency
     */
    deleteComment() {
      return this.removeComment();
    }
    removeComment() {
      const comment = this._comments[this.fen()];
      delete this._comments[this.fen()];
      return comment;
    }
    getComments() {
      this._pruneComments();
      return Object.keys(this._comments).map((fen) => {
        return { fen, comment: this._comments[fen] };
      });
    }
    /**
     * @deprecated Renamed to `removeComments` for consistency
     */
    deleteComments() {
      return this.removeComments();
    }
    removeComments() {
      this._pruneComments();
      return Object.keys(this._comments).map((fen) => {
        const comment = this._comments[fen];
        delete this._comments[fen];
        return { fen, comment };
      });
    }
    setCastlingRights(color, rights) {
      for (const side of [KING, QUEEN]) {
        if (rights[side] !== void 0) {
          if (rights[side]) {
            this._castling[color] |= SIDES[side];
          } else {
            this._castling[color] &= ~SIDES[side];
          }
        }
      }
      this._updateCastlingRights();
      const result = this.getCastlingRights(color);
      return (rights[KING] === void 0 || rights[KING] === result[KING]) && (rights[QUEEN] === void 0 || rights[QUEEN] === result[QUEEN]);
    }
    getCastlingRights(color) {
      return {
        [KING]: (this._castling[color] & SIDES[KING]) !== 0,
        [QUEEN]: (this._castling[color] & SIDES[QUEEN]) !== 0
      };
    }
    moveNumber() {
      return this._moveNumber;
    }
  };

  // src/position.ts
  var START = DEFAULT_POSITION;
  function siteHostname() {
    try {
      return String(location.hostname || "").toLowerCase();
    } catch {
      return "";
    }
  }
  function hostIsLichess(host) {
    const h = String(host || siteHostname()).toLowerCase();
    return h === "lichess.org" || h.endsWith(".lichess.org");
  }
  function hostIsChessCom(host) {
    const h = String(host || siteHostname()).toLowerCase();
    return h === "chess.com" || h.endsWith(".chess.com");
  }
  var LICHESS_NON_GAME_SEGMENTS = new Set(["training", "analysis", "broadcast", "tournament", "swiss", "simul", "study", "studies", "opening", "openings", "variant", "patron", "account", "player", "players", "inbox", "contact", "faq", "source", "mobile", "app", "editor", "paste", "import", "login", "signup", "logout", "settings", "preferences", "timeline", "search", "games", "stream", "streams", "video", "videos", "learn", "practice", "coach", "event", "events", "team", "teams", "club", "clubs", "dgt", "dev", "mod", "report", "appeal", "class", "calendar", "help", "about", "terms", "privacy", "ads", "changelog", "password", "email", "oauth", "api", "assets", "images", "fonts", "robots", "manifest", "play", "game"]);
  function lichessPathAllowed(path) {
    const p = String(path || "");
    // Main supported surfaces: /play, /analysis (including /analysis/<variant>/<fen>),
    // and explicit live-game routes /game/<id>.
    if (/^\/(?:[a-z]{2}(?:-[a-z]{2})?\/)?(?:play|analysis|game)(?:\/|$)/i.test(p)) return true;
    // Lichess also serves live games from root URLs: /<8-char game id> or /<12-char full id>.
    const m = p.match(/^\/(?:[a-z]{2}(?:-[a-z]{2})?\/)?([A-Za-z0-9]{8}|[A-Za-z0-9]{12})(?:\/(?:white|black))?\/?$/i);
    if (m && !LICHESS_NON_GAME_SEGMENTS.has(m[1].toLowerCase())) return true;
    return false;
  }
  function allowedPage(path, host) {
    const h = String(host || siteHostname()).toLowerCase();
    if (hostIsLichess(h)) return lichessPathAllowed(path);
    return /^\/(?:[a-z]{2}(?:-[a-z]{2})?\/)?(?:play|analysis|live|game|puzzles?|puzzle-rush|rush|battle|lessons?|learn|train(?:ing)?|practice|drills?|tactics?|tactical(?:-duel)?|duels?|tasks?|exercises?|study|studies|compositions?|review)(?:\/|$)/i.test(path);
  }
  function validFen(fen) {
    if (typeof fen !== "string" || fen.length > 160 || fen.trim().split(/\s+/).length !== 6) return null;
    try {
      const c = new Chess(fen);
      for (const [right, king, rook] of [["K", "e1", "h1"], ["Q", "e1", "a1"], ["k", "e8", "h8"], ["q", "e8", "a8"]]) {
        if (!fen.split(" ")[2].includes(right)) continue;
        const color = right === right.toUpperCase() ? "w" : "b";
        if (c.get(king)?.type !== "k" || c.get(king)?.color !== color || c.get(rook)?.type !== "r" || c.get(rook)?.color !== color) return null;
      }
      const other = fen.split(" ");
      other[1] = other[1] === "w" ? "b" : "w";
      other[3] = "-";
      if (new Chess(other.join(" ")).isCheck()) return null;
      return c.fen();
    } catch {
      return null;
    }
  }
  function placement(pieces2) {
    const rows = [];
    for (let rank3 = 8; rank3 >= 1; rank3--) {
      let row = "", empty = 0;
      for (let file3 = 0; file3 < 8; file3++) {
        const p = pieces2.get(`${"abcdefgh"[file3]}${rank3}`);
        if (!p) {
          empty++;
          continue;
        }
        if (!/^[wb][prnbqk]$/.test(p)) return null;
        if (empty) row += empty;
        empty = 0;
        row += p[0] === "w" ? p[1].toUpperCase() : p[1];
      }
      if (empty) row += empty;
      rows.push(row);
    }
    return rows.join("/");
  }
  function squareBox(square, flipped2) {
    const f = square.charCodeAt(0) - 97, r = Number(square[1]) - 1;
    return { x: (flipped2 ? 7 - f : f) * 12.5, y: (flipped2 ? r : 7 - r) * 12.5 };
  }
  function legalPV(fen, moves) {
    const c = new Chess(fen);
    const result = [];
    for (const uci of moves.slice(0, 16)) {
      if (!/^[a-h][1-8][a-h][1-8][qrbn]?$/.test(uci)) break;
      try {
        const m = c.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] });
        result.push({ uci, san: m.san });
      } catch {
        break;
      }
    }
    return result;
  }
  var PositionTracker = class {
    chess = null;
    rejected = "";
    reset() {
      this.chess = null;
      this.rejected = "";
    }
    accept(fen) {
      const valid = validFen(fen);
      if (!valid) return false;
      this.chess = new Chess(valid);
      this.rejected = "";
      return true;
    }
    sync(board2) {
      if (!this.chess && board2 === START.split(" ")[0]) {
        this.chess = new Chess();
        return this.chess.fen();
      }
      if (!this.chess) return null;
      if (this.chess.fen().split(" ")[0] === board2) return this.chess.fen();
      const key2 = this.chess.fen() + "|" + board2;
      if (this.rejected === key2) return null;
      const c = this.chess;
      let visited = 0;
      for (let depth2 = 1; depth2 <= 2; depth2++) {
        const matches = /* @__PURE__ */ new Map();
        const search = (left, path) => {
          if (++visited > 5e3) return;
          if (!left) {
            if (c.fen().split(" ")[0] === board2) matches.set(c.fen(), path);
            return;
          }
          for (const m of c.moves({ verbose: true })) {
            c.move(m);
            search(left - 1, [...path, m.san]);
            c.undo();
          }
        };
        search(depth2, []);
        if (matches.size === 1) {
          for (const san of [...matches.values()][0]) c.move(san);
          return c.fen();
        }
        if (matches.size > 1 || visited > 5e3) {
          this.rejected = key2;
          return null;
        }
      }
      if (board2 === START.split(" ")[0]) {
        this.chess = new Chess();
        return this.chess.fen();
      }
      this.rejected = key2;
      return null;
    }
  };

  // src/vision.ts
  var CODES = ["wp", "wn", "wb", "wr", "wq", "wk", "bp", "bn", "bb", "br", "bq", "bk"];
  function classifyPixels(sample, templates) {
    const scores = [...templates].filter(([, t]) => t.length === sample.length).map(([code, t]) => {
      let error = 0, weight = 0;
      for (let i = 0; i < t.length; i += 4) {
        const a = Math.max(sample[i + 3], t[i + 3]) / 255;
        if (a < 0.03) continue;
        for (let c = 0; c < 3; c++) error += Math.abs(sample[i + c] - t[i + c]) * a;
        error += Math.abs(sample[i + 3] - t[i + 3]);
        weight += 255 * (3 * a + 1);
      }
      return { code, score: weight ? 1 - error / weight : 0 };
    }).sort((a, b) => b.score - a.score);
    return scores.length === 12 && scores[0].score > 0.96 && scores[0].score - scores[1].score > 0.012 ? scores[0].code : null;
  }
  var cache = /* @__PURE__ */ new Map();
  var banks = /* @__PURE__ */ new Map();
  var pending = /* @__PURE__ */ new Set();
  function assetUrl(el2) {
    const raw = el2.getAttribute("src") || getComputedStyle(el2).backgroundImage.match(/url\(["']?(.*?)["']?\)/)?.[1];
    if (!raw) return null;
    try {
      const u = new URL(raw, location.href);
      return ["data:", "blob:"].includes(u.protocol) || u.protocol === "https:" && u.hostname === "images.chesscomfiles.com" ? u.href : null;
    } catch {
      return null;
    }
  }
  function pixels(url) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      const timer = setTimeout(() => reject(Error("Image timeout")), 5e3);
      img.onload = () => {
        clearTimeout(timer);
        try {
          const canvas = document.createElement("canvas");
          canvas.width = canvas.height = 32;
          const ctx = canvas.getContext("2d", { willReadFrequently: true });
          ctx.drawImage(img, 0, 0, 32, 32);
          resolve(ctx.getImageData(0, 0, 32, 32).data);
        } catch (e) {
          reject(e);
        }
      };
      img.onerror = () => {
        clearTimeout(timer);
        reject(Error("Unreadable image"));
      };
      img.src = url;
    });
  }
  function cachedVisualCode(el2) {
    const url = assetUrl(el2);
    return url ? cache.get(url) ?? null : null;
  }
  function prepareVision(board2, onReady) {
    const nodes = [...board2.querySelectorAll('.piece, img[data-square], img[class*="square-"]')];
    const theme = nodes.map((n) => assetUrl(n)?.match(/\/chess-themes\/pieces\/([a-z0-9_-]+)\//i)?.[1]).find(Boolean) ?? "neo";
    for (const node2 of nodes) {
      if (/\b[wb][prnbqk]\b/.test(node2.className) || /^[wb][prnbqk]$/.test(node2.getAttribute("data-piece") ?? "")) continue;
      const url = assetUrl(node2);
      if (!url || /\/[wb][prnbqk]\.(png|svg|webp)/i.test(url) || cache.has(url) || pending.has(url)) continue;
      if (cache.size > 256) cache.clear();
      pending.add(url);
      if (!banks.has(theme)) banks.set(theme, Promise.all(CODES.map(async (code) => [code, await pixels(`https://images.chesscomfiles.com/chess-themes/pieces/${theme}/150/${code}.png`)])).then((x) => new Map(x)));
      Promise.all([pixels(url), banks.get(theme)]).then(([sample, templates]) => cache.set(url, classifyPixels(sample, templates))).catch(() => cache.set(url, null)).finally(() => {
        pending.delete(url);
        onReady();
      });
    }
  }

  // src/detection.ts
  var BOARD_SELECTOR = "wc-chess-board, chess-board, .board-layout-chessboard .board, #board-single, cg-board";
  function findBoard(root = document) {
    return [...root.querySelectorAll(BOARD_SELECTOR)].filter((b) => {
      const r = b.getBoundingClientRect();
      return r.width > 120 && r.height > 120 && Math.abs(r.width - r.height) < r.width * 0.08;
    }).sort((a, b) => b.getBoundingClientRect().width - a.getBoundingClientRect().width)[0] ?? null;
  }
  var CHESSGROUND_PIECE_NAMES = { pawn: "p", knight: "n", bishop: "b", rook: "r", queen: "q", king: "k" };
  function pieceCode(el2) {
    const cls = el2.getAttribute("class") ?? "";
    const token = cls.match(/(?:^|\s)([wb][prnbqk])(?:\s|$)/)?.[1];
    if (token) return token;
    // Lichess / chessground: <piece class="white pawn square-a2">.
    const cgColor = /(?:^|\s)white(?:\s|$)/.test(cls) ? "w" : /(?:^|\s)black(?:\s|$)/.test(cls) ? "b" : "";
    const cgTypeName = cls.match(/(?:^|\s)(pawn|knight|bishop|rook|queen|king)(?:\s|$)/)?.[1]?.toLowerCase();
    if (cgColor && cgTypeName && CHESSGROUND_PIECE_NAMES[cgTypeName]) return cgColor + CHESSGROUND_PIECE_NAMES[cgTypeName];
    const data = el2.getAttribute("data-piece");
    if (data && /^[wb][prnbqk]$/.test(data)) return data;
    const src = (el2.getAttribute("src") ?? "") + " " + (el2.getAttribute("style") ?? "") + " " + getComputedStyle(el2).backgroundImage;
    return src.match(/[/\s]([wb][prnbqk])\.(?:png|svg|webp)/i)?.[1]?.toLowerCase() ?? cachedVisualCode(el2);
  }
  function chessgroundSquareFromTransform(el2, board2, flipped2) {
    try {
      let x = null, y = null;
      const inline = el2.style?.transform || "";
      const translateMatch = inline.match(/translate\(\s*(-?[\d.]+)px\s*,\s*(-?[\d.]+)px/);
      if (translateMatch) {
        x = Number(translateMatch[1]);
        y = Number(translateMatch[2]);
      } else {
        const computed = getComputedStyle(el2).transform || "";
        const matrixMatch = computed.match(/matrix\(([^)]+)\)/);
        if (matrixMatch) {
          const parts = matrixMatch[1].split(",").map((v) => Number(v.trim()));
          if (parts.length === 6 && Number.isFinite(parts[4]) && Number.isFinite(parts[5])) {
            x = parts[4];
            y = parts[5];
          }
        }
      }
      if (!Number.isFinite(x) || !Number.isFinite(y)) return null;
      const rect = board2.getBoundingClientRect();
      const width = board2.clientWidth || rect.width;
      const height = board2.clientHeight || rect.height;
      if (!width || !height) return null;
      let xUnit = Math.max(0, Math.min(7, Math.round((x / width) * 8)));
      let yUnit = Math.max(0, Math.min(7, Math.round((y / height) * 8)));
      // Chessground's posToTranslate:
      // white orientation: x=file*W/8, y=(7-rankIndex)*H/8
      // black orientation: x=(7-file)*W/8, y=rankIndex*H/8
      const fileIndex = flipped2 ? 7 - xUnit : xUnit;
      const rankIndex = flipped2 ? yUnit : 7 - yUnit;
      if (fileIndex < 0 || fileIndex > 7 || rankIndex < 0 || rankIndex > 7) return null;
      return "abcdefgh"[fileIndex] + String(rankIndex + 1);
    } catch {
      return null;
    }
  }
  function readBoard(board2) {
    const pieces2 = /* @__PURE__ */ new Map();
    let bad = false;
    let dragging = false;
    const cgWrap = board2.closest ? board2.closest(".cg-wrap") : null;
    const chessgroundBlack = !!cgWrap && (cgWrap.classList.contains("orientation-black") || cgWrap.getAttribute("data-orientation") === "black");
    const boardFlipped = board2.classList.contains("flipped") || board2.getAttribute("data-flipped") === "true" || board2.getAttribute("orientation") === "black" || chessgroundBlack;
    for (const el2 of board2.querySelectorAll(".piece, piece, [data-piece], img")) {
      if (el2.classList.contains("ghost") || el2.classList.contains("dragging")) {
        bad = true;
        dragging = true;
        continue;
      }
      const code = pieceCode(el2);
      if (!code) {
        if (el2.matches('.piece, piece, [data-piece], [data-square], [class*="square-"]')) bad = true;
        continue;
      }
      const cls = el2.getAttribute("class") ?? "";
      const numericSquare = cls.match(/\bsquare-([1-8])([1-8])\b/);
      const literalSquare = cls.match(/\bsquare-([a-h])([1-8])\b/);
      let square = null;
      if (numericSquare) square = `${"abcdefgh"[Number(numericSquare[1]) - 1]}${numericSquare[2]}`;
      else if (literalSquare) square = literalSquare[1] + literalSquare[2];
      else square = el2.getAttribute("data-square");
      // Current Chessground builds <piece class="white pawn"> and positions it with
      // transform: translate(xpx,ypx); it does not add a square-* class to the piece.
      if (!square && el2.tagName === "PIECE") square = chessgroundSquareFromTransform(el2, board2, boardFlipped);
      if (!square || !/^[a-h][1-8]$/.test(square) || pieces2.has(square)) {
        bad = true;
        continue;
      }
      pieces2.set(square, code);
    }
    return { placement: bad || pieces2.size < 2 ? null : placement(pieces2), flipped: boardFlipped, dragging, pieceCount: pieces2.size };
  }
  function normalizeFenCandidate(fen) {
    if (typeof fen !== "string") return null;
    let s = fen.trim().replace(/_/g, " ");
    const parts = s.split(/\s+/);
    if (parts.length === 4) s = s + " 0 1";
    else if (parts.length === 5) s = s + " 1";
    return validFen(s);
  }
  // Lichess embeds the game/analysis tree in <script type="application/json">.
  // The script id is a per-request seed. Collect FEN-like strings once per URL, then
  // choose the FEN whose placement matches the currently rendered chessground board.
  var lichessFenCacheKey = "";
  var lichessFenCandidates = [];
  function collectLichessFenCandidates() {
    const cacheKey = location.pathname + location.search;
    if (cacheKey === lichessFenCacheKey) return lichessFenCandidates;
    const found = /* @__PURE__ */ new Set();
    const addString = (value) => {
      if (typeof value === "string" && value.length <= 220 && value.includes("/")) found.add(value.trim());
    };
    try {
      const scripts = document.querySelectorAll('script[type="application/json"]');
      for (const script of scripts) {
        let data = null;
        try { data = JSON.parse(script.textContent || ""); } catch { continue; }
        const stack = [data];
        const seen = /* @__PURE__ */ new Set();
        while (stack.length) {
          const value = stack.pop();
          if (!value || typeof value !== "object") { addString(value); continue; }
          if (seen.has(value)) continue;
          seen.add(value);
          if (Array.isArray(value)) {
            for (const item of value) stack.push(item);
          } else {
            for (const key of Object.keys(value)) {
              const item = value[key];
              if (typeof item === "string") addString(item);
              else if (item && typeof item === "object") stack.push(item);
            }
          }
        }
      }
      const queryFen = new URLSearchParams(location.search).get("fen");
      if (queryFen) addString(queryFen);
      const parts = location.pathname.split("/").filter(Boolean);
      const analysisAt = parts.indexOf("analysis");
      if (analysisAt >= 0) {
        const rest = parts.slice(analysisAt + 1);
        if (rest[0] && /^(standard|chess960|fromPosition|fromposition|kingOfTheHill|threeCheck|antichess|atomic|horde|racingKings|crazyhouse)$/i.test(rest[0])) rest.shift();
        const pathFen = decodeURIComponent(rest.join("/")).replace(/_/g, " ");
        if (pathFen.includes("/")) addString(pathFen);
      }
    } catch {
    }
    lichessFenCacheKey = cacheKey;
    lichessFenCandidates = [...found];
    return lichessFenCandidates;
  }
  function findLichessFen(placement2) {
    if (!placement2 || !hostIsLichess()) return null;
    try {
      for (const raw of collectLichessFenCandidates()) {
        if (raw.split(/\s+/)[0] !== placement2) continue;
        const fen = normalizeFenCandidate(raw);
        if (fen) return fen;
      }
    } catch {
    }
    return null;
  }
  function lichessVariantKey() {
    if (!hostIsLichess()) return "standard";
    try {
      const scoped = document.querySelector(".round__app[class*='variant-'], main.analyse[class*='variant-'], .analyse[class*='variant-'], [data-variant]");
      const cls = scoped?.getAttribute("class") || "";
      const fromClass = cls.match(/variant-([a-z0-9]+)/i)?.[1];
      if (fromClass) return fromClass.toLowerCase();
      const dataVariant = document.querySelector("[data-variant]")?.getAttribute("data-variant");
      if (dataVariant) return dataVariant.toLowerCase();
      const scripts = document.querySelectorAll('script[type="application/json"]');
      for (const script of scripts) {
        let data = null;
        try { data = JSON.parse(script.textContent || ""); } catch { continue; }
        let found = "";
        const seen = /* @__PURE__ */ new Set();
        const walk = (v, depth) => {
          if (found || !v || typeof v !== "object" || depth > 12 || seen.has(v)) return;
          seen.add(v);
          if (v.variant && typeof v.variant === "object" && typeof v.variant.key === "string") { found = v.variant.key.toLowerCase(); return; }
          if (typeof v.variant === "string" && /^[a-z0-9]+$/i.test(v.variant)) { found = v.variant.toLowerCase(); return; }
          for (const k of Object.keys(v)) walk(v[k], depth + 1);
        };
        walk(data, 0);
        if (found) return found;
      }
      const pathVariant = location.pathname.match(/\/analysis\/([a-z0-9]+)(?:\/|$)/i)?.[1]?.toLowerCase();
      if (pathVariant && pathVariant !== "pgn") return pathVariant;
    } catch {
    }
    return "";
  }
  function lichessVariantAllowed(key) {
    if (!hostIsLichess()) return true;
    const k = String(key || "").toLowerCase();
    if (!k || k === "standard" || k === "fromposition" || k === "normal") return true;
    return false;
  }

  // src/uci.ts
  var MultiPV = class {
    constructor(count) {
      this.count = count;
    }
    count;
    batches = /* @__PURE__ */ new Map();
    published = 0;
    push(line) {
      if (line.bound || line.rank < 1 || line.rank > this.count || line.depth < this.published) return null;
      const batch = this.batches.get(line.depth) ?? /* @__PURE__ */ new Map();
      batch.set(line.rank, line);
      this.batches.set(line.depth, batch);
      if (batch.size !== this.count || new Set([...batch.values()].map((l) => l.pv[0])).size !== this.count) return null;
      this.published = line.depth;
      for (const d of this.batches.keys()) if (d < line.depth) this.batches.delete(d);
      return [...batch.values()].sort((a, b) => a.rank - b.rank);
    }
  };
  function parseInfo(text) {
    if (!text.startsWith("info ") || !text.includes(" pv ")) return null;
    const depth2 = Number(text.match(/\bdepth (\d+)/)?.[1]);
    const score = text.match(/\bscore (cp|mate) (-?\d+)/);
    const pv = text.split(" pv ")[1].trim().split(/\s+/);
    if (!depth2 || !score || !pv.length) return null;
    const num = (name) => {
      const m = text.match(new RegExp("\\b" + name + " (\\d+)"));
      return m ? Number(m[1]) : void 0;
    };
    return { rank: Number(text.match(/\bmultipv (\d+)/)?.[1] ?? 1), depth: depth2, ...score[1] === "cp" ? { cp: Number(score[2]) } : { mate: Number(score[2]) }, pv, bound: /\b(?:lowerbound|upperbound)\b/.test(text), seldepth: num("seldepth"), nps: num("nps"), nodes: num("nodes"), time: num("time"), hashfull: num("hashfull") };
  }
  function scoreLabel(line, turn) {
    const sign = turn === "w" ? 1 : -1;
    if (line.mate !== void 0) return `Mate ${line.mate * sign > 0 ? "+" : ""}${line.mate * sign}`;
    const val = (line.cp ?? 0) * sign / 100;
    return `${val >= 0 ? "+" : ""}${val.toFixed(2)}`;
  }

  // src/modes.ts
  // Five archetypes: each one bundles engine strength, move-selection style, opening pool
  // and a full theme + sound preset that is applied when the mode is picked in the panel.
  var MODES = {
    rookie: {
      label: "Rookie", badge: "R", tagline: "Weak & forgiving", rating: "100\u2013400",
      skill: 0, maxDepth: 6, time: 1e3, depthBoost: 0,
      description: "Beginner strength \xB7 loose, forgiving moves",
      engine: "lite", weakChance: 30,
      theme: "frost", sound: { enabled: true, volume: 0.6 }
    },
    casual: {
      label: "Casual", badge: "~", tagline: "Relaxed learner", rating: "400\u2013650",
      skill: 3, maxDepth: 8, time: 1500, depthBoost: 0,
      description: "Gentle guidance \xB7 occasional weaker move \xB7 easy pace",
      engine: "lite", weakChance: 15, humanize: 10,
      sound: { enabled: true, volume: 1 }
    },
    club: {
      label: "Club", badge: "C", tagline: "Practical & human", rating: "650\u2013900",
      skill: 9, maxDepth: 12, time: 2500, depthBoost: 0,
      description: "Club strength \xB7 practical forcing moves \xB7 human touch",
      engine: "lite", practical: true, humanize: 22,
      theme: "coral", sound: { enabled: true, volume: 1 }
    },
    blitz: {
      label: "Blitz", badge: "B", tagline: "Fast replies", rating: "900\u20131150",
      skill: 10, maxDepth: 9, time: 700, depthBoost: 0,
      description: "Quick practical moves for bullet and blitz",
      engine: "lite", practical: true, humanize: 8,
      sound: { enabled: true, volume: 1 }
    },
    chaos: {
      label: "Chaos", badge: "X", tagline: "Wild & varied", rating: "1150\u20131400",
      skill: 13, maxDepth: 14, time: 3500, depthBoost: 0,
      description: "Maximum variety \xB7 unpredictable human-like choices",
      engine: "lite", humanize: 85, humanizeAuto: 85, weakChance: 10, focusMargin: 70,
      sound: { enabled: true, volume: 1 }
    },
    tactician: {
      label: "Tactician", badge: "T", tagline: "Sharp lines", rating: "1400\u20131650",
      skill: 15, maxDepth: 16, time: 4e3, depthBoost: 0,
      description: "Sharp tactical calculation \xB7 checks, captures and threats",
      engine: "lite", focusMargin: 55,
      sound: { enabled: true, volume: 1 }
    },
    berserker: {
      label: "Berserker", badge: "K", tagline: "Aggressive sacrifices", rating: "1650\u20131900",
      skill: 16, maxDepth: 17, time: 5e3, depthBoost: 1,
      description: "Aggressive forcing play \xB7 sound sacrifices and attacks",
      engine: "lite", sacrifice: true, practical: true, focusMargin: 45,
      sound: { enabled: true, volume: 1 }
    },
    gambiteer: {
      label: "Gambiteer", badge: "G", tagline: "Traps & sacrifices", rating: "1900\u20132100",
      skill: 20, maxDepth: 18, time: 5e3, depthBoost: 2,
      description: "Traps, sound sacrifices and gambit weapons",
      engine: "lite", trap: true, sacrifice: true, learned: true,
      theme: "ember", sound: { enabled: true, volume: 1 }
    },
    defender: {
      label: "Defender", badge: "D", tagline: "Solid & safe", rating: "2100\u20132300",
      skill: 18, maxDepth: 20, time: 6e3, depthBoost: 4,
      description: "Solid low-risk choices \xB7 keeps the position tight",
      engine: "lite", focusMargin: 12,
      sound: { enabled: true, volume: 1 }
    },
    stealth: {
      label: "Stealth", badge: "S", tagline: "Human-like & quiet", rating: "2300\u20132500",
      skill: 20, maxDepth: 22, time: 5e3, depthBoost: 6,
      description: "Human-like play \xB7 anti-detection \xB7 varied moves",
      engine: "lite", humanize: 70, humanizeAuto: 75, stealth: true,
      theme: "mono", sound: { enabled: false, volume: 0.7 }
    },
    endgame: {
      label: "Endgame", badge: "N", tagline: "Deep conversion", rating: "2500\u20132700",
      skill: 20, maxDepth: 24, time: 12e3, depthBoost: 8,
      description: "Precise deep calculation for endgame conversion",
      engine: "full", focusMargin: 18,
      sound: { enabled: true, volume: 1 }
    },
    expert: {
      label: "Expert", badge: "E", tagline: "Full strength", rating: "2700\u20132900",
      skill: 20, maxDepth: 26, time: 10e3, depthBoost: 8,
      description: "Full NNUE model \xB7 deep, precise best-move play",
      engine: "full", focusMargin: 25,
      theme: "midnight", sound: { enabled: true, volume: 1 }
    },
    master: {
      label: "Master", badge: "M", tagline: "Deep calculation", rating: "2900\u20133050",
      skill: 20, maxDepth: 34, time: 18e3, depthBoost: 18,
      description: "Master-level depth and long calculation for critical positions",
      engine: "full", focusMargin: 25,
      sound: { enabled: true, volume: 1 }
    },
    ultra: {
      label: "Ultra", badge: "U", tagline: "Maximum power", rating: "3050\u20133200",
      skill: 20, maxDepth: 40, time: 30e3, depthBoost: 24, forceMax: true,
      description: "Maximum engine power \xB7 full NNUE \xB7 depth 40 \xB7 30s \xB7 128MB hash",
      engine: "full", focusMargin: 20,
      sound: { enabled: true, volume: 1 }
    }
  };
  // Old mode ids from saved settings and profiles are migrated automatically.
  var MODE_ALIASES = {
    noob: "rookie", intermediate: "club", practical: "club",
    pro: "expert", hacker: "expert", magnus: "expert",
    trap: "gambiteer", witty: "gambiteer", stealth: "stealth"
  };
  // Baseline intentional-mistake percentage for each archetype. The user can tune the
  // active mode up/down; overrides are persisted separately and never change engine depth.
  var MODE_ERROR_DEFAULTS = {
    rookie: 28, casual: 18, club: 10, blitz: 12, chaos: 20,
    tactician: 7, berserker: 14, gambiteer: 11, defender: 5,
    stealth: 4, endgame: 3, expert: 0, master: 0, ultra: 0
  };
  var MODE_ERROR_MAX = 100;
  var modeErrorOverrides = {};
  function clampErrorRate(value) {
    const n = Number(value);
    return Number.isFinite(n) ? Math.max(0, Math.min(MODE_ERROR_MAX, Math.round(n))) : 0;
  }
  function defaultModeErrorRate(id) {
    return Object.prototype.hasOwnProperty.call(MODE_ERROR_DEFAULTS, id) ? MODE_ERROR_DEFAULTS[id] : 5;
  }
  function effectiveModeErrorRate(id) {
    const modeId = id || mode;
    if (Object.prototype.hasOwnProperty.call(modeErrorOverrides, modeId)) return clampErrorRate(modeErrorOverrides[modeId]);
    return defaultModeErrorRate(modeId);
  }
  var OPENINGS = {
    italian: { name: "Italian Game", eco: "C50", desc: "Classical development with Bc4 and quick castling.", lines: [
      ["e4", "e5", "Nf3", "Nc6", "Bc4", "Bc5", "c3", "Nf6", "d4", "exd4", "cxd4", "Bb4+"],
      ["e4", "e5", "Nf3", "Nc6", "Bc4", "Nf6", "d3", "Bc5", "c3", "d6", "O-O", "O-O"],
      ["e4", "e5", "Nf3", "Nc6", "Bc4", "Be7", "d4", "exd4", "c3", "Nf6"]
    ] },
    ruy_lopez: { name: "Ruy Lopez", eco: "C60", desc: "Pressure on the knight c6 with Bb5 and a strong centre.", lines: [
      ["e4", "e5", "Nf3", "Nc6", "Bb5", "a6", "Ba4", "Nf6", "O-O", "Be7", "Re1", "b5", "Bb3", "d6", "c3", "O-O"],
      ["e4", "e5", "Nf3", "Nc6", "Bb5", "Nf6", "O-O", "Nxe4", "d4", "Nd6", "Bxc6", "dxc6", "dxe5", "Nf5"],
      ["e4", "e5", "Nf3", "Nc6", "Bb5", "Bc5", "c3", "Nf6", "O-O", "O-O"]
    ] },
    scotch: { name: "Scotch Game", eco: "C45", desc: "Open the centre at once with d4 and active piece play.", lines: [
      ["e4", "e5", "Nf3", "Nc6", "d4", "exd4", "Nxd4", "Bc5", "Be3", "Qf6", "c3", "Nge7"],
      ["e4", "e5", "Nf3", "Nc6", "d4", "exd4", "Nxd4", "Nf6", "Nc3", "Bb4", "Nxc6", "bxc6", "Bd3", "d5"]
    ] },
    vienna: { name: "Vienna Game", eco: "C25", desc: "Flexible 2.Nc3 aiming for f4 and a kingside attack.", lines: [
      ["e4", "e5", "Nc3", "Nf6", "f4", "d5", "fxe5", "Nxe4", "Nf3", "Be7"],
      ["e4", "e5", "Nc3", "Nc6", "f4", "exf4", "Nf3", "g5", "h4", "g4"],
      ["e4", "e5", "Nc3", "Bc5", "Nf3", "d6", "Na4", "Bb6"]
    ] },
    kings_gambit: { name: "King's Gambit", eco: "C30", desc: "Romantic gambit: offer the f-pawn for rapid development.", lines: [
      ["e4", "e5", "f4", "exf4", "Nf3", "d5", "exd5", "Nf6", "Bb5+", "c6", "dxc6", "bxc6"],
      ["e4", "e5", "f4", "Bc5", "Nf3", "d6", "c3", "Nf6", "d4", "exd4"],
      ["e4", "e5", "f4", "exf4", "Nf3", "g5", "h4", "g4", "Ne5", "Nf6"]
    ] },
    london: { name: "London System", eco: "D02", desc: "Solid setup with Bf4, e3 and a smooth kingside plan.", lines: [
      ["d4", "d5", "Bf4", "Nf6", "e3", "c5", "c3", "Nc6", "Nd2", "e6"],
      ["d4", "Nf6", "Bf4", "g6", "Nf3", "Bg7", "e3", "O-O", "Be2", "d6"],
      ["d4", "d5", "Nf3", "Nf6", "Bf4", "e6", "e3", "Be7", "Bd3", "O-O"]
    ] },
    queens_gambit: { name: "Queen's Gambit", eco: "D06", desc: "Challenge d5 with c4 and fight for the centre.", lines: [
      ["d4", "d5", "c4", "e6", "Nc3", "Nf6", "Bg5", "Be7", "e3", "O-O"],
      ["d4", "d5", "c4", "c6", "Nf3", "Nf6", "Nc3", "dxc4", "a4", "Bf5"],
      ["d4", "d5", "c4", "dxc4", "Nf3", "Nf6", "e3", "e6", "Bxc4", "c5"]
    ] },
    catalan: { name: "Catalan Opening", eco: "E00", desc: "Queen's Gambit with a kingside fianchetto and long bishop.", lines: [
      ["d4", "Nf6", "c4", "e6", "g3", "d5", "Bg2", "Be7", "Nf3", "O-O", "O-O", "dxc4"],
      ["d4", "Nf6", "Nf3", "e6", "g3", "d5", "Bg2", "Be7", "O-O", "O-O", "c4", "dxc4"]
    ] },
    english: { name: "English Opening", eco: "A10", desc: "Flank opening with c4 and a flexible kingside fianchetto.", lines: [
      ["c4", "e5", "Nc3", "Nf6", "Nf3", "Nc6", "g3", "d5", "cxd5", "Nxd5"],
      ["c4", "Nf6", "Nc3", "e6", "Nf3", "d5", "d4", "Be7", "Bg5", "O-O"],
      ["c4", "c5", "Nf3", "Nf6", "Nc3", "e6", "g3", "d5"]
    ] },
    reti: { name: "Reti Opening", eco: "A04", desc: "Hypermodern Nf3 and c4, striking from the wings.", lines: [
      ["Nf3", "d5", "c4", "e6", "g3", "Nf6", "Bg2", "Be7", "O-O", "O-O"],
      ["Nf3", "Nf6", "c4", "g6", "Nc3", "Bg7", "e4", "d6", "d4", "O-O"]
    ] },
    sicilian: { name: "Sicilian Defence", eco: "B20", desc: "Asymmetrical reply to 1.e4 - counterattack on the queenside.", lines: [
      ["e4", "c5", "Nf3", "d6", "d4", "cxd4", "Nxd4", "Nf6", "Nc3", "a6", "Be3", "e6"],
      ["e4", "c5", "Nc3", "Nc6", "g3", "g6", "Bg2", "Bg7", "d3", "d6"],
      ["e4", "c5", "c3", "Nf6", "e5", "Nd5", "d4", "cxd4", "Nf3", "Nc6"],
      ["e4", "c5", "Nf3", "e6", "d4", "cxd4", "Nxd4", "Nc6", "Nc3", "Qc7"]
    ] },
    french: { name: "French Defence", eco: "C00", desc: "Solid e6/d5 chain and counterplay against e4.", lines: [
      ["e4", "e6", "d4", "d5", "Nc3", "Nf6", "e5", "Nfd7", "f4", "c5"],
      ["e4", "e6", "d4", "d5", "Nd2", "c5", "exd5", "Qxd5", "Ngf3", "cxd4"],
      ["e4", "e6", "d4", "d5", "e5", "c5", "c3", "Nc6", "Nf3", "Qb6"]
    ] },
    caro_kann: { name: "Caro-Kann Defence", eco: "B10", desc: "Sturdy c6/d5 structure with a healthy light-squared bishop.", lines: [
      ["e4", "c6", "d4", "d5", "Nc3", "dxe4", "Nxe4", "Bf5", "Ng3", "Bg6"],
      ["e4", "c6", "d4", "d5", "e5", "Bf5", "Nf3", "e6", "Be2", "c5"],
      ["e4", "c6", "Nf3", "d5", "Nc3", "dxe4", "Nxe4", "Nf6", "Nxf6+", "gxf6"]
    ] },
    scandinavian: { name: "Scandinavian Defence", eco: "B01", desc: "Immediate 1...d5 - simple development and an active queen.", lines: [
      ["e4", "d5", "exd5", "Qxd5", "Nc3", "Qa5", "d4", "Nf6", "Nf3", "c6"],
      ["e4", "d5", "exd5", "Nf6", "d4", "Nxd5", "Nf3", "Bf5", "Be2", "e6"]
    ] },
    petrov: { name: "Petrov Defence", eco: "C42", desc: "Symmetrical 1...e5 2...Nf6 - solid and drawish.", lines: [
      ["e4", "e5", "Nf3", "Nf6", "Nxe5", "d6", "Nf3", "Nxe4", "d4", "d5"],
      ["e4", "e5", "Nf3", "Nf6", "Nc3", "Nc6", "Bb5", "Bb4"]
    ] },
    philidor: { name: "Philidor Defence", eco: "C41", desc: "Compact 1...e5 2...d6 setup with a solid centre.", lines: [
      ["e4", "e5", "Nf3", "d6", "d4", "Nf6", "Nc3", "Nbd7", "Bc4", "Be7"],
      ["e4", "e5", "Nf3", "d6", "d4", "exd4", "Nxd4", "Nf6", "Nc3", "Be7"]
    ] },
    pirc: { name: "Pirc Defence", eco: "B07", desc: "Hypermodern 1...d6/2...Nf6/3...g6, let White overextend.", lines: [
      ["e4", "d6", "d4", "Nf6", "Nc3", "g6", "Nf3", "Bg7", "Be2", "O-O"],
      ["e4", "d6", "d4", "g6", "Nc3", "Bg7", "Nf3", "Nf6", "Be2", "O-O"]
    ] },
    modern: { name: "Modern Defence", eco: "B06", desc: "Immediate 1...g6 fianchetto with a flexible piece setup.", lines: [
      ["e4", "g6", "d4", "Bg7", "Nc3", "d6", "Nf3", "Nf6", "Be2", "O-O"],
      ["e4", "g6", "d4", "Bg7", "Nf3", "d6", "c4", "Nf6"]
    ] },
    alekhine: { name: "Alekhine Defence", eco: "B02", desc: "Provoke White's pawns with 1...Nf6 and attack from afar.", lines: [
      ["e4", "Nf6", "e5", "Nd5", "d4", "d6", "Nf3", "Bg4", "Be2", "e6"],
      ["e4", "Nf6", "e5", "Nd5", "c4", "Nb6", "d4", "d6", "f4", "dxe5"]
    ] },
    kings_indian: { name: "King's Indian Defence", eco: "E60", desc: "Fianchetto, ...d6 and a fierce kingside counterattack.", lines: [
      ["d4", "Nf6", "c4", "g6", "Nc3", "Bg7", "e4", "d6", "Nf3", "O-O", "Be2", "e5"],
      ["d4", "Nf6", "c4", "g6", "Nf3", "Bg7", "g3", "O-O", "Bg2", "d6", "O-O", "Nbd7"]
    ] },
    nimzo_indian: { name: "Nimzo-Indian Defence", eco: "E20", desc: "Pin the knight with ...Bb4 and fight for e4.", lines: [
      ["d4", "Nf6", "c4", "e6", "Nc3", "Bb4", "e3", "O-O", "Bd3", "d5", "Nf3", "c5"],
      ["d4", "Nf6", "c4", "e6", "Nf3", "b6", "g3", "Bb7", "Bg2", "Be7", "O-O", "O-O"]
    ] },
    slav: { name: "Slav Defence", eco: "D10", desc: "Solid ...d5/...c6 with the light-squared bishop outside the chain.", lines: [
      ["d4", "d5", "c4", "c6", "Nf3", "Nf6", "Nc3", "dxc4", "a4", "Bf5", "e3", "e6"],
      ["d4", "d5", "c4", "c6", "Nf3", "Nf6", "e3", "Bf5", "Bd3", "e6"]
    ] },
    bird: { name: "Bird Opening", eco: "A02", desc: "Offbeat 1.f4 with a kingside bind and attacking chances.", lines: [
      ["f4", "d5", "Nf3", "Nf6", "e3", "g6", "Be2", "Bg7", "O-O", "O-O"],
      ["f4", "d5", "Nf3", "g6", "e3", "Bg7", "d4", "Nf6"]
    ] },
    trompowsky: { name: "Trompowsky Attack", eco: "A45", desc: "2.Bg5 - an early bishop sortie against 1...Nf6.", lines: [
      ["d4", "Nf6", "Bg5", "e6", "e4", "h6", "Bxf6", "Qxf6", "Nc3", "d6"],
      ["d4", "Nf6", "Bg5", "Ne4", "Bf4", "c5", "f3", "Qa5+"]
    ] },
    alien_gambit: { name: "Alien Gambit (\uD83D\uDC7D)", eco: "B12", desc: "The signature 1.e4 c6 2.d4 d5 3.Nc3 dxe4 4.Nxe4 Nf6 5.Ng5! and 6.Nxf7!! sac on f7 - also works vs the French (Bonjour variation).", lines: [
      ["e4", "c6", "d4", "d5", "Nc3", "dxe4", "Nxe4", "Nf6", "Ng5", "h6", "Nxf7", "Kxf7", "Nf3"],
      ["e4", "c6", "d4", "d5", "Nc3", "dxe4", "Nxe4", "Nf6", "Ng5", "e6", "Nxf7", "Kxf7", "Qf3+"],
      ["e4", "c6", "d4", "d5", "Nc3", "dxe4", "Nxe4", "Nf6", "Ng5", "Bf5", "Nxf7", "Kxf7", "Qf3+"],
      ["e4", "c6", "d4", "d5", "Nd2", "dxe4", "Nxe4", "Nf6", "Ng5", "h6", "Nxf7", "Kxf7", "Nf3"],
      ["e4", "c6", "d4", "d5", "Nc3", "dxe4", "Nxe4", "Nd7", "Bc4", "Ngf6", "Ng5", "h6", "Nxf7"],
      ["e4", "e6", "d4", "d5", "Nc3", "dxe4", "Nxe4", "Nf6", "Ng5", "h6", "Nxf7", "Kxf7", "Qf3+"],
      ["e4", "e6", "d4", "d5", "Nc3", "dxe4", "Nxe4", "Nf6", "Ng5", "e5", "Nxf7", "Kxf7", "Qf3+"]
    ] },
    evans_gambit: { name: "Evans Gambit", eco: "C51", desc: "Sacrifice a b-pawn with 4.b4 to build a huge centre and rapid development.", lines: [
      ["e4", "e5", "Nf3", "Nc6", "Bc4", "Bc5", "b4", "Bxb4", "c3", "Ba5", "d4", "exd4", "O-O"],
      ["e4", "e5", "Nf3", "Nc6", "Bc4", "Bc5", "b4", "Bxb4", "c3", "Bc5", "d4", "exd4", "cxd4"]
    ] },
    falkbeer_countergambit: { name: "Falkbeer Countergambit", eco: "C31", desc: "Black answers the King's Gambit with 2...d5, striking back in the centre.", lines: [
      ["e4", "e5", "f4", "d5", "exd5", "e4", "d3", "Nf6", "dxe4", "Nxe4"],
      ["e4", "e5", "f4", "d5", "exd5", "e4", "Nc3", "Nf6", "d3", "Bb4"]
    ] },
    muzio_gambit: { name: "Muzio Gambit", eco: "C33", desc: "All-out King's Gambit attack: throw the knight away with 6.O-O and hunt the king.", lines: [
      ["e4", "e5", "f4", "exf4", "Nf3", "g5", "Bc4", "g4", "O-O", "gxf3", "Qxf3", "Qf6"]
    ] },
    bishop_gambit: { name: "Bishop's Gambit", eco: "C33", desc: "King's Gambit with 4.Bc4 and the sharp 4...Qh4+ 5.Kf1.", lines: [
      ["e4", "e5", "f4", "exf4", "Bc4", "Qh4+", "Kf1", "d5", "Bxd5", "Nf6"]
    ] },
    vienna_gambit: { name: "Vienna Gambit", eco: "C25", desc: "2.Nc3 followed by 3.f4 - a safe cousin of the King's Gambit.", lines: [
      ["e4", "e5", "Nc3", "Nf6", "f4", "d5", "fxe5", "Nxe4", "Nf3", "Be7"],
      ["e4", "e5", "Nc3", "Nc6", "f4", "exf4", "Nf3", "g5", "h4", "g4"]
    ] },
    smith_morra_gambit: { name: "Smith-Morra Gambit", eco: "B21", desc: "Against the Sicilian: 2.d4 cxd4 3.c3, opening lines for rapid development.", lines: [
      ["e4", "c5", "d4", "cxd4", "c3", "dxc3", "Nxc3", "Nc6", "Nf3", "d6", "Bc4", "Nf6"],
      ["e4", "c5", "d4", "cxd4", "c3", "dxc3", "Nxc3", "e6", "Nf3", "Nc6", "Bc4", "Qc7"]
    ] },
    albin_countergambit: { name: "Albin Countergambit", eco: "D08", desc: "Black meets the Queen's Gambit with 2...e5! and a d4 wedge.", lines: [
      ["d4", "d5", "c4", "e5", "dxe5", "d4", "Nf3", "Nc6", "g3", "Nge7"],
      ["d4", "d5", "c4", "e5", "dxe5", "d4", "e3", "Bb4+", "Bd2", "dxe3"]
    ] },
    budapest_gambit: { name: "Budapest Gambit", eco: "A52", desc: "1.d4 Nf6 2.c4 e5! - offer a pawn to drag the queen's pawn away.", lines: [
      ["d4", "Nf6", "c4", "e5", "dxe5", "Ng4", "Nf3", "Nc6", "e3", "Bb4+"],
      ["d4", "Nf6", "c4", "e5", "dxe5", "Ng4", "Bf4", "Nc6", "Nf3", "Bb4+"]
    ] },
    blackmar_diemer_gambit: { name: "Blackmar-Diemer Gambit", eco: "D21", desc: "1.d4 d5 2.e4! dxe4 3.Nc3 Nf6 4.f3 - true gambit for an open attack.", lines: [
      ["d4", "d5", "e4", "dxe4", "Nc3", "Nf6", "f3", "exf3", "Nxf3", "Bf5"],
      ["d4", "d5", "e4", "dxe4", "Nc3", "Nf6", "f3", "e3", "Bxe3", "Nbd7"]
    ] },
    stafford_gambit: { name: "Stafford Gambit", eco: "C44", desc: "1.e4 e5 2.Nf3 Nc6 3.Bc4 Nf6 4.Ng5 d5! - a sharp club-level trap weapon.", lines: [
      ["e4", "e5", "Nf3", "Nc6", "Bc4", "Nf6", "Ng5", "d5", "exd5", "Na5", "d3", "h6"],
      ["e4", "e5", "Nf3", "Nc6", "Bc4", "Nf6", "Ng5", "d5", "exd5", "Na5", "Be2", "h6"]
    ] },
    halloween_gambit: { name: "Halloween Gambit", eco: "C44", desc: "1.e4 e5 2.Nf3 Nc6 3.Nc3 Nf6 4.Nxe5?! - a wild piece sacrifice for the initiative.", lines: [
      ["e4", "e5", "Nf3", "Nc6", "Nc3", "Nf6", "Nxe5", "Nxe5", "d4", "Nc6", "d5", "Ne5"]
    ] },
    froms_gambit: { name: "From's Gambit", eco: "A02", desc: "Against 1.f4 Black answers 1...e5! offering a pawn for rapid development.", lines: [
      ["f4", "e5", "fxe5", "d6", "exd6", "Bxd6", "Nf3", "Nf6"]
    ] },
    englund_gambit: { name: "Englund Gambit", eco: "A40", desc: "1.d4 e5!? - an ambitious pawn sac against the Queen's Pawn Game.", lines: [
      ["d4", "e5", "dxe5", "Nc6", "Nf3", "Qe7", "Bf4", "Qb4+"]
    ] },
    latvian_gambit: { name: "Latvian Gambit", eco: "C40", desc: "1.e4 e5 2.Nf3 f5!? - a sharp, risky counterattack against the king.", lines: [
      ["e4", "e5", "Nf3", "f5", "Nxe5", "Qf6", "d4", "d6", "Nc4", "fxe4"]
    ] },
    benko_gambit: { name: "Benko (Volga) Gambit", eco: "A57", desc: "1.d4 Nf6 2.c4 c5 3.d5 b5! - trade a wing pawn for queenside counterplay.", lines: [
      ["d4", "Nf6", "c4", "c5", "d5", "b5", "cxb5", "a6", "bxa6", "Bxa6", "Nc3", "g6"],
      ["d4", "Nf6", "c4", "c5", "d5", "b5", "cxb5", "a6", "e3", "g6"]
    ] },
    schliemann_defense: { name: "Schliemann Defense", eco: "C63", desc: "Ruy Lopez with 3...f5! - the sharpest way to meet the Spanish.", lines: [
      ["e4", "e5", "Nf3", "Nc6", "Bb5", "f5", "Nc3", "fxe4", "Nxe4", "d5"]
    ] },
    grunfeld: { name: "Gr\u00FCnfeld Defence", eco: "D80", desc: "Let White build a centre with 2...g6 3...d5, then undermine it with ...Nxd5 and ...c5.", lines: [
      ["d4", "Nf6", "c4", "g6", "Nc3", "d5", "cxd5", "Nxd5", "e4", "Nxc3", "bxc3", "Bg7"],
      ["d4", "Nf6", "c4", "g6", "Nc3", "Bg7", "e4", "d6", "Nf3", "O-O"]
    ] },
    benoni: { name: "Benoni Defence", eco: "A60", desc: "Asymmetrical ...c5 against 1.d4, accepting space for active counterplay.", lines: [
      ["d4", "Nf6", "c4", "c5", "d5", "e6", "Nc3", "exd5", "cxd5", "d6"],
      ["d4", "Nf6", "c4", "c5", "d5", "g6", "Nc3", "Bg7", "e4", "d6"]
    ] },
    dutch: { name: "Dutch Defence", eco: "A80", desc: "1...f5 - fight for e4 and launch a kingside attack.", lines: [
      ["d4", "f5", "c4", "Nf6", "Nc3", "e6", "Nf3", "Be7", "g3", "O-O"]
    ] },
    queens_indian: { name: "Queen's Indian Defence", eco: "E12", desc: "Solid ...b6 and ...Bb7, pressuring e4 from the flank.", lines: [
      ["d4", "Nf6", "c4", "e6", "Nf3", "b6", "g3", "Bb7", "Bg2", "Be7", "O-O", "O-O"]
    ] },
    bogo_indian: { name: "Bogo-Indian Defence", eco: "E11", desc: "1.d4 Nf6 2.c4 e6 3.Nf3 Bb4+ - check before committing the bishop.", lines: [
      ["d4", "Nf6", "c4", "e6", "Nf3", "Bb4+", "Bd2", "Qe7", "g3", "Nc6"]
    ] },
    kings_indian_attack: { name: "King's Indian Attack", eco: "A07", desc: "1.g3/Nf3/Bg2 with e4 and Nf3 - a universal kingside setup for White.", lines: [
      ["g3", "d5", "Nf3", "Nf6", "Bg2", "e6", "O-O", "Be7", "d4", "O-O"],
      ["g3", "e5", "Bg2", "d5", "Nf3", "Nc6", "d3", "Nf6", "O-O", "Be7"]
    ] },
    four_knights: { name: "Four Knights Game", eco: "C47", desc: "Symmetrical 1.e4 e5 2.Nf3 Nc6 3.Nc3 Nf6 - classical, solid development.", lines: [
      ["e4", "e5", "Nf3", "Nc6", "Nc3", "Nf6", "Bb5", "Bb4", "O-O", "O-O"],
      ["e4", "e5", "Nf3", "Nc6", "Nc3", "Nf6", "d4", "exd4", "Nxd4", "Bb4"]
    ] },
    jobava_london: { name: "Jobava London System", eco: "D00", desc: "1.d4 d5 2.Nc3 Nf6 3.Bf4 - aggressive London with the knight developed first.", lines: [
      ["d4", "d5", "Nc3", "Nf6", "Bf4", "e6", "e3", "Bd6", "Bg3", "O-O"]
    ] },
    colle: { name: "Colle System", eco: "D05", desc: "Solid d4/e3/Bd3 pyramid with a planned e4 break.", lines: [
      ["d4", "d5", "Nf3", "Nf6", "e3", "e6", "Bd3", "c5", "c3", "Nc6"]
    ] },
    torre_attack: { name: "Torre Attack", eco: "A40", desc: "1.d4 Nf6 2.Nf3 e6 3.Bg5 - pin the knight and build around d4.", lines: [
      ["d4", "Nf6", "Nf3", "e6", "Bg5", "Be7", "Nbd2", "d5", "e3", "O-O"]
    ] },
    panov_botvinnik: { name: "Panov-Botvinnik Attack", eco: "B13", desc: "Meet the Caro-Kann with an early c4 and an isolated queen's pawn.", lines: [
      ["e4", "c6", "d4", "d5", "exd5", "cxd5", "c4", "Nf6", "Nc3", "e6"]
    ] },
    sicilian_najdorf: { name: "Sicilian Najdorf", eco: "B90", desc: "5...a6 - the most popular Sicilian, reserving ...b5 and ...e5.", lines: [
      ["e4", "c5", "Nf3", "d6", "d4", "cxd4", "Nxd4", "Nf6", "Nc3", "a6", "Be3", "e5", "Nb3", "Be6"]
    ] },
    sicilian_dragon: { name: "Sicilian Dragon", eco: "B70", desc: "Fianchetto the dark bishop on g7 and counterattack on the queenside.", lines: [
      ["e4", "c5", "Nf3", "d6", "d4", "cxd4", "Nxd4", "Nf6", "Nc3", "g6", "Be3", "Bg7", "f3", "O-O"]
    ] },
    sicilian_sveshnikov: { name: "Sicilian Sveshnikov", eco: "B33", desc: "4...Nc6 5...e5 - a sharp, modern fight over the d5 square.", lines: [
      ["e4", "c5", "Nf3", "Nc6", "d4", "cxd4", "Nxd4", "Nf6", "Nc3", "e5", "Ndb5", "d6", "Bg5", "Be6"]
    ] },
    sicilian_rossolimo: { name: "Sicilian Rossolimo", eco: "B30", desc: "3.Bb5 - early pressure on c6 without d4.", lines: [
      ["e4", "c5", "Nf3", "Nc6", "Bb5", "g6", "O-O", "Bg7", "Re1", "Nf6", "c3", "O-O"]
    ] },
    french_winawer: { name: "French Winawer", eco: "C15", desc: "3...Bb4! - pin the knight and fight for e4 with ...c5 and ...Ne7.", lines: [
      ["e4", "e6", "d4", "d5", "Nc3", "Bb4", "e5", "c5", "a3", "Bxc3+", "bxc3", "Ne7"]
    ] }
  };
  var OPENING_SUGGESTIONS = {
    rookie: ["italian", "london", "scandinavian", "vienna"],
    club: ["italian", "ruy_lopez", "queens_gambit", "french", "caro_kann"],
    expert: ["ruy_lopez", "scotch", "catalan", "italian", "london", "sicilian", "nimzo_indian", "queens_gambit", "caro_kann"],
    gambiteer: ["alien_gambit", "kings_gambit", "muzio_gambit", "evans_gambit", "vienna", "alekhine", "stafford_gambit", "halloween_gambit", "latvian_gambit", "benko_gambit", "sicilian"],
    stealth: ["italian", "london", "caro_kann", "french", "petrov"],
    casual: ["italian", "london", "scandinavian", "vienna"],
    blitz: ["italian", "london", "scotch", "four_knights"],
    chaos: ["scotch", "alekhine", "pirc", "modern", "kings_gambit"],
    tactician: ["scotch", "italian", "ruy_lopez", "smith_morra_gambit", "kings_gambit"],
    berserker: ["kings_gambit", "evans_gambit", "smith_morra_gambit", "alekhine", "sicilian"],
    defender: ["caro_kann", "french", "petrov", "slav", "queens_gambit"],
    endgame: ["queens_gambit", "caro_kann", "petrov", "ruy_lopez", "catalan"],
    master: ["ruy_lopez", "scotch", "catalan", "italian", "london", "sicilian", "nimzo_indian", "queens_gambit", "caro_kann"],
    ultra: ["ruy_lopez", "scotch", "catalan", "italian", "london", "sicilian", "nimzo_indian", "queens_gambit", "caro_kann"]
  };
  var OPENING_SIDE = {
    italian: "w", ruy_lopez: "w", scotch: "w", vienna: "w", kings_gambit: "w",
    london: "w", queens_gambit: "w", catalan: "w", english: "w", reti: "w",
    bird: "w", trompowsky: "w", alien_gambit: "w", evans_gambit: "w",
    muzio_gambit: "w", bishop_gambit: "w", vienna_gambit: "w", smith_morra_gambit: "w",
    blackmar_diemer_gambit: "w", stafford_gambit: "w", halloween_gambit: "w",
    froms_gambit: "w", englund_gambit: "w", kings_indian_attack: "w",
    four_knights: "w", jobava_london: "w", colle: "w", torre_attack: "w",
    panov_botvinnik: "w", sicilian_rossolimo: "w", french_winawer: "w",
    sicilian: "b", french: "b", caro_kann: "b", scandinavian: "b", petrov: "b",
    philidor: "b", pirc: "b", modern: "b", alekhine: "b", kings_indian: "b",
    nimzo_indian: "b", slav: "b", falkbeer_countergambit: "b", albin_countergambit: "b",
    budapest_gambit: "b", latvian_gambit: "b", benko_gambit: "b",
    schliemann_defense: "b", grunfeld: "b", benoni: "b", dutch: "b",
    queens_indian: "b", bogo_indian: "b", sicilian_najdorf: "b",
    sicilian_dragon: "b", sicilian_sveshnikov: "b"
  };
  function openingSide(id) {
    return OPENING_SIDE[id] || "w";
  }
  function openingId(value2) {
    return value2 === "auto" || (typeof value2 === "string" && Object.hasOwn(OPENINGS, value2)) ? value2 : "auto";
  }
  // The opening preference selected by the user for the side at the bottom ("auto" or a manual id).
  function effectiveOpening() {
    return openingId(flipped ? blackOpening : whiteOpening);
  }
  var START_FEN_KEY = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -";
  function isStartPosition(fen) {
    return fenKey(fen) === START_FEN_KEY;
  }
  // Suggested openings for the current mode that belong to the given colour.
  function openingListForMode(side) {
    const list = Array.isArray(OPENING_SUGGESTIONS[mode]) ? OPENING_SUGGESTIONS[mode] : [];
    const out = [];
    for (const id of list) {
      if (!Object.hasOwn(OPENINGS, id) || openingSide(id) !== side || out.includes(id)) continue;
      out.push(id);
    }
    return out;
  }
  function openingBookMoveFor(chosen, fen, side) {
    if (!chosen || chosen === "auto" || !Object.hasOwn(OPENINGS, chosen)) return null;
    if (openingSide(chosen) !== side) return null;
    if (chosen === "alien_gambit") {
      const ab = alienBookMove(fen);
      if (ab) return { move: ab.move, san: ab.san, note: ab.note };
    }
    const op = OPENINGS[chosen];
    const target = fen.split(" ").slice(0, 4).join(" ");
    for (const line of op.lines) {
      try {
        const c = new Chess();
        for (let i = 0; i < line.length; i++) {
          if (c.fen().split(" ").slice(0, 4).join(" ") === target) {
            const m = c.move(line[i]);
            if (!m) break;
            const san = m.san;
            return {
              move: m.from + m.to + (m.promotion ?? ""),
              san,
              note: "Opening book \xB7 " + op.name + " (" + op.eco + ") \xB7 " + san
            };
          }
          c.move(line[i]);
        }
      } catch {
      }
    }
    return null;
  }
  // While a colour is on Auto, one suggested opening is picked at random for the whole game
  // (reset on a new game, mode change, or switching the colour back to Auto). The pick prefers
  // openings whose book still matches the position on the board, so a Black defence always fits
  // White's first move. Once picked, the opening behaves exactly like a manually chosen one.
  function autoOpeningFor(side, fen) {
    if (autoPick.mode !== mode) autoPick = { mode, w: "", b: "" };
    if (autoPick[side]) {
      // If the picked opening no longer matches the position (it left the book),
      // switch to another suggested opening for this side if one still fits.
      if (fen && !(side === "b" && isStartPosition(fen)) && !openingBookMoveFor(autoPick[side], fen, side)) {
        const cands = openingListForMode(side);
        const fit = cands.filter((id) => !!openingBookMoveFor(id, fen, side));
        if (fit.length) autoPick[side] = fit[Math.floor(Math.random() * fit.length)];
      }
      return autoPick[side];
    }
    const candidates = openingListForMode(side);
    if (!candidates.length) return "auto";
    // Wait for a real position; Black's defence is chosen after White's first move so it can match it.
    if (!fen || (side === "b" && isStartPosition(fen))) return "auto";
    let pool = candidates;
    const fit = candidates.filter((id) => !!openingBookMoveFor(id, fen, side));
    if (fit.length) pool = fit;
    autoPick[side] = pool[Math.floor(Math.random() * pool.length)];
    return autoPick[side];
  }
  // The opening actually used for move selection: the manual choice, or the auto pick.
  function resolvedOpening(fen = current) {
    const raw = effectiveOpening();
    if (raw !== "auto") return raw;
    return autoOpeningFor(flipped ? "b" : "w", fen);
  }
  // Returns the book move for the active opening if the current position is on one of its lines.
  function openingBookMove(fen) {
    return openingBookMoveFor(resolvedOpening(fen), fen, flipped ? "b" : "w");
  }
  function sanitizeProfiles(list) {
    if (!Array.isArray(list)) return [];
    const out = [], seen = /* @__PURE__ */ new Set();
    for (const item of list) {
      if (!item || typeof item !== "object" || typeof item.name !== "string") continue;
      const name = item.name.trim().slice(0, 28);
      if (!name || seen.has(name)) continue;
      seen.add(name);
      out.push({ ...item, name, mode: modeId(item.mode), studyFocus: focusId(item.studyFocus), arrowStyle: arrowStyleId(item.arrowStyle), arrowCount: arrowCountId(item.arrowCount), arrowAlternatives: item.arrowAlternatives !== false });
      if (out.length >= 30) break;
    }
    return out;
  }
  function modeId(value2) {
    if (typeof value2 !== "string") return "expert";
    const mapped = MODE_ALIASES[value2] || value2;
    return Object.hasOwn(MODES, mapped) ? mapped : "expert";
  }
  function focusId(value2) {
    if (typeof value2 !== "string") return "balanced";
    const mapped = FOCUS_ALIASES[value2] || value2;
    return Object.hasOwn(STUDY_FOCI, mapped) ? mapped : "balanced";
  }
  var THEMES = ["coral", "deep-ocean", "midnight", "emerald", "violet", "ember", "mono", "aurora", "ruby", "onyx", "synthwave", "olive", "cobalt", "dusk", "frost", "paper", "sage", "sakura", "lavender", "sand"];
  var THEME_META = [
    { id: "coral", name: "Coral", bg: "#10161c", accent: "#ff7a59", dest: "#fbbf24" },
    { id: "deep-ocean", name: "Deep Ocean", bg: "#0b1620", accent: "#2dd4bf", dest: "#fb7185" },
    { id: "midnight", name: "Midnight", bg: "#0a1225", accent: "#38bdf8", dest: "#fb7185" },
    { id: "emerald", name: "Emerald", bg: "#0b1712", accent: "#34d399", dest: "#fb7185" },
    { id: "violet", name: "Violet", bg: "#130e1e", accent: "#a78bfa", dest: "#fb7185" },
    { id: "ember", name: "Ember", bg: "#17120d", accent: "#fbbf24", dest: "#fb7185" },
    { id: "mono", name: "Mono", bg: "#121416", accent: "#e2e8f0", dest: "#fb7185" },
    { id: "aurora", name: "Aurora", bg: "#0b1024", accent: "#5eead4", dest: "#fb7185" },
    { id: "ruby", name: "Ruby", bg: "#1a0b10", accent: "#f43f5e", dest: "#fbbf24" },
    { id: "onyx", name: "Onyx", bg: "#0c0c0e", accent: "#e2b93b", dest: "#fb7185" },
    { id: "synthwave", name: "Synthwave", bg: "#120820", accent: "#ff4fa3", dest: "#22d3ee" },
    { id: "olive", name: "Olive", bg: "#12150c", accent: "#b5c76a", dest: "#fb7185" },
    { id: "cobalt", name: "Cobalt", bg: "#0b1230", accent: "#6d8bff", dest: "#fbbf24" },
    { id: "dusk", name: "Dusk", bg: "#1a1022", accent: "#ff8c42", dest: "#38bdf8" },
    { id: "frost", name: "Frost", bg: "#f3f6fa", accent: "#0284c7", dest: "#e11d48" },
    { id: "paper", name: "Paper", bg: "#f6f2ea", accent: "#0f766e", dest: "#e11d48" },
    { id: "sage", name: "Sage", bg: "#f1f6f0", accent: "#2e7d4f", dest: "#b91c1c" },
    { id: "sakura", name: "Sakura", bg: "#fdf2f6", accent: "#c2255c", dest: "#1d4ed8" },
    { id: "lavender", name: "Lavender", bg: "#f5f2fc", accent: "#6d28d9", dest: "#be123c" },
    { id: "sand", name: "Sand", bg: "#f8f1e3", accent: "#9a5b13", dest: "#b91c1c" }
  ];
  function themeTone(meta) {
    const hex = String(meta && meta.bg || "").replace("#", "");
    if (hex.length !== 6) return "dark";
    const r = parseInt(hex.slice(0, 2), 16), g = parseInt(hex.slice(2, 4), 16), b = parseInt(hex.slice(4, 6), 16);
    return 0.299 * r + 0.587 * g + 0.114 * b > 140 ? "light" : "dark";
  }
  var THEME_LEGACY = { default: "coral", sunset: "ember", nord: "deep-ocean", light: "frost" };
  function themeId(value2) {
    if (THEMES.includes(value2)) return value2;
    return THEME_LEGACY[value2] || "coral";
  }
  function themeLabel(id) {
    const meta = THEME_META.find((t) => t.id === id);
    return meta ? meta.name : "Coral";
  }
  function engineVariant(mode2) {
    return MODES[mode2]?.engine === "full" ? "full" : "lite";
  }
  function searchSettings(mode2, depth2) {
    const p = MODES[mode2] || MODES.expert;
    const hash = engineVariant(mode2) === "full" ? 128 : 64;
    if (p.forceMax) return { ...p, depth: p.maxDepth, hash };
    const target = Math.max(1, Math.min(p.maxDepth, (Math.floor(depth2) || 16) + (p.depthBoost || 0)));
    return { ...p, depth: target, hash };
  }

  // src/alien-book.ts — expanded with all major deviations
  function key(c) {
    return c.fen().split(" ").slice(0, 4).join(" ");
  }
  var book = /* @__PURE__ */ new Map();
  function addLine(moves, notes) {
    try {
      var c = new Chess();
      for (var i = 0; i < moves.length; i++) {
        var before = key(c), isWhite = c.turn() === "w";
        var mv = c.move(moves[i]);
        if (!mv) break;
        if (isWhite && !book.has(before)) {
          book.set(before, {
            move: mv.from + mv.to + (mv.promotion || ""),
            san: mv.san,
            note: "\uD83D\uDC7D Alien Gambit \xB7 " + (notes[mv.san] || "Alien Gambit repertoire \xB7 " + mv.san)
          });
        }
      }
    } catch(e) {}
  }
  var N = {
    "e4":  "1.e4 — steering for Caro-Kann or French",
    "d4":  "d4 — building the center",
    "Nc3": "Nc3 — developing, preparing Nxe4",
    "Nd2": "Nd2 — alternative development",
    "Nxe4":"Nxe4 — recapture, now Nf6 Ng5!",
    "Ng5": "Ng5!! — the Alien move, threatening f7",
    "Nxf7":"Nxf7!! — the ALIEN GAMBIT! knight sacrifice on f7!",
    "Nf3": "Nf3 — attack the exposed king",
    "Bc4": "Bc4 — bishop eyes f7 and e6",
    "Qe2": "Qe2 — pressure on e6, connecting rooks",
    "Qf3": "Qf3 — attack f7 from afar",
    "Qh5+":"Qh5+ — check, winning material",
    "d5":  "d5 — central counter",
    "Ng5": "Ng5 — going for f7 anyway"
  };
  // MAIN LINE: 1.e4 c6 2.d4 d5 3.Nc3 dxe4 4.Nxe4 Nf6 5.Ng5 h6 6.Nxf7 Kxf7 7.Nf3
  addLine(["e4","c6","d4","d5","Nc3","dxe4","Nxe4","Nf6","Ng5","h6","Nxf7","Kxf7","Nf3"], N);
  // Nc3 development variation
  addLine(["e4","c6","d4","d5","Nd2","dxe4","Nxe4","Nf6","Ng5","h6","Nxf7","Kxf7","Nf3"], N);
  // DEVIATION: Black plays e6 instead of h6 (most common refutation attempt)
  // 5...e6 → 6.Nxf7! anyway
  addLine(["e4","c6","d4","d5","Nc3","dxe4","Nxe4","Nf6","Ng5","e6","Nxf7","Kxf7","Qf3+"], {
    "Nxf7":"Nxf7!! — still the Alien Gambit! e6 doesn't stop it",
    "Qf3+":"Qf3+ — check, attack the king",
    "e4":"1.e4","d4":"d4","Nc3":"Nc3","Nxe4":"Nxe4","Ng5":"Ng5!! — threatening f7"
  });
  // DEVIATION: Black skips h6, plays Bf5 instead
  addLine(["e4","c6","d4","d5","Nc3","dxe4","Nxe4","Nf6","Ng5","Bf5","Nxf7","Kxf7","Qf3+"], {
    "Nxf7":"Nxf7!! — Alien Gambit regardless of Bf5",
    "Qf3+":"Qf3+ — hunting the king",
    "e4":"1.e4","d4":"d4","Nc3":"Nc3","Nxe4":"Nxe4","Ng5":"Ng5!! — threatening f7"
  });
  // DEVIATION: Black plays Nd7 instead of Nf6 (avoids the whole line)
  // → Bc4 threatening f7 anyway
  addLine(["e4","c6","d4","d5","Nc3","dxe4","Nxe4","Nd7","Bc4","Ngf6","Ng5","h6","Nxf7","Kxf7","Qf3+"], {
    "Bc4":"Bc4 — bishop to f7 threat, Alien spirit continues",
    "Ng5":"Ng5 — back to the gambit plan",
    "Nxf7":"Nxf7!! — Alien Gambit!",
    "Qf3+":"Qf3+ — press the king",
    "e4":"1.e4","d4":"d4","Nc3":"Nc3","Nxe4":"Nxe4"
  });
  // DEVIATION: Black doesn't play dxe4, plays e6 on move 3 (entering French-like)
  addLine(["e4","c6","d4","d5","Nc3","e6","Nf3","Nf6","Bd3","Be7","O-O","O-O"], {
    "Nf3":"Nf3 — solid development when Black avoids the gambit",
    "Bd3":"Bd3 — standard setup",
    "O-O":"Castling — good position",
    "e4":"1.e4","d4":"d4","Nc3":"Nc3"
  });
  // BONJOUR VARIATION: Alien Gambit vs French Defense
  // 1.e4 e6 2.d4 d5 3.Nc3 dxe4 4.Nxe4 Nf6 5.Ng5 h6 6.Nxf7!
  addLine(["e4","e6","d4","d5","Nc3","dxe4","Nxe4","Nf6","Ng5","h6","Nxf7","Kxf7","Qf3+"], {
    "Nxf7":"Nxf7!! — ALIEN GAMBIT BONJOUR! French Defense variation",
    "Qf3+":"Qf3+ — hunting the king",
    "e4":"1.e4","d4":"d4","Nc3":"Nc3","Nxe4":"Nxe4","Ng5":"Ng5!! — Bonjour variation"
  });
  // BONJOUR: Black plays e5 instead of h6
  addLine(["e4","e6","d4","d5","Nc3","dxe4","Nxe4","Nf6","Ng5","e5","Nxf7","Kxf7","Qf3+"], {
    "Nxf7":"Nxf7!! — Alien Gambit Bonjour, e5 doesn't stop it",
    "Qf3+":"Qf3+",
    "e4":"1.e4","d4":"d4","Nc3":"Nc3","Nxe4":"Nxe4","Ng5":"Ng5!!"
  });
  function alienBookMove(fen) {
    try {
      const c = new Chess(fen), entry = book.get(key(c));
      if (!entry || c.turn() !== "w") return null;
      const legal = c.move({ from: entry.move.slice(0, 2), to: entry.move.slice(2, 4), promotion: entry.move[4] });
      return legal ? entry : null;
    } catch {
      return null;
    }
  }

  // src/data/witty-model.json
  var witty_model_default = { meta: { username: "witty_alien", generatedAt: "2026-11-04T05:06:15.244Z", sources: ["https://api.chess.com/pub/player/witty_alien/games/2026/11", "https://api.chess.com/pub/player/witty_alien/games/2026/10", "https://api.chess.com/pub/player/witty_alien/games/2026/09"], processedGames: 3488, skippedGames: 512, trainingGames: 3089, heldOutGames: 399, recordedMoves: 109605, uniquePositions: 89959, trainingExamples: 20487, validationSamples: 2603, featureCount: 912, model: "pairwise logistic linear move preference; 4 SGD epochs", dateRange: ["2026-09-14T14:17:45.000Z", "2026-11-03T21:29:40.000Z"], metrics: { top1: 0.32039953899346907, top3: 0.5324625432193623, novelSamples: 1977, novelTop1: 0.23166413758219526, bookCoverage: 0.24049174029965426, bookAgreement: 0.8977635782747604 } }, weights: [-999e-6, 0.758263, 0.149316, -0.39618, -0.028042, -0.405338, -0.173583, 0.519079, -0.098348, -0.015893, -7044e-6, -0.275454, 0.028396, -0.180803, 0.042783, 0.275837, -0.17097, -0.162339, 0.058733, -0.027792, 26e-5, -0.2089, 0.255788, -0.251361, 0.112138, -7119e-6, -0.019645, -0.037598, 0.136573, 0.203882, -0.146255, -0.5188, -0.292756, 0.064403, 0.220147, 0.435619, 0.185226, 0.031538, -0.173156, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -1.086043, -0.759606, -0.247828, -0.075374, -1.807275, -0.966671, -1.764446, -1.218906, -0.48129, -0.592443, -0.582205, 0.544818, 2.261399, -0.15876, -0.196773, -0.215005, 0.3449, -0.132308, -0.371434, 0.277634, 0.047346, 0.255051, 0.24023, 0.361373, 0.606723, 0.117656, 0.044602, 0.632831, 0.351604, 0.442357, 0.185149, 0.732742, 0.719273, 0.560555, 0.518732, 0.240888, 0.399894, 0.543405, 0.552504, 0.499876, 0.210652, -0.167461, 0.220939, -0.071706, -0.028539, -0.103764, 0.105686, -0.106136, 0.053907, -1.562614, -0.067069, -0.461154, -0.761672, 0.110133, -0.937816, -0.303901, -0.093033, -0.106608, 0.127521, -0.508574, -0.769092, -0.281177, 0.254022, -0.801619, -1.778858, 0.226732, 0.76731, 0.245311, -2997e-6, 0.883675, 0.206267, -2.413126, -0.672016, -0.238716, -0.28198, 0.923385, 0.899778, 0.400409, 0.026576, -0.263754, 0.127482, 0.187964, 0.473994, 1.019708, 1.298795, 0.656302, 1.352638, -0.070463, -0.102191, -0.202522, 0.233133, 0.144272, 0.251884, 0.348755, 1.571283, -0.014204, -0.295761, -0.197114, 0.330553, 0.081201, -0.132538, 1.885323, -0.656988, -0.750374, -0.080683, -0.077125, 0.050119, 0.086159, -0.011711, 0.215866, -0.113846, -0.295779, 0.49733, 1.011972, -0.496673, -0.044497, -0.349992, -0.313644, 0.016739, -0.245845, 0.770417, 1.509231, 0.746625, -0.484926, -0.400019, 1.254171, 0.672856, -0.087923, 0.715036, 1.662724, 0.641623, 0.841072, 0.063149, 0.357176, 0.547017, -0.158739, 0.019021, -0.04321, 0.663033, 0.209432, 0.047213, -0.050731, -0.520994, 0.242215, -0.121695, -0.580132, 0.132929, -0.182929, 0.316278, -0.382246, 0.05914, -0.356074, -1.039716, -0.417374, -0.65867, 0.196756, -0.018846, -0.545833, 0.317845, -0.255848, -0.371106, -0.360168, -0.977621, -0.780811, -0.614683, -0.517823, 0.434893, -0.8484, -0.299462, -0.499293, -0.292982, -0.154055, 0.058656, -0.307028, -0.449028, -0.207306, 0.283184, 0.125697, 0.287602, 1.249903, 1.575871, 0.234764, 0.464267, 1.132034, -0.382003, -0.349811, 0.110235, -624e-6, -0.318208, -0.543855, -0.066724, -1.005592, 0.09532, 0.393052, 0.038396, -0.141495, -0.167474, -0.319027, 0.712328, 0.220807, 0.020598, -0.733246, -0.13311, -0.653561, -0.208806, -0.659872, -0.646507, -0.141216, -0.564782, -0.080678, -0.393515, -0.670777, -0.608331, -0.584059, -0.481547, -0.014575, -0.073247, -0.24417, -0.537455, 0.288358, -0.183693, -0.272783, -1.036204, -0.056764, 0.01508, 0.403083, 0.419879, 0.32348, 0.163049, 0.157737, -0.360036, 0.387362, 0.993823, 1.156219, 0.471612, 0.403463, 0.108747, -0.205768, 0.126898, 0.42081, 0.734413, -0.444867, -0.456403, -0.986435, -0.253126, 0.033684, 0.524061, 0.128428, -0.030863, 0.194448, 0.458597, 0.667926, 0.511933, 0.586313, 0.116885, 0.559611, 0.212707, 0.430604, 0.370111, 0.113855, 0.095566, 0.684077, 1.311742, 0.544877, 0.111874, -0.869738, 0.200437, 0.291652, 0.291691, 0.220604, -0.146918, 1.12194, -0.154027, -0.251833, -0.569526, -0.553289, 0.078152, -0.488548, -0.210647, 0.647494, -0.228727, -0.494953, -0.733725, 0.076111, -0.322197, -0.480526, -0.08908, 0.812259, -0.341181, -0.101183, -0.22905, -0.976371, -0.29319, -0.272611, -0.544346, 0.104646, -0.11737, 0.168757, -0.488325, -0.519774, -0.20665, -0.536579, -0.53352, 0.074093, 0.506542, 0.349659, 0.115624, -0.987639, -0.862161, -0.464339, -0.456394, 0.449941, -0.077637, 0.144196, -0.617284, -0.869645, -0.607242, -0.267908, -0.231476, -0.081416, 0.027438, 0.535507, 0.018543, 6349e-6, -0.118868, -0.116803, 0.185751, 0.094329, 0.274247, -0.065898, 0.153614, 0.105183, 0.09848, -0.330699, -6044e-6, -0.059897, 0.142644, 0.032783, 0.340152, -0.049815, -0.294561, 0.16843, -0.183418, 0.244165, 0.039319, 0.201838, -0.051831, -0.014982, 0.232432, 0.03038, -0.214465, 0.619989, 0.29277, 0.314834, 0.086632, 0.161711, -0.034107, -0.151045, 0.020425, 0.218485, 0.3363, -0.034618, 0.152649, 0.016568, 0.086714, -0.018658, 0.070147, 0.213466, 0, 0, 0, 0, 0, 0, 0, 0, -0.932848, -1.003165, -0.341332, -0.11204, 1.406334, -0.336355, -0.339087, -0.51356, -0.162039, -0.226304, 0.072946, -0.812662, -1.701086, -0.499706, -0.990943, -0.813634, 0.173046, 0.459343, 0.2275, -0.360836, 0.026943, -0.040887, 0.278048, 0.260894, 0.572971, 0.346218, -0.134839, 0.316115, 0.409622, 0.585538, 0.303234, 0.714652, 0.786184, 0.578677, 0.503127, 0.057549, 0.57817, 0.46244, 0.543384, 0.525598, 0.213541, -0.168437, 0.219022, -0.072952, 0.042802, -0.152116, 0.084846, -0.107039, 0, 0, 0, 0, 0, 0, 0, 0, 0.016404, 0.997331, 0, -0.076596, 0.018473, 0.256727, 1.249764, 0, 0.086148, -0.025167, -0.064075, 0.493953, 0.415236, 0.085607, 0.059368, 0.152953, 0.456452, 0.602597, -0.184422, -0.427883, -0.039192, -0.606153, 0.359438, 0.393526, 0.065199, 0.087284, -0.273318, -0.571888, -0.279073, -0.229468, 0.099515, 0.424934, -0.111985, -0.293889, -0.338771, -0.519033, -0.802248, -0.402129, -0.086213, -0.265251, -0.095881, -0.013141, -0.060605, -0.248586, -0.186889, -0.638007, -0.488382, 0.139474, 0.223135, 0.119939, 0.1456, -0.079978, -0.148228, 0.420408, 0.253332, -0.016093, 0.060696, 0.119001, -0.070902, 0.062986, -0.050862, 0.152024, 0, -0.170461, -0.286688, -0.561138, 0.683068, -0.082501, 0.034546, 1.100267, -0.019292, 0.064415, -0.276275, -0.481163, -0.189212, 0.56897, 0.247911, -0.337371, -0.040283, -0.098869, 0.406738, -0.468218, -0.123311, -0.305366, 0.321166, -0.290255, -0.277697, 0.182553, 0.047512, 0.10309, 9044e-6, -0.674111, -0.363421, -0.082887, 0.23944, 0.082955, 0.213583, 0.318406, -0.279017, -0.335701, -0.261454, -0.11048, 0.535177, -0.0986, 0.205105, -0.170663, -0.328026, 0.090705, -0.899806, -0.307637, 0.187055, 0.750647, -0.084968, 0.290149, 0.37106, -0.105364, 0.225249, 0.223297, 0.017305, 0.309412, -0.106226, -0.080595, 0.143171, 0.079071, -0.146145, 0.020088, -0.149301, -0.098385, 0.106028, -0.517445, -0.312937, -0.640364, -0.877295, -0.073134, -0.439757, -0.515993, -0.251006, 0.203072, -0.067758, -8098e-6, 0.173627, 0.639688, -0.362933, 0.279757, 0.205514, 0.13706, 0.141828, 0.602961, 0.965688, 0.84515, 0.348515, 0.3326, 0.286962, -0.015751, 0.231855, 0.258724, 0.40637, 0.305512, 0.301613, 0.371449, 0.276078, 0.587148, -0.178944, 0.306949, -0.401699, 0.09096, -0.22661, 0.021549, -0.413624, -0.201687, -0.084201, 0.152123, -0.013036, -0.093466, 0.018512, 0.366355, -0.444549, -0.491823, -0.661309, -0.153672, -0.315484, -0.041765, 0.061645, -0.288833, -0.787222, -0.342308, 0.070218, 0.043248, -0.269705, 0.316763, 0.223498, -0.206234, 0.105871, 0.131789, 0.209583, -0.189817, 0.134778, -0.030606, -0.211052, -0.015656, 0.242842, -0.111455, -0.09217, 0.184252, 0.084914, 0.319446, 0.119898, -0.276555, -0.427884, 0.13321, 0.220705, 0.228857, 9072e-6, -0.460201, -0.016445, 0.029833, -0.027238, -0.303666, -0.014196, 0.52749, 0.136027, -0.485116, -0.32925, -0.646318, 0.360045, -0.030346, 0.306145, 0.207287, 0.347186, 0.147391, -0.301798, -0.162854, -1852e-6, -0.186145, -0.238672, 0.151418, -0.165243, -0.607537, -0.26983, -0.179823, 0.102497, 0.333035, -0.265184, -0.146893, 0.141899, 0.042247, -0.334401, -0.078645, 0.158798, 0.121247, 0.050473, 0.141854, 0.121909, 0.163706, 0.363064, 0.095386, -0.366858, -0.073045, 0.468497, 0.515219, -0.313129, 0.344969, -0.483869, -0.053312, -0.316548, 0.126434, 0.504554, 0.591277, 0.800165, -0.446718, -0.57903, -0.393449, -0.011703, 0.158082, 0.076668, 0.175878, 0.251924, 0.670966, 0.199916, 0.141372, 0.079644, -0.055347, -0.180072, -0.041644, -0.058847, -0.088363, -0.105886, -0.207878, -0.25467, -0.206962, 0.043397, -0.05853, 0.080015, -0.780498, -0.157024, -0.314302, 0.092865, -0.197698, 0.045927, 0.158859, -0.096613, -0.19211, 0.170565, -0.183876, 0.368766, 0.098156, -0.187734, 0.141473, -0.265296, 0.166125, -0.139157, -0.073868, 0, 0.078424, -0.092974, -0.029067, -0.061701, 0, 0.136401, 0.198705, -1.078221, -1.243498, 0.387456, 0.771226, 0.482704, 1.325415, 0, 1.569673, 1.490393, 4.641987, 3.918179, 0.059459, 0.196966, 1.834579, -0.655774, -0.856676, -0.263823, 0, 0.209522, -0.031677, -0.035976, -0.014865, 0.125964, 0.067942, 0.195512, -0.13055, 0, -0.505632, 0, 0.068124, 0, -6001e-6, 0, -0.168293, 0.477676, 0.731389, 0.439841, 0.319029, 0.279835, -0.071747, -0.025259, -0.100505, -0.282656, -0.117859, -0.445104, -0.658698, -0.518833, -553e-6, -493e-6, -185e-6, 0.622944, 0.050047, 0.152839, -0.058867, 0.226208, -7115e-6, 0.01979, -0.089872, -0.353097, -0.224025, 0.054974, 0.132258, -0.291369, -0.117781, -9743e-6, -0.144807, -0.121086, 0.08319, -1.058997, 0, -4e-6, -1e-5, -15e-6, -24e-6, -47e-6, -89e-6, -207e-6, -773e-6, -837e-6, -134e-6, -69e-6, -36e-6, -21e-6, -16e-6, -9e-6, -3e-6, -26e-6, -66e-6, -108e-6, -7e-5, -418e-6, -12e-5, -387e-6, -112e-6, -2e-5, -79e-6, -141e-6, -42e-6, -419e-6, -77e-6, -413e-6, -109e-6, 0.499159, 0.311188, -234e-6] };

  // src/style-features.js
  var pieces = "pnbrqk";
  var file2 = (s) => s.charCodeAt(0) - 97;
  var rank2 = (s, side) => side === "w" ? Number(s[1]) - 1 : 8 - Number(s[1]);
  function styleContext(chess) {
    const side = chess.turn(), board2 = chess.board().flat().filter(Boolean), phase = board2.length > 24 ? 0 : board2.length > 12 ? 1 : 2;
    return { side, phase, own: board2.find((p) => p.type === "k" && p.color === side)?.square ?? "e1", enemy: board2.find((p) => p.type === "k" && p.color !== side)?.square ?? "e8", early: Number(chess.fen().split(" ")[5]) < 10 };
  }
  function moveFeatures(chess, move, context = styleContext(chess)) {
    const p = pieces.indexOf(move.piece), ff = file2(move.from), fr = rank2(move.from, context.side), tf = file2(move.to), tr = rank2(move.to, context.side);
    const ef = file2(context.enemy), er = rank2(context.enemy, context.side), of = file2(context.own), or = rank2(context.own, context.side);
    const features = [0, 1 + p, 7 + ff, 15 + fr, 23 + tf, 31 + tr, 39 + p * 64 + tr * 8 + tf, 423 + p * 64 + fr * 8 + ff, 807 + (move.captured ? pieces.indexOf(move.captured) + 1 : 0), 824 + Math.abs(tf - ff) + Math.abs(tr - fr), 839 + Math.abs(tf - ef) + Math.abs(tr - er), 854 + context.phase, 857 + p * 3 + context.phase, 877 + er, 885 + or, 893 + ef, 901 + of];
    if (move.captured) features.push(814);
    if (move.san.includes("+")) features.push(815);
    if (move.san.includes("#")) features.push(816);
    if (move.flags.includes("k") || move.flags.includes("q")) features.push(817);
    if (move.promotion) features.push(818, 820 + "qrbn".indexOf(move.promotion));
    if (move.flags.includes("e")) features.push(819);
    if (chess.isAttacked(move.to, context.side === "w" ? "b" : "w")) features.push(875);
    if (move.captured && "prq".includes(move.captured)) features.push(909);
    if (Math.abs(tf - ef) + Math.abs(tr - er) <= 2) features.push(910);
    if (context.early) features.push(911);
    return features;
  }
  function sparseScore(weights, features) {
    let score = 0;
    for (const index of features) score += weights[index] ?? 0;
    return score;
  }

  // src/learned-style.ts
  function learnedChoice(fen, lines2) {
    const ranked = [...lines2].sort((a, b) => a.rank - b.rank), best = ranked[0];
    if (!best) return null;
    const c = new Chess(fen), context = styleContext(c), legal = new Map(c.moves({ verbose: true }).map((m) => [m.from + m.to + (m.promotion ?? ""), m]));
    let selected = null;
    for (const line of ranked) {
      if (line.bound) continue;
      if (best.mate !== void 0) {
        if (best.mate <= 0 || line.mate === void 0 || line.mate <= 0 || line.mate > best.mate) continue;
      } else if (line.mate !== void 0) {
        if (line.mate <= 0) continue;
      } else if (best.cp === void 0 || line.cp === void 0 || best.cp - line.cp > 80) continue;
      const move = legal.get(line.pv[0]);
      if (!move) continue;
      const score = sparseScore(witty_model_default.weights, moveFeatures(c, move, context));
      if (!selected || score > selected.score) selected = { move: line.pv[0], line, score };
    }
    return selected;
  }

  // src/tactics.ts
  var value = { p: 1, n: 3, b: 3.25, r: 5, q: 9, k: 0 };
  function material(c, side) {
    let total = 0;
    for (const p of c.board().flat()) if (p) total += (p.color === side ? 1 : -1) * value[p.type];
    return total;
  }
  function humanizeChoice(lines2, humanity) {
    if (lines2.length < 2) return lines2[0] ?? null;
    const best = lines2[0];
    const roll = Math.random() * 100;
    if (roll > humanity) return best;
    const candidates = lines2.slice(0, Math.min(3, lines2.length));
    const weights = candidates.map((_, i) => Math.max(1, 10 - i * 3 - humanity / 20));
    const total = weights.reduce((a, b) => a + b, 0);
    let r = Math.random() * total;
    for (let i = 0; i < candidates.length; i++) {
      r -= weights[i];
      if (r <= 0) return candidates[i];
    }
    return best;
  }
  function trapCandidate(fen, line, best) {
    if (line.bound || best.bound || line.depth < 10 || line.pv.length < 4) return null;
    if (best.cp !== void 0 && line.cp !== void 0) {
      if (best.cp - line.cp > 50 || best.cp - line.cp < 5) return null;
    }
    const c = new Chess(fen);
    try {
      const moves = legalPV(fen, line.pv);
      if (moves.length < 3) return null;
      const first = c.move(moves[0].uci);
      const after = new Chess(c.fen());
      const oppMoves = after.moves().length;
      if (oppMoves > 8) return null;
      const isCheck = first.san.includes("+") || first.san.includes("#");
      const isCapture = !!first.captured;
      if (!isCheck && !isCapture) return null;
      return { move: moves[0].uci, san: first.san, trap: isCheck ? "Forcing check creating trap potential" : isCapture ? "Tactical capture with hidden follow-up" : "Trappy move" };
    } catch {
      return null;
    }
  }
  function practicalChoice(fen, lines2) {
    if (!lines2.length) return null;
    const c = new Chess(fen);
    const turn = c.turn();
    let best = null;
    let bestScore = -Infinity;
    for (const line of lines2) {
      if (line.bound) continue;
      let score = 0;
      if (line.mate !== void 0) {
        score = line.mate > 0 ? 1e4 - line.mate : line.mate > 0 ? 0 : -1e4;
      } else score = line.cp ?? 0;
      if (line.pv.length <= 4) score += 15;
      try {
        const m = c.move({ from: line.pv[0].slice(0, 2), to: line.pv[0].slice(2, 4), promotion: line.pv[0][4] });
        if (m.san.includes("+")) score += 20;
        if (m.captured) score += 10;
        c.undo();
      } catch {
      }
      if (score > bestScore) {
        bestScore = score;
        best = line;
      }
    }
    return best;
  }
  function sacrificeCandidate(fen, line, best) {
    if (line.bound || best.bound || line.depth < 12 || line.pv.length < 3) return null;
    if (best.mate !== void 0) {
      if (best.mate <= 0 || line.mate === void 0 || line.mate <= 0 || line.mate > best.mate + 1) return null;
    } else if (line.mate !== void 0) {
      if (line.mate <= 0) return null;
    } else if (line.cp === void 0 || best.cp === void 0 || line.cp < -30 || best.cp - line.cp > 30) return null;
    const c = new Chess(fen), side = c.turn(), baseline = material(c, side);
    try {
      const moves = legalPV(fen, line.pv);
      if (moves.length < 3) return null;
      const first = c.move(moves[0].uci), piece = first.piece;
      if (value[piece] < 3 || first.isPromotion()) return null;
      const reply = c.move(moves[1].uci);
      if (reply.to !== first.to || reply.captured !== piece || baseline - material(c, side) < 1.5) return null;
      c.move(moves[2].uci);
      if (baseline - material(c, side) < 1.5) return null;
      return { move: moves[0].uci, san: first.san, piece: { n: "knight", b: "bishop", r: "rook", q: "queen", p: "pawn", k: "king" }[piece], depth: line.depth };
    } catch {
      return null;
    }
  }
  // Focus tie-break helpers: only lines within a small margin of the best line are eligible,
  // and never when the engine already sees a forced mate. Rookie and Stealth skip this entirely.
  function nearBestPool(fen, ranked, best, margin) {
    if (!best || best.bound || best.cp === void 0 || best.mate !== void 0) return best ? [best] : [];
    const c = new Chess(fen);
    const legal = new Set(c.moves({ verbose: true }).map((m) => m.from + m.to + (m.promotion ?? "")));
    const pool = [best];
    for (const line of ranked) {
      if (line === best || line.bound || line.mate !== void 0 || line.cp === void 0) continue;
      if (best.cp - line.cp > margin) continue;
      if (!line.pv?.[0] || !legal.has(line.pv[0])) continue;
      pool.push(line);
    }
    return pool;
  }
  function focusMoveScore(c, move, line, focus2) {
    const side = c.turn();
    const home = side === "w" ? "1" : "8";
    const enemy = side === "w" ? "b" : "w";
    const flat = c.board().flat();
    const enemyKing = flat.find((p) => p && p.type === "k" && p.color === enemy);
    const ownKing = flat.find((p) => p && p.type === "k" && p.color === side);
    const fileOf = (sq) => sq.charCodeAt(0) - 97, rankOf = (sq) => Number(sq[1]);
    const dist = (a, b) => Math.max(Math.abs(fileOf(a) - fileOf(b)), Math.abs(rankOf(a) - rankOf(b)));
    const isCheck = move.san.includes("+") || move.san.includes("#");
    const isCastle = move.flags.includes("k") || move.flags.includes("q");
    const isCapture = !!move.captured;
    const gain = isCapture ? (value[move.captured] || 1) : 0;
    const developed = ["n", "b"].includes(move.piece) && move.from.endsWith(home) && move.to[1] !== home;
    const centerSq = ["d4", "e4", "d5", "e5"].includes(move.to);
    const ahead = material(c, side) > 0;
    const piecesOnBoard = flat.filter(Boolean).length;
    const moveNo = Number(c.fen().split(" ")[5]);
    let s = 0;
    switch (focus2) {
      case "tactics":
        if (isCheck) s += 8;
        if (isCapture) s += 4 + gain * 1.3;
        if (move.promotion) s += 5;
        if (isCastle) s -= 2;
        break;
      case "calculation":
        if (isCheck) s += 6;
        if (isCapture) s += 4;
        s += Math.min(8, line.pv?.length || 1) * 1.2;
        break;
      case "king-safety":
        if (isCastle) s += 10;
        if (move.piece === "k") s += 3;
        if (ownKing && !isCastle && !isCheck && !isCapture && ["p", "n", "b", "r", "q"].includes(move.piece) && dist(move.from, ownKing.square) <= 1 && dist(move.to, ownKing.square) > 1) s -= 5;
        break;
      case "initiative":
        if (isCheck) s += 7;
        if (isCapture) s += 2;
        if (developed) s += 4;
        if (move.piece === "p" && ["d", "e"].includes(move.from[0]) && centerSq) s += 4;
        if (enemyKing && dist(move.to, enemyKing.square) <= 2) s += 3;
        break;
      case "endgame":
        if (isCapture) s += ahead ? 5 + gain * 1.5 : -2;
        if (piecesOnBoard <= 14) {
          if (move.piece === "k") s += 5 + (centerSq ? 2 : 0);
          if (move.piece === "p") s += 2;
        }
        if (move.promotion) s += 6;
        break;
      case "openings":
        if (isCastle) s += 8;
        if (developed) s += 4;
        if (move.piece === "p" && ["d", "e"].includes(move.from[0]) && centerSq) s += 4;
        if (move.piece === "q" && moveNo <= 8) s -= 2;
        if (isCheck && moveNo <= 8) s += 1;
        break;
      default:
        break;
    }
    return s;
  }
  function chooseFocusLine(fen, pool, focus2, practical) {
    if (pool.length <= 1) return { line: pool[0] || null, changed: false };
    const c = new Chess(fen);
    const legal = new Map(c.moves({ verbose: true }).map((m) => [m.from + m.to + (m.promotion ?? ""), m]));
    let winner = pool[0], bestScore = -Infinity;
    for (const line of pool) {
      const move = legal.get(line.pv?.[0] || "");
      if (!move) continue;
      let score = focusMoveScore(c, move, line, focus2);
      if (practical) {
        if ((line.pv?.length || 0) <= 4) score += 15;
        if (move.san.includes("+") || move.san.includes("#")) score += 20;
        if (move.captured) score += 10;
      }
      if (score > bestScore) {
        bestScore = score;
        winner = line;
      }
    }
    return { line: winner, changed: winner !== pool[0] };
  }
  function chooseModeRecommendation(fen, mode2, bestmove, lines2, humanity = 0, focus2 = "balanced") {
    const p = MODES[mode2] || MODES.expert;
    // Rookie and Stealth use focus for coaching text only, not for move selection.
    const strategy = mode2 === "rookie" || mode2 === "stealth" ? "balanced" : focusId(focus2);
    const bookOpening = openingBookMove(fen);
    if (bookOpening) return { move: bookOpening.move, note: bookOpening.note, source: "opening" };
    const legal = legalPV(fen, [bestmove]);
    if (!legal.length) return null;
    const ranked = [...lines2].sort((a, b) => a.rank - b.rank), best = ranked[0];
    if (!best) return { move: bestmove, line: void 0, source: "engine" };
    // Intentional weaker moves are owned by the explicit per-mode error-rate layer.
    const humanBase = p.humanizeAuto || p.humanize || 0;
    const humanAmount = mode2 === "stealth" ? (humanity || humanBase) : (humanity > 0 ? Math.max(humanity, humanBase) : humanBase);
    if (humanAmount > 0) {
      const humanLine = humanizeChoice(ranked, humanAmount);
      if (humanLine && humanLine.pv[0] !== bestmove) {
        return { move: humanLine.pv[0], line: humanLine, source: "human", note: `Human-like choice \xB7 depth ${humanLine.depth}` };
      }
    }
    if (p.trap) {
      for (const line of ranked) {
        const trap = trapCandidate(fen, line, best);
        if (trap) return { move: trap.move, line, source: "trap", note: `${trap.trap}: ${trap.san}` };
      }
    }
    if (p.sacrifice) {
      for (const line of ranked) {
        const sacrifice2 = sacrificeCandidate(fen, line, best);
        if (sacrifice2) return { move: sacrifice2.move, line, sacrifice: sacrifice2, note: `Sound sacrifice \xB7 ${sacrifice2.san}` };
      }
    }
    if (p.learned) {
      const learned = learnedChoice(fen, ranked);
      if (learned) return { move: learned.move, line: learned.line, source: "learned", note: "Learned gambit preferences \xB7 position not in the recorded repertoire" };
    }
    const margin = p.focusMargin || 35;
    const pool = nearBestPool(fen, ranked, best, margin);
    const picked = chooseFocusLine(fen, pool, strategy, !!p.practical);
    const chosen = picked.line || best;
    if (chosen?.pv?.[0] && chosen.pv[0] !== bestmove) {
      const san = legalPV(fen, [chosen.pv[0]])[0]?.san || chosen.pv[0];
      if (p.practical && strategy === "balanced") return { move: chosen.pv[0], line: chosen, source: "practical", note: `Practical play \xB7 forcing and active \xB7 ${san}` };
      return { move: chosen.pv[0], line: chosen, source: "focus", note: `Focus \xB7 ${STUDY_FOCI[strategy].label} \xB7 ${san}` };
    }
    return { move: bestmove, line: ranked.find((line) => line.pv[0] === bestmove) || best, source: "engine", note: void 0 };
  }
  function modeErrorRng() {
    try {
      if (typeof window !== "undefined" && typeof window.__PF_ERROR_RNG__ === "function") return Number(window.__PF_ERROR_RNG__()) || 0;
    } catch {
    }
    return Math.random();
  }
  function maybeApplyModeError(fen, recommendation, lines2, modeId) {
    const rate = effectiveModeErrorRate(modeId);
    if (!rate || rate <= 0 || !recommendation || !recommendation.move) return recommendation;
    if (modeErrorRng() * 100 >= rate) return recommendation;
    try {
      const chess = new Chess(fen);
      const legal = chess.moves({ verbose: true });
      if (legal.length <= 1) return recommendation;
      const ranked = [...lines2].sort((a, b) => a.rank - b.rank);
      const legalUci = (m) => m.from + m.to + (m.promotion || "");
      // Prefer a worse engine line: controlled inaccuracy/mistake rather than random noise.
      const alt = ranked.slice(1, Math.min(3, ranked.length)).find((line) => {
        const uci = line?.pv?.[0];
        return uci && legal.some((m) => legalUci(m) === uci);
      });
      if (alt && modeErrorRng() < 0.7) {
        return {
          move: alt.pv[0], line: alt, source: "mode-error", error: true,
          note: `Mode mistake · ${rate}% error rate · line ${alt.rank}`
        };
      }
      // Fallback: a legal non-best move. This can be a real blunder in sharp positions.
      const engineMoves = new Set(ranked.map((line) => line.pv?.[0]).filter(Boolean));
      engineMoves.add(recommendation.move);
      const pool = legal.filter((m) => !engineMoves.has(legalUci(m)));
      const choices = pool.length ? pool : legal.filter((m) => legalUci(m) !== recommendation.move);
      if (!choices.length) return recommendation;
      const picked = choices[Math.floor(modeErrorRng() * choices.length)];
      const uci = legalUci(picked);
      return {
        move: uci, line: void 0, source: "mode-error", error: true,
        note: `Mode mistake · ${rate}% error rate`
      };
    } catch {
      return recommendation;
    }
  }
  function chooseRecommendation(fen, mode2, bestmove, lines2, humanity = 0, focus2 = "balanced") {
    const recommendation = chooseModeRecommendation(fen, mode2, bestmove, lines2, humanity, focus2);
    // Opening-book recommendations are theory, not simulated player mistakes.
    if (recommendation?.source === "opening") return recommendation;
    return maybeApplyModeError(fen, recommendation, lines2, mode2);
  }

  // src/coach.ts
  var STUDY_FOCI = {
    balanced: { label: "Balanced", short: "Even priorities", note: "Develop pieces, secure your king, and calculate forcing replies." },
    tactics: { label: "Tactics", short: "Checks, captures, threats", note: "Study tactics: compare checks, captures, and threats before quiet moves." },
    calculation: { label: "Calculation", short: "Forcing lines & replies", note: "Study calculation: examine the opponent\u2019s forcing replies before committing." },
    "king-safety": { label: "King Safety", short: "Castle, shield, loose pieces", note: "Study safety: check king exposure and loose pieces before opening the position." },
    initiative: { label: "Initiative", short: "Tempo, activity, attack", note: "Study initiative: develop with tempo and coordinate active pieces." },
    endgame: { label: "Endgame", short: "Simplify, activate the king", note: "Study conversion: improve pieces, simplify favorable positions, and activate the endgame king." },
    openings: { label: "Openings", short: "Centre, development, castle", note: "Study openings: claim the centre, develop with purpose, and castle early." }
  };
  var FOCUS_ALIASES = { witty: "initiative", magnus: "endgame", hikaru: "tactics", fabiano: "calculation", wesley: "king-safety", alireza: "initiative" };
  var names = { p: "pawn", n: "knight", b: "bishop", r: "rook", q: "queen", k: "king" };
  var values = { p: 1, n: 3, b: 3.25, r: 5, q: 9, k: 0 };
  function passedPawnsFor(c, side) {
    const board2 = c.board().flat().filter(Boolean);
    const ownPawns = board2.filter((p) => p.color === side && p.type === "p");
    const enemyPawns = board2.filter((p) => p.color !== side && p.type === "p");
    const fileOf = (sq) => sq.charCodeAt(0) - 97, rankOf = (sq) => Number(sq[1]);
    return ownPawns.filter((p) => {
      const pf = fileOf(p.square), pr = rankOf(p.square);
      return !enemyPawns.some((e) => {
        const ef = fileOf(e.square), er = rankOf(e.square);
        if (Math.abs(ef - pf) > 1) return false;
        return side === "w" ? er > pr : er < pr;
      });
    });
  }
  function coaching(fen, uci, pv = [], focus = "balanced") {
    const focusKey = focusId(focus);
    const c = new Chess(fen), side = c.turn(), opponent = side === "w" ? "b" : "w", board2 = c.board().flat().filter((p) => p !== null), moves = c.moves({ verbose: true });
    const selected = moves.find((m) => m.from + m.to + (m.promotion ?? "") === uci), rank3 = side === "w" ? "1" : "8";
    let action = "Choose a legal recommendation to see move instructions.", promotion = "", castling = "";
    if (selected) {
      action = `Move the ${names[selected.piece]} from ${selected.from} to ${selected.to}${selected.captured ? `, capturing the ${names[selected.captured]}` : ""}.`;
      if (selected.flags.includes("q") || selected.flags.includes("k")) {
        const queenside = selected.flags.includes("q");
        castling = `Castle ${queenside ? "queenside" : "kingside"}: king ${selected.from} \u2192 ${selected.to}; rook ${queenside ? "a" : "h"}${rank3} \u2192 ${queenside ? "d" : "f"}${rank3}.`;
        action = castling;
      }
      if (selected.promotion) promotion = `Promote to ${names[selected.promotion]}. After ${selected.from} \u2192 ${selected.to}, choose ${names[selected.promotion]} in the promotion picker.`;
      if (selected.flags.includes("e")) action = `En passant: move the pawn ${selected.from} \u2192 ${selected.to}; the pawn on ${selected.to[0]}${selected.from[1]} is captured.`;
    }
    const material2 = board2.reduce((n, p) => n + (p.color === side ? 1 : -1) * values[p.type], 0), minorHomes = ["b", "g", "c", "f"].map((file3) => file3 + rank3);
    const undeveloped = board2.filter((p) => p.color === side && ["n", "b"].includes(p.type) && minorHomes.includes(p.square) && p.square !== selected?.from);
    const center = ["d4", "e4", "d5", "e5"].filter((s) => c.isAttacked(s, side)).length;
    const loose = board2.filter((p) => p.color === side && !["p", "k"].includes(p.type) && c.isAttacked(p.square, opponent) && !c.isAttacked(p.square, side));
    const moveNo = Number(c.fen().split(" ")[5]);
    const early = moveNo <= 15;
    const canCastleK = moves.some((m) => m.flags.includes("k"));
    const canCastleQ = moves.some((m) => m.flags.includes("q"));
    const checks = moves.filter((m) => m.san.includes("+") || m.san.includes("#"));
    const captures = moves.filter((m) => m.captured);
    const endgamePhase = board2.length <= 12;
    const passed = passedPawnsFor(c, side);
    const verified = pv[0] === uci ? legalPV(fen, pv) : [];
    const plans = [];
    const add = (text) => { if (text && !plans.includes(text)) plans.push(text); };
    if (c.isCheck()) add("Your king is in check: address the check before pursuing another plan.");
    if (loose.length) add(`Calculate threats to the ${loose.slice(0, 2).map((p) => `${names[p.type]} on ${p.square}`).join(" and ")}; these pieces are attacked and not directly defended.`);
    if (focusKey === "tactics") {
      if (checks.length) add(`Tactics: start with forcing checks such as ${checks.slice(0, 2).map((m) => m.san).join(" and ")}.`);
      if (captures.length) add(`Tactics: compare captures such as ${captures.slice(0, 2).map((m) => `${m.san} (wins a ${names[m.captured]})`).join(" and ")}.`);
      if (selected && (selected.san.includes("+") || selected.captured)) add(`The recommended ${selected.san} is a forcing move: calculate the opponent's best reply before playing it.`);
      if (!checks.length && !captures.length) add("Tactics: no immediate checks or captures are available, so improve the worst-placed piece while watching for tactics.");
    } else if (focusKey === "calculation") {
      if (verified.length >= 2) add(`Calculation: after ${verified[0].san}, the engine expects ${verified[1].san}; check the opponent's forcing replies before committing.`);
      else add("Calculation: list the opponent's checks, captures and threats before committing to a plan.");
      if (verified.length >= 3) add(`Continuation to verify: ${verified.slice(0, 5).map((m) => m.san).join(" ")}.`);
      if (checks.length && !c.isCheck()) add(`Forcing candidates to calculate first: ${checks.slice(0, 2).map((m) => m.san).join(" and ")}.`);
    } else if (focusKey === "king-safety") {
      if (!castling && canCastleK) add("King safety: castle kingside soon; it tucks the king away and connects the rooks.");
      if (!castling && canCastleQ) add("King safety: queenside castling is legal; compare its safety with the current engine line.");
      if (!castling && !canCastleK && !canCastleQ && early) add("King safety: clear the pieces between the king and rook so you can castle.");
      if (loose.length) add(`King safety: defend the loose ${loose.slice(0, 2).map((p) => `${names[p.type]} on ${p.square}`).join(" and ")} before opening lines near your king.`);
      add("King safety: avoid unnecessary pawn moves in front of your king and keep an escape square.");
    } else if (focusKey === "initiative") {
      if (checks.length && !c.isCheck()) add(`Initiative: gain tempo with a check such as ${checks[0].san}.`);
      if (early && undeveloped.length) add(`Initiative: develop with tempo: ${undeveloped.map((p) => `${names[p.type]} ${p.square}`).join(", ")}.`);
      if (center < 2 && board2.length > 14) add("Initiative: fight for d4, e4, d5 and e5 to give your pieces active squares.");
      add("Initiative: coordinate active pieces against the enemy king and look for threats that force a reply.");
    } else if (focusKey === "endgame") {
      if (endgamePhase) add("Endgame: activate your king toward the centre and push passed pawns.");
      if (material2 >= 3) add("You have extra material: simplify into a winning endgame after checking tactics.");
      if (passed.length) add(`Endgame: passed ${passed.length === 1 ? "pawn" : "pawns"} on ${passed.slice(0, 3).map((p) => p.square).join(", ")}: support the advance.`);
      if (!endgamePhase && material2 < 3) add("Endgame: improve piece activity and create a passed pawn before trading.");
    } else if (focusKey === "openings") {
      if (early && undeveloped.length) add(`Openings: develop the remaining home-square pieces: ${undeveloped.map((p) => `${names[p.type]} ${p.square}`).join(", ")}.`);
      if (canCastleK || canCastleQ) add("Openings: castle early to safeguard the king and connect the rooks.");
      if (center < 2 && board2.length > 14) add("Openings: claim the centre with pawns and pieces on d4, e4, d5 and e5.");
      if (!early) add("Openings: finish development before starting an attack, and avoid moving the same piece twice.");
    } else {
      if (early && undeveloped.length) add(`Develop the remaining home-square pieces: ${undeveloped.map((p) => `${names[p.type]} ${p.square}`).join(", ")}.`);
      if (!castling && canCastleQ) add("Queenside castling is legal in this position; compare its king safety with the current engine line.");
      else if (!castling && canCastleK) add("Kingside castling is legal in this position; consider completing king safety.");
      if (center < 2 && board2.length > 14) add("Increase piece and pawn influence over d4, e4, d5 and e5.");
      if (material2 >= 3) add("You have extra material: look for safe simplifications after checking tactics.");
      if (board2.length <= 10) add("Look for king activity and passed-pawn plans, while respecting checks and pawn promotion races.");
    }
    if (!plans.length) add(focusKey === "balanced" ? "Improve your least active piece and check the opponent\u2019s forcing replies." : STUDY_FOCI[focusKey].note);
    return { action, promotion, castling, plans: plans.slice(0, 3), material: `Material balance for ${side === "w" ? "White" : "Black"}: ${material2 >= 0 ? "+" : ""}${material2.toFixed(1)} pawns`, continuation: verified.length ? verified.slice(0, 7).map((m) => m.san).join(" ") : "No scored engine continuation is attached to this move.", focusNote: STUDY_FOCI[focusKey].note, focusLabel: STUDY_FOCI[focusKey].label };
  }

  // src/promotion.ts
  function visiblePiece(placement2, square) {
    if (!placement2) return null;
    const row = placement2.split("/")[8 - Number(square[1])];
    if (!row) return null;
    const target = square.charCodeAt(0) - 97;
    let file3 = 0;
    for (const token of row) {
      if (/[1-8]/.test(token)) {
        file3 += Number(token);
        continue;
      }
      if (file3 === target) return token;
      file3++;
    }
    return null;
  }
  function promotionWaiting(placement2, advice) {
    return !!advice && visiblePiece(placement2, advice.to) === (advice.color === "w" ? "P" : "p") && visiblePiece(placement2, advice.from) === null;
  }

  // src/content.ts
  var nonce = crypto.randomUUID();
  var tracker = new PositionTracker();
  var board = null;
  var current = "";
  var candidate = "";
  var stableSince = 0;
  var bridgeFen = null;
  var boardStatus = "Searching for board";
  var status = "Waiting";
  var auto = true;
  var overlayEnabled = true;
  var depth = 16;
  var revision = 0;
  var lastPath = "";
  var lastRead = 0;
  var dirty = true;
  var flipped = false;
  var lines = /* @__PURE__ */ new Map();
  var manualPending = null;
  var engineFailed = false;
  var delivery = Promise.resolve();
  var collector = new MultiPV(3);
  var mode = "expert";
  var selectedMove = "";
  var selectedLine;
  var sacrifice;
  var styleNote = "";
  var studyFocus = "balanced";
  var humanMode = true;
  var openingPref = "auto";
  var whiteOpening = "auto";
  var blackOpening = "auto";
  // Opening picked automatically for each colour while that colour is on Auto (lives one game).
  var autoPick = { mode: "", w: "", b: "" };
  function resetAutoPick(side) {
    if (side === "w" || side === "b") {
      if (autoPick.mode !== mode) autoPick = { mode, w: "", b: "" };
      autoPick[side] = "";
    } else {
      autoPick = { mode, w: "", b: "" };
    }
  }
  var whiteCollapsed = false;
  var blackCollapsed = true;
  var autoCollapseColor = true;
  var whiteSpeed = "9";
  var blackSpeed = "4";
  var lastFlipped = false;
  var profiles = [];
  var activeProfile = "";
  var lastMouse = null;
  var promotionAdvice = null;
  var promotionInProgress = false;
  var promotionPrevFen = "";
  // Last stable position seen on the board. Survives transient states (a piece being dragged,
  // board re-rendered when the game ends, analysis cancelled) so the move that actually landed
  // can always be reconstructed, even when the user drags a piece for several seconds.
  var soundPrevFen = "";
  var unreadableSince = 0;
  var soundEnabled = true;
  var soundVolume = 1;
  function volumeId(value2) {
    const n = Number(value2);
    return Number.isFinite(n) ? Math.max(0, Math.min(1, n)) : 1;
  }
  var autoMoveEnabled = false;
  var showArrow = true;
  var arrowStyle = "classic";
  var arrowCount = 3;
  var showAlternatives = true;
  var dragSpeedMode = "auto";
  var dragSpeed = 6;
  var dragInProgress = false;
  var dragSuppressedUntil = 0;
  var maxClockSeen = 0;
  var streamProof = false;
  var theme = "coral";
  var customAccent = "";
  var panelPos = null;
  var lastBestMove = "";
  // Arrows / highlights / badges are only shown once the engine has finished its search
  // (bestmove received, or a book/recorded move is ready) so nothing jumps around while Stockfish thinks.
  var analysisSettled = false;
  // Position-lock + watchdog: a single position is analyzed at most once until its
  // position key (placement, turn, castling, ep) or analysis settings really change.
  // Prevents puzzle/lesson page animations and clock-only FEN churn from restarting
  // Stockfish forever before it can emit bestmove.
  var activePositionKey = "";
  var activeSettingsKey = "";
  var searchInFlight = false;
  var searchWatchdog = 0;
  // Live engine status shown in the hero (state / depth / kNPS) and mirrored in the popup.
  var engineBackend = "";
  var enginePhase = "idle";
  var engineDepth = 0;
  var engineTargetDepth = 0;
  var engineSeldepth = 0;
  var engineNps = 0;
  var engineNodes = 0;
  var engineTime = 0;
  var engineHashfull = 0;
  // Predicted opponent reply arrow: dashed, uses the active theme accent, own toggle.
  var showReply = true;
  // Lichess variants are detected but intentionally unsupported in the MVP.
  var variantKey = "";
  var variantBlocked = false;
  var variantBlockedAck = false;
  var lastLichessFenRead = 0;
  // Session statistics: one session per game URL, player moves = bottom side of the board.
  function sessionStorageKey() {
    return location.hostname + location.pathname;
  }
  function freshSessionStats(key) {
    return { key: key || sessionStorageKey(), moves: 0, accSum: 0, cplSum: 0, mistakes: 0, blunders: 0, result: "" };
  }
  var sessionStats = freshSessionStats();
  var pendingStatsMove = null;
  var sessionLoaded = false;
  var sessionTouched = false;
  var sessionStartChecked = false;
  function fenKey(fen) {
    return fen ? fen.split(" ").slice(0, 4).join(" ") : "";
  }
  function analysisSignature() {
    return fenKey(current) + "|" + [mode, depth, openingPref, studyFocus, urgentAutoMove() ? "fast" : "normal"].join("|");
  }
  var host = document.createElement("div");
  host.id = "chess-vision-assistant";
  host.style.cssText = "position:fixed;right:14px;top:70px;z-index:2147483646;max-width:calc(100vw - 20px)";
  const modeCardsHtml = Object.entries(MODES).map(([id, m]) => `<button class="mode-card" type="button" role="radio" data-set-mode="${id}" aria-checked="false" title="${m.description}"><span class="mc-top"><span class="mc-icon">${m.badge}</span><span class="mc-name">${m.label}</span></span><span class="mc-desc">${m.tagline}</span><span class="mc-rating" title="Recommended player rating range">Rating ${m.rating}</span><span class="mc-meta">Skill ${m.skill} \xB7 d${m.maxDepth} \xB7 ${m.time / 1000}s</span></button>`).join("");
  const modeOptionsHtml = Object.entries(MODES).map(([id, m]) => `<option value="${id}">${m.label}</option>`).join("");
  const focusCardsHtml = Object.entries(STUDY_FOCI).map(([id, f]) => `<button class="focus-card" type="button" role="radio" data-set-focus="${id}" aria-checked="false" title="${f.note}"><span class="fc-name">${f.label}</span><span class="fc-desc">${f.short}</span></button>`).join("");
  const focusOptionsHtml = Object.entries(STUDY_FOCI).map(([id, f]) => `<option value="${id}">${f.label}</option>`).join("");
  var shadow = host.attachShadow({ mode: "open" });
  shadow.innerHTML = `<style>
:host{
  color-scheme:dark;
  --bg:#10161c;--surface:#18212a;--surface-2:#212d38;--surface-3:#2a3845;
  --border:#334453;--line:#243340;--line-soft:#1c2833;
  --text:#e7edf1;--text-strong:#ffffff;--text-dim:#b9c7d1;
  --muted:#8698a5;--muted-2:#617380;--muted-3:#70838f;
  --accent:#ff7a59;--accent-2:#ffa184;--on-accent:#2b0d05;
  --source:#ff7a59;--dest:#fbbf24;--danger:#fbbf24;
  --arrow-2:#38bdf8;--arrow-3:#a78bfa;
  --input-bg:#1c2833;--deep-bg:#0a0f14;
  --btn-bg:#1a242e;--btn-bg-hover:#263542;--li-hover:#1f2c37;
  --primary-bg:#ff7a59;--primary-bg-hover:#ffa184;--primary-text:#2b0d05;
  --scroll-thumb:#334453;--scroll-track:#0a0f14;--shadow:rgba(0,0,0,.8);
  --avatar-bg:var(--bg);--avatar-bd:var(--border);
  --accent-soft:color-mix(in srgb, var(--accent) 13%, transparent);
  --accent-line:color-mix(in srgb, var(--accent) 42%, transparent);
}
:host([data-theme="deep-ocean"]){
  color-scheme:dark;
  --bg:#0b1620;--surface:#102230;--surface-2:#163041;--surface-3:#1c3a4d;
  --border:#234155;--line:#1a3142;--line-soft:#142838;
  --text:#dbe9ef;--text-strong:#f5fbfd;--text-dim:#b3c8d2;
  --muted:#7f9aaa;--muted-2:#5c7888;--muted-3:#688697;
  --accent:#2dd4bf;--accent-2:#5eead4;--on-accent:#042f2e;
  --source:#2dd4bf;--dest:#fb7185;--danger:#fb7185;
  --arrow-2:#38bdf8;--arrow-3:#fbbf24;
  --input-bg:#112838;--deep-bg:#081119;
  --btn-bg:#12293a;--btn-bg-hover:#1a3a4f;--li-hover:#132c3d;
  --primary-bg:#2dd4bf;--primary-bg-hover:#5eead4;--primary-text:#042f2e;
  --scroll-thumb:#234155;--scroll-track:#0b1620;--shadow:rgba(0,8,16,.8);
}
:host([data-theme="midnight"]){
  color-scheme:dark;
  --bg:#0a1225;--surface:#0f1c36;--surface-2:#152747;--surface-3:#1b3058;
  --border:#223a63;--line:#172b4c;--line-soft:#11213e;
  --text:#dbe7fb;--text-strong:#f4f9ff;--text-dim:#a8bcdc;
  --muted:#7389ad;--muted-2:#4f668c;--muted-3:#5c7399;
  --accent:#38bdf8;--accent-2:#7dd3fc;--on-accent:#062033;
  --source:#38bdf8;--dest:#fb7185;--danger:#f87171;
  --arrow-2:#a78bfa;--arrow-3:#fbbf24;
  --input-bg:#132341;--deep-bg:#070e1c;
  --btn-bg:#0e1c36;--btn-bg-hover:#172b4e;--li-hover:#122342;
  --primary-bg:#38bdf8;--primary-bg-hover:#7dd3fc;--primary-text:#052033;
  --scroll-thumb:#223a63;--scroll-track:#070e1c;--shadow:rgba(0,6,20,.85);
}
:host([data-theme="emerald"]){
  color-scheme:dark;
  --bg:#0b1712;--surface:#10231b;--surface-2:#173126;--surface-3:#1e3e30;
  --border:#234b39;--line:#183629;--line-soft:#122a20;
  --text:#dceee4;--text-strong:#f4fcf7;--text-dim:#b0cdbc;
  --muted:#7c9e8c;--muted-2:#587a68;--muted-3:#668a77;
  --accent:#34d399;--accent-2:#6ee7b7;--on-accent:#052e22;
  --source:#34d399;--dest:#fb7185;--danger:#f87171;
  --arrow-2:#38bdf8;--arrow-3:#fbbf24;
  --input-bg:#122b20;--deep-bg:#07110c;
  --btn-bg:#10261d;--btn-bg-hover:#1a3a2c;--li-hover:#142e23;
  --primary-bg:#34d399;--primary-bg-hover:#6ee7b7;--primary-text:#052e22;
  --scroll-thumb:#234b39;--scroll-track:#07110c;--shadow:rgba(0,10,6,.8);
}
:host([data-theme="violet"]){
  color-scheme:dark;
  --bg:#130e1e;--surface:#1c142c;--surface-2:#271b3d;--surface-3:#322350;
  --border:#3d2c5c;--line:#2a1f42;--line-soft:#211833;
  --text:#e9e1f7;--text-strong:#fbf8ff;--text-dim:#c2b4da;
  --muted:#9583b2;--muted-2:#6e5c8a;--muted-3:#7e6b9b;
  --accent:#a78bfa;--accent-2:#c4b5fd;--on-accent:#221046;
  --source:#a78bfa;--dest:#fb7185;--danger:#f87171;
  --arrow-2:#38bdf8;--arrow-3:#f472b6;
  --input-bg:#21173a;--deep-bg:#0c0815;
  --btn-bg:#1b1230;--btn-bg-hover:#2b1e49;--li-hover:#231a3c;
  --primary-bg:#a78bfa;--primary-bg-hover:#c4b5fd;--primary-text:#221046;
  --scroll-thumb:#3d2c5c;--scroll-track:#0c0815;--shadow:rgba(8,0,22,.85);
}
:host([data-theme="ember"]){
  color-scheme:dark;
  --bg:#17120d;--surface:#211a13;--surface-2:#2d2319;--surface-3:#392c1f;
  --border:#4b3a2a;--line:#34281d;--line-soft:#281e16;
  --text:#f0e6da;--text-strong:#fff8f0;--text-dim:#d0bda8;
  --muted:#a18b77;--muted-2:#776350;--muted-3:#8a7560;
  --accent:#fbbf24;--accent-2:#fcd34d;--on-accent:#2b1a03;
  --source:#fbbf24;--dest:#fb7185;--danger:#fb7185;
  --arrow-2:#38bdf8;--arrow-3:#fb7185;
  --input-bg:#281f16;--deep-bg:#0e0a06;
  --btn-bg:#201810;--btn-bg-hover:#32261a;--li-hover:#2a2017;
  --primary-bg:#fbbf24;--primary-bg-hover:#fcd34d;--primary-text:#2b1a03;
  --scroll-thumb:#4b3a2a;--scroll-track:#0e0a06;--shadow:rgba(0,0,0,.8);
}
:host([data-theme="mono"]){
  color-scheme:dark;
  --bg:#121416;--surface:#1a1d20;--surface-2:#24282c;--surface-3:#2e3338;
  --border:#3a4046;--line:#292e33;--line-soft:#202429;
  --text:#e6e9ec;--text-strong:#ffffff;--text-dim:#b9bfc6;
  --muted:#8b939c;--muted-2:#626b75;--muted-3:#737d87;
  --accent:#e2e8f0;--accent-2:#ffffff;--on-accent:#0f1113;
  --source:#e2e8f0;--dest:#fb7185;--danger:#f87171;
  --arrow-2:#7dd3fc;--arrow-3:#fcd34d;
  --input-bg:#1f2327;--deep-bg:#0b0d0f;
  --btn-bg:#1c2024;--btn-bg-hover:#2a2f35;--li-hover:#22262b;
  --primary-bg:#e2e8f0;--primary-bg-hover:#ffffff;--primary-text:#0f1113;
  --scroll-thumb:#3a4046;--scroll-track:#0b0d0f;--shadow:rgba(0,0,0,.8);
}
:host([data-theme="aurora"]){
  color-scheme:dark;
  --bg:#0b1024;--surface:#111a36;--surface-2:#19264b;--surface-3:#20305c;
  --border:#2c3d70;--line:#1d2b53;--line-soft:#151f3f;
  --text:#e2e9fb;--text-strong:#f7faff;--text-dim:#b4c0e0;
  --muted:#7f8fb8;--muted-2:#596a96;--muted-3:#6879a6;
  --accent:#5eead4;--accent-2:#c4b5fd;--on-accent:#052e2b;
  --source:#5eead4;--dest:#fb7185;--danger:#fb7185;
  --arrow-2:#a78bfa;--arrow-3:#f0abfc;
  --input-bg:#162247;--deep-bg:#070b1a;
  --btn-bg:#121d3d;--btn-bg-hover:#1d2e58;--li-hover:#16244a;
  --primary-bg:#5eead4;--primary-bg-hover:#99f6e4;--primary-text:#052e2b;
  --scroll-thumb:#2c3d70;--scroll-track:#070b1a;--shadow:rgba(0,4,20,.85);
}
:host([data-theme="frost"]){
  color-scheme:light;
  --bg:#f3f6fa;--surface:#ffffff;--surface-2:#eaf0f7;--surface-3:#dfe8f2;
  --border:#cdd8e5;--line:#dfe7f0;--line-soft:#e9eff5;
  --text:#1c2633;--text-strong:#0b1320;--text-dim:#435166;
  --muted:#64748b;--muted-2:#8493a8;--muted-3:#76869b;
  --accent:#0284c7;--accent-2:#0ea5e9;--on-accent:#ffffff;
  --source:#0284c7;--dest:#e11d48;--danger:#dc2626;
  --arrow-2:#7c3aed;--arrow-3:#d97706;
  --input-bg:#eef3f9;--deep-bg:#e4ecf5;
  --btn-bg:#eef3f9;--btn-bg-hover:#dfe8f3;--li-hover:#f0f5fa;
  --primary-bg:#0284c7;--primary-bg-hover:#0369a1;--primary-text:#ffffff;
  --scroll-thumb:#c2d0e0;--scroll-track:#eaf0f7;--shadow:rgba(15,35,60,.16);
  --avatar-bg:var(--bg);--avatar-bd:var(--border);
}
:host([data-theme="paper"]){
  color-scheme:light;
  --bg:#f6f2ea;--surface:#fffdf8;--surface-2:#efe8dc;--surface-3:#e6ddd0;
  --border:#d9cebd;--line:#e6dccd;--line-soft:#eee6da;
  --text:#2a251f;--text-strong:#17130f;--text-dim:#574d43;
  --muted:#7a6e60;--muted-2:#998c7c;--muted-3:#8c7f70;
  --accent:#0f766e;--accent-2:#14b8a6;--on-accent:#ffffff;
  --source:#0f766e;--dest:#e11d48;--danger:#dc2626;
  --arrow-2:#2563eb;--arrow-3:#d97706;
  --input-bg:#f1ebe1;--deep-bg:#e9e1d4;
  --btn-bg:#f1ebe1;--btn-bg-hover:#e6ddd0;--li-hover:#f5f0e7;
  --primary-bg:#0f766e;--primary-bg-hover:#115e59;--primary-text:#ffffff;
  --scroll-thumb:#cfc2b0;--scroll-track:#efe8dc;--shadow:rgba(60,40,20,.14);
  --avatar-bg:var(--bg);--avatar-bd:var(--border);
}
:host([data-theme="ruby"]){
  color-scheme:dark;
  --bg:#1a0b10;--surface:#251017;--surface-2:#321620;--surface-3:#3f1c29;
  --border:#5a2a3a;--line:#3c1c27;--line-soft:#2c141c;
  --text:#f5e4e9;--text-strong:#fff7f9;--text-dim:#d6b5c0;
  --muted:#a98290;--muted-2:#7d5b68;--muted-3:#8e6a78;
  --accent:#f43f5e;--accent-2:#fb7185;--on-accent:#2b0610;
  --source:#f43f5e;--dest:#fbbf24;--danger:#fbbf24;
  --arrow-2:#38bdf8;--arrow-3:#fbbf24;
  --input-bg:#2a121b;--deep-bg:#10060a;
  --btn-bg:#241017;--btn-bg-hover:#3a1a26;--li-hover:#2c141d;
  --primary-bg:#f43f5e;--primary-bg-hover:#fb7185;--primary-text:#2b0610;
  --scroll-thumb:#5a2a3a;--scroll-track:#10060a;--shadow:rgba(16,0,6,.82);
  --avatar-bg:var(--bg);--avatar-bd:var(--border);
}
:host([data-theme="sage"]){
  color-scheme:light;
  --bg:#f1f6f0;--surface:#fbfdf9;--surface-2:#e5eee2;--surface-3:#d7e5d3;
  --border:#c2d5be;--line:#d9e6d5;--line-soft:#e6efe3;
  --text:#1c2a1d;--text-strong:#0c170e;--text-dim:#435845;
  --muted:#627966;--muted-2:#849888;--muted-3:#768b7a;
  --accent:#2e7d4f;--accent-2:#3f9d68;--on-accent:#ffffff;
  --source:#2e7d4f;--dest:#b91c1c;--danger:#b91c1c;
  --arrow-2:#2563eb;--arrow-3:#c2410c;
  --input-bg:#edf4eb;--deep-bg:#e3ede0;
  --btn-bg:#edf4eb;--btn-bg-hover:#dbe8d7;--li-hover:#eff5ed;
  --primary-bg:#2e7d4f;--primary-bg-hover:#256a42;--primary-text:#ffffff;
  --scroll-thumb:#b9cfb4;--scroll-track:#e5eee2;--shadow:rgba(20,50,25,.15);
  --avatar-bg:var(--bg);--avatar-bd:var(--border);
}
:host([data-theme="sakura"]){
  color-scheme:light;
  --bg:#fdf2f6;--surface:#fffafc;--surface-2:#fbe4ee;--surface-3:#f6d5e3;
  --border:#e8b9cf;--line:#f0cfde;--line-soft:#f7e2ec;
  --text:#3a1b29;--text-strong:#23101a;--text-dim:#674556;
  --muted:#8a6274;--muted-2:#ab8798;--muted-3:#9b7587;
  --accent:#c2255c;--accent-2:#e64980;--on-accent:#ffffff;
  --source:#c2255c;--dest:#1d4ed8;--danger:#be123c;
  --arrow-2:#2563eb;--arrow-3:#b45309;
  --input-bg:#fbe9f1;--deep-bg:#f4dce8;
  --btn-bg:#fbe9f1;--btn-bg-hover:#f6d5e3;--li-hover:#fdf0f5;
  --primary-bg:#c2255c;--primary-bg-hover:#a61e4d;--primary-text:#ffffff;
  --scroll-thumb:#e0b1c6;--scroll-track:#fbe4ee;--shadow:rgba(90,20,50,.14);
  --avatar-bg:var(--bg);--avatar-bd:var(--border);
}
:host([data-theme="lavender"]){
  color-scheme:light;
  --bg:#f5f2fc;--surface:#fcfaff;--surface-2:#ebe4f8;--surface-3:#ded3f2;
  --border:#c9b8e8;--line:#ddd0f0;--line-soft:#e9e0f7;
  --text:#251b38;--text-strong:#140d24;--text-dim:#51406e;
  --muted:#76658f;--muted-2:#9a8bb0;--muted-3:#8979a2;
  --accent:#6d28d9;--accent-2:#8b5cf6;--on-accent:#ffffff;
  --source:#6d28d9;--dest:#be123c;--danger:#be123c;
  --arrow-2:#2563eb;--arrow-3:#b45309;
  --input-bg:#eee7fa;--deep-bg:#e3d9f4;
  --btn-bg:#eee7fa;--btn-bg-hover:#ded3f2;--li-hover:#f7f3fd;
  --primary-bg:#6d28d9;--primary-bg-hover:#5b21b6;--primary-text:#ffffff;
  --scroll-thumb:#c9b6e6;--scroll-track:#ebe4f8;--shadow:rgba(50,25,100,.14);
  --avatar-bg:var(--bg);--avatar-bd:var(--border);
}
:host([data-theme="sand"]){
  color-scheme:light;
  --bg:#f8f1e3;--surface:#fffbf2;--surface-2:#f0e4cd;--surface-3:#e7d6b8;
  --border:#d7c09a;--line:#e7d6b8;--line-soft:#f0e4cd;
  --text:#332716;--text-strong:#1e160a;--text-dim:#60503a;
  --muted:#85725a;--muted-2:#a89780;--muted-3:#97856e;
  --accent:#9a5b13;--accent-2:#c98a2e;--on-accent:#ffffff;
  --source:#9a5b13;--dest:#b91c1c;--danger:#b91c1c;
  --arrow-2:#1d4ed8;--arrow-3:#0f766e;
  --input-bg:#f3e8d4;--deep-bg:#ecdfc8;
  --btn-bg:#f3e8d4;--btn-bg-hover:#e7d6b8;--li-hover:#faf4e9;
  --primary-bg:#9a5b13;--primary-bg-hover:#7f4a0e;--primary-text:#ffffff;
  --scroll-thumb:#d2bc98;--scroll-track:#f0e4cd;--shadow:rgba(70,45,10,.15);
  --avatar-bg:var(--bg);--avatar-bd:var(--border);
}
:host([data-theme="onyx"]){
  color-scheme:dark;
  --bg:#0c0c0e;--surface:#141417;--surface-2:#1d1d22;--surface-3:#28282e;
  --border:#3a3a43;--line:#29292f;--line-soft:#1e1e23;
  --text:#ece9df;--text-strong:#fffdf5;--text-dim:#c4beae;
  --muted:#958e7d;--muted-2:#6d6759;--muted-3:#7e7868;
  --accent:#e2b93b;--accent-2:#f0cf6b;--on-accent:#241b03;
  --source:#e2b93b;--dest:#fb7185;--danger:#fb7185;
  --arrow-2:#60a5fa;--arrow-3:#c084fc;
  --input-bg:#1a1a1f;--deep-bg:#070709;
  --btn-bg:#17171b;--btn-bg-hover:#25252b;--li-hover:#1d1d22;
  --primary-bg:#e2b93b;--primary-bg-hover:#f0cf6b;--primary-text:#241b03;
  --scroll-thumb:#3a3a43;--scroll-track:#070709;--shadow:rgba(0,0,0,.88);
  --avatar-bg:var(--bg);--avatar-bd:var(--border);
}
:host([data-theme="synthwave"]){
  color-scheme:dark;
  --bg:#120820;--surface:#1b0d30;--surface-2:#271344;--surface-3:#341a58;
  --border:#4c2a7a;--line:#32205a;--line-soft:#251746;
  --text:#f0e4ff;--text-strong:#fdf8ff;--text-dim:#c6b1e4;
  --muted:#9a82bc;--muted-2:#6f5892;--muted-3:#816aaa;
  --accent:#ff4fa3;--accent-2:#ff7cc0;--on-accent:#2a0418;
  --source:#ff4fa3;--dest:#22d3ee;--danger:#fb7185;
  --arrow-2:#22d3ee;--arrow-3:#facc15;
  --input-bg:#24123e;--deep-bg:#0b0514;
  --btn-bg:#1d0e33;--btn-bg-hover:#2f1752;--li-hover:#251440;
  --primary-bg:#ff4fa3;--primary-bg-hover:#ff7cc0;--primary-text:#2a0418;
  --scroll-thumb:#4c2a7a;--scroll-track:#0b0514;--shadow:rgba(5,0,15,.88);
  --avatar-bg:var(--bg);--avatar-bd:var(--border);
}
:host([data-theme="olive"]){
  color-scheme:dark;
  --bg:#12150c;--surface:#1a1f12;--surface-2:#242b19;--surface-3:#2f3821;
  --border:#435031;--line:#2d3620;--line-soft:#222a17;
  --text:#e9eedb;--text-strong:#f9fcef;--text-dim:#bcc8a4;
  --muted:#909e78;--muted-2:#697653;--muted-3:#798764;
  --accent:#b5c76a;--accent-2:#cddc8a;--on-accent:#1a2108;
  --source:#b5c76a;--dest:#fb7185;--danger:#fb7185;
  --arrow-2:#38bdf8;--arrow-3:#fbbf24;
  --input-bg:#202817;--deep-bg:#090c05;
  --btn-bg:#1b2112;--btn-bg-hover:#2c3720;--li-hover:#232b19;
  --primary-bg:#b5c76a;--primary-bg-hover:#cddc8a;--primary-text:#1a2108;
  --scroll-thumb:#435031;--scroll-track:#090c05;--shadow:rgba(5,10,0,.85);
  --avatar-bg:var(--bg);--avatar-bd:var(--border);
}
:host([data-theme="cobalt"]){
  color-scheme:dark;
  --bg:#0b1230;--surface:#111b46;--surface-2:#18265c;--surface-3:#203173;
  --border:#31468f;--line:#213471;--line-soft:#16255a;
  --text:#e0e8ff;--text-strong:#f6f9ff;--text-dim:#b2c0e8;
  --muted:#7e8fc0;--muted-2:#586a9d;--muted-3:#687aad;
  --accent:#6d8bff;--accent-2:#9bb0ff;--on-accent:#071033;
  --source:#6d8bff;--dest:#fbbf24;--danger:#fb7185;
  --arrow-2:#22d3ee;--arrow-3:#fbbf24;
  --input-bg:#172559;--deep-bg:#070c20;
  --btn-bg:#101a42;--btn-bg-hover:#1e2f69;--li-hover:#17265a;
  --primary-bg:#6d8bff;--primary-bg-hover:#9bb0ff;--primary-text:#071033;
  --scroll-thumb:#31468f;--scroll-track:#070c20;--shadow:rgba(0,5,30,.86);
  --avatar-bg:var(--bg);--avatar-bd:var(--border);
}
:host([data-theme="dusk"]){
  color-scheme:dark;
  --bg:#1a1022;--surface:#24162f;--surface-2:#321f40;--surface-3:#402952;
  --border:#5d3f72;--line:#3c274d;--line-soft:#2d1c3a;
  --text:#f1e5fa;--text-strong:#fdf7ff;--text-dim:#d1b8e3;
  --muted:#a88bbd;--muted-2:#7a5f90;--muted-3:#8c70a2;
  --accent:#ff8c42;--accent-2:#ffb07a;--on-accent:#2b1203;
  --source:#ff8c42;--dest:#38bdf8;--danger:#fb7185;
  --arrow-2:#38bdf8;--arrow-3:#f472b6;
  --input-bg:#2e1c3c;--deep-bg:#100816;
  --btn-bg:#261730;--btn-bg-hover:#3a2349;--li-hover:#30203d;
  --primary-bg:#ff8c42;--primary-bg-hover:#ffb07a;--primary-text:#2b1203;
  --scroll-thumb:#5d3f72;--scroll-track:#100816;--shadow:rgba(10,0,20,.86);
  --avatar-bg:var(--bg);--avatar-bd:var(--border);
}
*{box-sizing:border-box}
*::before,*::after{box-sizing:border-box}
section{width:320px;max-width:calc(100vw - 20px);max-height:calc(100vh - 90px);display:flex;flex-direction:column;background:var(--bg);color:var(--text);border:1px solid var(--border);border-radius:18px;overflow:hidden;box-shadow:0 24px 60px var(--shadow);font:13.5px/1.45 Inter,"Segoe UI",system-ui,sans-serif;letter-spacing:normal;animation:fadeUp .18s ease}
[hidden]{display:none!important}
button{font-family:inherit}
:focus-visible{outline:2px solid var(--accent);outline-offset:1px}

/* HEADER */
.pf-head{
  flex:0 0 auto;display:flex;align-items:center;justify-content:space-between;gap:10px;
  padding:13px 14px 12px;border-bottom:1px solid var(--line);
  background:linear-gradient(180deg,color-mix(in srgb,var(--accent) 5%,var(--bg)),var(--bg));
  cursor:grab;user-select:none;
}
.pf-head-left{display:flex;align-items:center;gap:9px;min-width:0}
.pf-avatar,.avatar{
  width:30px;height:30px;flex:0 0 auto;border-radius:9px;overflow:hidden;
  display:flex;align-items:center;justify-content:center;
  background:var(--avatar-bg);border:1px solid var(--avatar-bd);
}
.pf-avatar img,.avatar svg{width:27px;height:27px;display:block}
.pf-hd-text{display:flex;flex-direction:column;gap:2px;min-width:0}
.pf-name{font-size:16px;font-weight:750;letter-spacing:-.35px;line-height:1;color:var(--text-strong)}
.pf-sub{font-size:11px;line-height:1.1;color:var(--muted)}
.pf-sub b{color:var(--text-dim);font-weight:650}
.pf-head-actions{display:flex;align-items:center;gap:2px;flex:0 0 auto}
.icon-btn{
  width:28px;height:28px;padding:0;display:inline-flex;align-items:center;justify-content:center;
  border:1px solid transparent;border-radius:9px;background:transparent;color:var(--muted);
  cursor:pointer;transition:background .12s,color .12s,border-color .12s;
}
.icon-btn:hover{background:var(--surface-2);color:var(--text-strong)}
.icon-btn.armed{background:var(--accent-soft);border-color:var(--accent-line);color:var(--accent)}
.icon-btn svg{width:16px;height:16px;display:block}

/* MAIN COLUMN */
.pf-main{flex:1 1 auto;min-height:0;display:flex;flex-direction:column;gap:9px;padding:11px 14px 0}

/* HERO */
.hero-card{
  flex:0 0 auto;position:relative;overflow:hidden;
  background:var(--surface);border:1px solid var(--border);border-radius:14px;padding:11px 12px;
}
.hero-top{
  display:flex;align-items:center;gap:6px;min-width:0;
  font:700 10px/1.2 Inter,"Segoe UI",sans-serif;letter-spacing:.55px;text-transform:uppercase;color:var(--muted);
}
.status-dot{width:6px;height:6px;border-radius:50%;flex:0 0 auto;background:var(--accent);box-shadow:0 0 0 3px var(--accent-soft)}
#status{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.move-num{font-size:52px;font-weight:800;letter-spacing:-2px;color:var(--accent);line-height:1;min-height:56px}
.hero-meta{display:flex;align-items:center;gap:8px;min-height:20px}
#turn{font-size:11px;line-height:1.2;color:var(--muted);min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#move-score{
  margin-left:auto;padding:2px 8px;border-radius:999px;white-space:nowrap;
  background:var(--accent-soft);color:var(--accent);font:750 11px/1.5 Inter,"Segoe UI",sans-serif;
}
#move-score:empty{display:none}
#evalbar{height:4px;margin-top:8px;border-radius:999px;background:var(--line);position:relative;overflow:hidden}
#evalfill{position:absolute;right:0;top:0;height:100%;width:62%;border-radius:999px;background:linear-gradient(90deg,var(--accent),var(--accent-2));transition:width .4s ease}
#action{margin-top:8px;padding-top:8px;border-top:1px solid var(--line);font-size:11.5px;line-height:1.5;color:var(--text-dim)}
#action:empty{display:none}
#tactic{margin-top:6px;font-size:10.5px;line-height:1.45;color:var(--muted)}
#tactic:empty{display:none}
#tactic.found{color:var(--accent)}
#promotion{margin-top:7px;padding:6px 8px;border-radius:8px;background:var(--accent-soft);color:var(--accent);font-size:11px;font-weight:650;line-height:1.4}

/* QUICK ACTIONS */
.quick-grid{flex:0 0 auto;display:grid;grid-template-columns:1fr 1fr;gap:6px}
.quick-btn{
  height:34px;padding:0 8px;display:flex;align-items:center;justify-content:center;gap:6px;
  border:1px solid var(--border);border-radius:10px;background:var(--surface);color:var(--text-dim);
  font:650 11px/1 Inter,"Segoe UI",sans-serif;letter-spacing:.1px;white-space:nowrap;cursor:pointer;
  transition:background .12s,border-color .12s,color .12s;
}
.quick-btn:hover{background:var(--surface-2);color:var(--text-strong)}
.quick-btn.toggle::before{content:"";width:6px;height:6px;border-radius:50%;flex:0 0 auto;background:var(--muted-3);transition:background .12s,box-shadow .12s}
.quick-btn.toggle.on{background:var(--accent-soft);border-color:var(--accent-line);color:var(--accent)}
.quick-btn.toggle.on::before{background:var(--accent);box-shadow:0 0 0 3px color-mix(in srgb,var(--accent) 16%,transparent)}
.quick-btn.primary{background:var(--primary-bg);border-color:transparent;color:var(--primary-text);font-weight:750}
.quick-btn.primary:hover{background:var(--primary-bg-hover);color:var(--primary-text)}

/* TABS */
.tabs{
  flex:0 0 auto;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:2px;padding:3px;
  background:var(--surface);border:1px solid var(--border);border-radius:12px;
}
.tab-btn{
  height:30px;padding:0 2px;display:flex;align-items:center;justify-content:center;gap:4px;
  border:0;border-radius:9px;background:transparent;color:var(--muted);
  font:650 10.5px/1 Inter,"Segoe UI",sans-serif;white-space:nowrap;cursor:pointer;min-width:0;overflow:hidden;text-overflow:ellipsis;
  transition:background .12s,color .12s;
}
.tab-btn svg{width:12px;height:12px;flex:0 0 auto}
.tab-btn span{overflow:hidden;text-overflow:ellipsis}
.tab-btn:hover{background:var(--surface-2);color:var(--text-strong)}
.tab-btn.active{background:var(--accent-soft);color:var(--accent);box-shadow:inset 0 0 0 1px var(--accent-line)}

/* TAB VIEW */
.tab-view{
  flex:1 1 auto;min-height:0;overflow-y:auto;overflow-x:hidden;padding:1px 1px 14px;
  scrollbar-width:thin;scrollbar-color:var(--scroll-thumb) transparent;scrollbar-gutter:stable;
}
.tab-view::-webkit-scrollbar{width:6px}
.tab-view::-webkit-scrollbar-thumb{background:var(--scroll-thumb);border-radius:999px}
.tab-view::-webkit-scrollbar-track{background:transparent}
.tab-panel[hidden]{display:none}

.board-state{display:flex;align-items:flex-start;gap:6px;margin:8px 2px 0;font-size:10.5px;line-height:1.4;color:var(--muted)}
.board-state::before{content:"";width:5px;height:5px;border-radius:50%;flex:0 0 auto;margin-top:4px;background:var(--accent)}

.group-label{
  display:flex;align-items:center;justify-content:space-between;gap:8px;
  margin:12px 2px 6px;font:700 9.5px/1 Inter,"Segoe UI",sans-serif;
  letter-spacing:.85px;text-transform:uppercase;color:var(--muted-2);
  cursor:pointer;-webkit-user-select:none;user-select:none;border-radius:6px;
}
.group-label:hover{color:var(--muted)}
.group-label:focus-visible{outline:2px solid var(--accent-line);outline-offset:2px}
.group-label .gl-title{flex:1 1 auto;min-width:0}
.group-label .gl-right{letter-spacing:0;text-transform:none;font-weight:600;font-size:10px;color:var(--muted)}
.group-label .gl-chev{flex:0 0 auto;margin-left:2px;font-style:normal;font-size:9px;line-height:1;color:var(--muted-2);transition:transform .16s ease;display:inline-block}
.group-label.collapsed .gl-chev{transform:rotate(-90deg)}
.cat-hidden{display:none !important}
.card{background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:1px 10px}

/* ROWS + CONTROLS */
.row{
  display:flex;align-items:center;justify-content:space-between;gap:10px;
  min-height:38px;padding:8px 0;border-bottom:1px solid var(--line-soft);
  font-size:12px;color:var(--text-dim);
}
.row:last-child{border-bottom:none}
.row > span:first-child{min-width:0}
.row-sub{font-size:11px;line-height:1.35}
.row-controls{display:flex;align-items:center;gap:7px;min-width:0}
.row select{max-width:150px}

select,input[type=number],input[type=text]{
  height:28px;min-width:0;padding:0 24px 0 8px;
  font:600 11.5px/1.2 Inter,"Segoe UI",sans-serif;color:var(--text);
  background-color:var(--input-bg);border:1px solid var(--border);border-radius:8px;
  cursor:pointer;-webkit-appearance:none;appearance:none;transition:border-color .12s;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6' viewBox='0 0 10 6'%3E%3Cpath d='M1 1l4 4 4-4' fill='none' stroke='%238b9aa6' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
  background-repeat:no-repeat;background-position:right 8px center;background-size:10px 6px;
}
select:hover,input[type=number]:hover{border-color:var(--muted-2)}
select:focus,input[type=number]:focus{outline:none;border-color:var(--accent);box-shadow:0 0 0 2px var(--accent-soft)}
input[type=number]{width:58px;padding:0 6px;text-align:center;background-image:none;cursor:text}

input[type=checkbox].sw{
  -webkit-appearance:none;appearance:none;flex:0 0 auto;position:relative;
  width:30px;height:18px;margin:0;border-radius:999px;border:1px solid var(--border);
  background:var(--surface-2);cursor:pointer;transition:background .15s,border-color .15s;
}
input[type=checkbox].sw::after{
  content:"";position:absolute;top:2px;left:2px;width:12px;height:12px;border-radius:50%;
  background:var(--muted);transition:left .15s,background .15s;
}
input[type=checkbox].sw:checked{background:var(--accent);border-color:var(--accent)}
input[type=checkbox].sw:checked::after{left:14px;background:var(--on-accent)}

input[type=color]{
  -webkit-appearance:none;appearance:none;width:34px;height:26px;padding:0;
  border:1px solid var(--border);border-radius:8px;background:var(--input-bg);cursor:pointer;
}
input[type=color]::-webkit-color-swatch-wrapper{padding:2px}
input[type=color]::-webkit-color-swatch{border:none;border-radius:5px}
.mini-btn{
  height:26px;padding:0 9px;border:1px solid var(--border);border-radius:8px;
  background:var(--btn-bg);color:var(--muted);font:650 10px/1 Inter,"Segoe UI",sans-serif;
  cursor:pointer;transition:color .12s,border-color .12s,background .12s;
}
.mini-btn:hover{color:var(--text-strong);border-color:var(--accent-line);background:var(--btn-bg-hover)}

/* OPENING */
.opening-grid{display:grid;grid-template-columns:1fr 1fr;gap:6px;padding:8px 0 3px}
.opening-grid.one-col{grid-template-columns:1fr}
.opening-col{display:flex;flex-direction:column;gap:5px;min-width:0}
.opening-col.collapsed select{display:none}
.opening-head{
  height:28px;padding:0 8px;display:flex;align-items:center;justify-content:space-between;gap:6px;
  border:1px solid var(--border);border-radius:8px;background:var(--input-bg);color:var(--text-dim);
  font:650 10.5px/1 Inter,"Segoe UI",sans-serif;text-align:left;cursor:pointer;
  transition:border-color .12s,color .12s,background .12s;
}
.opening-head:hover{color:var(--text-strong);border-color:var(--muted-2)}
.opening-head.active{color:var(--accent);border-color:var(--accent-line);background:var(--accent-soft)}
.opening-col select{width:100%;max-width:100%;height:27px;padding:0 22px 0 7px;font-size:10.5px;background-position:right 6px center}

.hint{font-size:10.5px;line-height:1.5;color:var(--muted-2);padding:0 2px}
.card .hint{padding:0 0 8px}
.opening-grid + .hint{margin-top:5px;padding-top:6px;border-top:1px solid var(--line-soft)}
.tab-panel > .card + .hint{margin-top:5px}

/* CONTINUATION */
details.coach{margin-top:12px;background:var(--surface);border:1px solid var(--border);border-radius:12px;overflow:hidden}
details.coach summary{
  list-style:none;cursor:pointer;user-select:none;padding:10px 12px;
  display:flex;align-items:center;justify-content:space-between;
  font:650 11.5px/1.2 Inter,"Segoe UI",sans-serif;color:var(--text-dim);transition:color .12s;
}
details.coach summary::-webkit-details-marker{display:none}
details.coach summary::after{content:"+";font-size:16px;font-weight:500;line-height:1;color:var(--muted-2)}
details.coach[open] summary::after{content:"−"}
details.coach summary:hover{color:var(--text-strong)}
.det-body{padding:2px 12px 10px;border-top:1px solid var(--line-soft);font-size:11.5px;line-height:1.55;color:var(--text-dim)}
.det-body .row{padding:8px 0;border-bottom:1px solid var(--line-soft)}
.det-body p{margin:6px 0;color:var(--muted)}
.det-body ul{list-style:none;margin:4px 0;padding:0}
.det-body li{display:flex;gap:7px;padding:3px 0;font-size:11px;color:var(--muted)}
.det-body li::before{content:"";width:4px;height:4px;border-radius:50%;flex:0 0 auto;margin-top:5px;background:var(--accent)}

/* LEGEND + DRAG SPEED + STREAM */
.legend{display:flex;align-items:center;flex-wrap:wrap;gap:5px 13px;padding:9px 0 8px;font-size:10.5px;color:var(--muted)}
.legend span{display:flex;align-items:center;gap:5px}
.leg-dot{width:7px;height:7px;border-radius:50%;flex:0 0 auto}
.seg{display:inline-flex;align-items:center;gap:2px;padding:2px;border:1px solid var(--border);border-radius:8px;background:var(--input-bg)}
.seg button{width:27px;height:22px;padding:0;display:flex;align-items:center;justify-content:center;border:0;border-radius:6px;background:transparent;color:var(--muted);font:700 11px/1 Inter,"Segoe UI",sans-serif;cursor:pointer;transition:background .12s,color .12s}
.seg button:hover:not(:disabled){background:var(--btn-bg-hover);color:var(--text-strong)}
.seg button.active{background:var(--accent);color:var(--on-accent)}
.seg button:disabled{opacity:.4;cursor:not-allowed}

.row.stack{display:block;padding:9px 0}
.row-line{display:flex;align-items:center;justify-content:space-between;gap:8px}
.row-val{font:650 11px/1 Inter,"Segoe UI",sans-serif;color:var(--accent)}
.row.stack .row-controls{width:100%;margin-top:8px}
.row.stack select{flex:0 0 auto;max-width:96px}
input[type=range]{flex:1 1 auto;min-width:0;height:16px;accent-color:var(--accent);cursor:pointer}
input[type=range]:disabled{opacity:.45;cursor:not-allowed}

.stream-card{background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:11px 10px 10px}
.stream-info{display:flex;align-items:flex-start;gap:9px}
.stream-ico{width:30px;height:30px;flex:0 0 auto;border-radius:9px;background:var(--surface-2);color:var(--text-dim);display:flex;align-items:center;justify-content:center}
.stream-ico svg{width:16px;height:16px;display:block}
.stream-title{font:650 12px/1.2 Inter,"Segoe UI",sans-serif;color:var(--text-strong)}
.stream-desc{margin-top:3px;font-size:10.5px;line-height:1.5;color:var(--muted)}
.stream-btn{
  margin-top:9px;width:100%;height:34px;padding:0 10px;display:flex;align-items:center;justify-content:space-between;gap:8px;
  border:1px solid var(--border);border-radius:10px;background:var(--btn-bg);color:var(--text-dim);
  font:650 11px/1 Inter,"Segoe UI",sans-serif;cursor:pointer;
  transition:background .12s,border-color .12s,color .12s;
}
.stream-btn:hover{background:var(--btn-bg-hover);color:var(--text-strong);border-color:var(--accent-line)}
.stream-btn.on{background:var(--accent-soft);border-color:var(--accent-line);color:var(--accent)}
kbd{
  display:inline-flex;align-items:center;justify-content:center;min-width:20px;height:19px;padding:0 5px;
  border:1px solid var(--border);border-radius:5px;background:var(--surface-2);color:var(--muted);
  font:650 9.5px/1 Inter,"Segoe UI",sans-serif;box-shadow:0 1px 0 var(--border);
}
.stream-btn kbd{background:var(--bg);box-shadow:none}

/* MODE + FOCUS CARDS */
.mode-grid{display:grid;grid-template-columns:1fr 1fr;gap:6px}
.error-rate-card{margin-top:8px;padding:9px 10px 8px;border:1px solid var(--line-soft);border-radius:12px;background:var(--surface-2)}
.er-head{display:flex;align-items:center;justify-content:space-between;gap:8px;font:750 11px/1.2 Inter,"Segoe UI",sans-serif;color:var(--text-dim)}
.er-head b{font:850 12px/1 Inter,"Segoe UI",sans-serif;color:var(--accent);font-variant-numeric:tabular-nums}
.er-controls{display:flex;align-items:center;gap:8px;margin-top:7px}
.er-step{width:24px;height:24px;flex:0 0 auto;border-radius:8px;border:1px solid var(--border);background:var(--surface-3);color:var(--text-strong);font:850 15px/1 Inter,"Segoe UI",sans-serif;cursor:pointer;padding:0}
.er-step:hover{border-color:var(--accent-line);color:var(--accent)}
.er-controls input[type=range]{flex:1 1 auto}
.er-hint{margin:6px 0 0;font-size:10px;line-height:1.35;color:var(--muted)}
.mode-card{
  display:flex;flex-direction:column;gap:3px;min-width:0;padding:8px 9px;text-align:left;cursor:pointer;
  border:1px solid var(--border);border-radius:11px;background:var(--surface);color:var(--text-dim);
  transition:border-color .12s,background .12s,transform .1s;
}
.mode-card:hover{border-color:var(--muted-2)}
.mode-card:active{transform:scale(.985)}
.mode-card.active{border-color:var(--accent);background:var(--accent-soft)}
.mode-card:last-child:nth-child(odd){grid-column:1/-1}
.mc-top{display:flex;align-items:center;gap:6px;min-width:0}
.mc-icon{
  width:20px;height:20px;flex:0 0 auto;border-radius:6px;display:inline-flex;align-items:center;justify-content:center;
  font:800 10px/1 Inter,"Segoe UI",sans-serif;background:var(--surface-2);color:var(--muted);border:1px solid var(--border);
}
.mode-card.active .mc-icon{background:var(--accent);color:var(--on-accent);border-color:var(--accent)}
.mc-name{font:700 11.5px/1.1 Inter,"Segoe UI",sans-serif;color:var(--text-strong);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mc-desc{font-size:10px;line-height:1.35;color:var(--muted)}
.mc-rating{align-self:flex-start;font:700 9px/1.2 Inter,"Segoe UI",sans-serif;letter-spacing:.2px;color:var(--text-dim);background:var(--surface-2);border:1px solid var(--border);border-radius:6px;padding:2px 6px;margin-top:1px;white-space:nowrap}
.mode-card.active .mc-rating{color:var(--accent);border-color:var(--accent-line);background:var(--accent-soft)}
.mc-meta{font:600 9px/1.2 Inter,"Segoe UI",sans-serif;letter-spacing:.1px;color:var(--muted-2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mode-card.active .mc-meta{color:var(--accent)}
.focus-grid{display:grid;grid-template-columns:1fr 1fr;gap:6px}
.focus-card{
  display:flex;flex-direction:column;gap:2px;min-width:0;padding:7px 9px;text-align:left;cursor:pointer;
  border:1px solid var(--border);border-radius:10px;background:var(--surface);color:var(--text-dim);
  transition:border-color .12s,background .12s,transform .1s;
}
.focus-card:hover{border-color:var(--muted-2)}
.focus-card:active{transform:scale(.985)}
.focus-card.active{border-color:var(--accent);background:var(--accent-soft)}
.focus-card:last-child:nth-child(odd){grid-column:1/-1}
.fc-name{font:700 11px/1.15 Inter,"Segoe UI",sans-serif;color:var(--text-strong);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.focus-card.active .fc-name{color:var(--accent)}
.fc-desc{font-size:9.5px;line-height:1.3;color:var(--muted)}

/* STYLE TAB */
.theme-filter{display:flex;gap:5px;margin:0 0 7px}
.theme-filter-btn{
  flex:1;height:24px;padding:0 6px;border:1px solid var(--border);border-radius:8px;cursor:pointer;
  background:var(--surface);color:var(--muted);font:650 10px/1 Inter,"Segoe UI",sans-serif;
  transition:border-color .12s,background .12s,color .12s;
}
.theme-filter-btn:hover{border-color:var(--muted-2);color:var(--text-strong)}
.theme-filter-btn.active{border-color:var(--accent);background:var(--accent-soft);color:var(--accent)}
.theme-grid{display:grid;grid-template-columns:1fr 1fr;gap:7px}
.theme-card{
  display:flex;flex-direction:column;gap:6px;padding:6px;text-align:left;cursor:pointer;
  border:1px solid var(--border);border-radius:11px;background:var(--surface);
  transition:border-color .12s,background .12s,transform .1s;
}
.theme-card:hover{border-color:var(--muted-2)}
.theme-card:active{transform:scale(.985)}
.theme-card.active{border-color:var(--accent);background:var(--accent-soft)}
.tc-swatch{height:25px;border-radius:7px;display:flex;align-items:center;gap:5px;padding:0 7px;border:1px solid rgba(128,128,128,.22)}
.tc-swatch i{display:block;width:32px;height:8px;border-radius:999px}
.tc-swatch b{display:block;width:8px;height:8px;border-radius:50%;margin-left:auto}
.tc-name{display:flex;align-items:center;justify-content:space-between;gap:4px;padding:0 1px;font:650 10.5px/1.1 Inter,"Segoe UI",sans-serif;color:var(--text-dim)}
.theme-card.active .tc-name{color:var(--text-strong)}
.tc-check{width:12px;height:12px;flex:0 0 auto;border-radius:50%;border:1px solid var(--border);display:inline-flex;align-items:center;justify-content:center;color:transparent}
.theme-card.active .tc-check{background:var(--accent);border-color:var(--accent);color:var(--on-accent)}
.tc-check svg{width:8px;height:8px;display:block}

/* ABOUT TAB */
.about-card{display:flex;align-items:center;gap:11px;padding:11px 12px;background:var(--surface);border:1px solid var(--border);border-radius:12px}
.about-logo{width:42px;height:42px;flex:0 0 auto;border-radius:12px;background:var(--avatar-bg);border:1px solid var(--avatar-bd);display:flex;align-items:center;justify-content:center}
.about-logo img{width:36px;height:36px;display:block}
.about-title{font-size:15px;font-weight:750;letter-spacing:-.3px;line-height:1.1;color:var(--text-strong)}
.about-ver{display:inline-block;margin-left:6px;padding:2px 6px;border-radius:999px;background:var(--accent-soft);color:var(--accent);font:700 9.5px/1.3 Inter,"Segoe UI",sans-serif;letter-spacing:.2px;vertical-align:2px}
.about-tag{margin-top:3px;font-size:10.5px;line-height:1.4;color:var(--muted)}
.kv{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:8px 0;border-bottom:1px solid var(--line-soft);font-size:11.5px;color:var(--text-dim)}
.kv:last-child{border-bottom:none}
.kv .keys{display:flex;align-items:center;gap:4px;flex:0 0 auto}
.kv .keys em{font-style:normal;color:var(--muted-2);font-size:10px}
.credits{padding:1px 0 0;font-size:10.5px;line-height:1.7;color:var(--muted-2)}
.credits b{color:var(--muted);font-weight:600}
.pf-foot{padding:10px 0 0;text-align:center;font-size:10px;line-height:1.5;color:var(--muted-2)}

@keyframes fadeUp{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:translateY(0)}}
.pf-head.dragging{cursor:grabbing}
#collapse svg{transition:transform .15s}
#collapse.collapsed svg{transform:rotate(-90deg)}
.about-logo svg{width:36px;height:36px;display:block}
textarea{width:100%;height:52px;font:11px/1.5 monospace;color:var(--text-dim);background:var(--deep-bg);border:1px solid var(--border);padding:6px 8px;resize:none;margin:6px 0}
textarea:focus{border-color:var(--accent);outline:none}
#error{color:var(--danger);font-size:11px;margin-top:4px}
#arrowCanvas{position:fixed;pointer-events:none;z-index:2147483644}
.qc-priv-input,.qc-priv-select{font:11px/1 Inter,sans-serif;color:var(--text-strong);background:var(--deep-bg);border:1px solid var(--border);padding:5px 7px;max-width:120px;cursor:pointer;transition:border-color .12s}
.qc-priv-input{max-width:128px}.qc-priv-input::placeholder{color:var(--muted-2)}
.qc-priv-input:focus,.qc-priv-select:focus{border-color:var(--accent);outline:none}
.qc-title-badge{font-size:10px;font-weight:800;padding:1px 5px;border-radius:2px;margin-right:4px;vertical-align:middle;letter-spacing:.3px;display:inline-block}
/* ENGINE STATUS */
#engine-status{display:flex;align-items:center;gap:5px;margin-top:6px;min-width:0;font:600 10px/1.3 Inter,"Segoe UI",sans-serif;color:var(--muted);letter-spacing:.1px;cursor:default;white-space:nowrap;overflow:hidden}
#engine-status .es-dot{width:5px;height:5px;border-radius:50%;flex:0 0 auto;background:var(--muted-2);transition:background .15s,box-shadow .15s}
#engine-status[data-phase="starting"] .es-dot,#engine-status[data-phase="ready"] .es-dot{background:var(--accent);box-shadow:0 0 0 2px var(--accent-soft)}
#engine-status[data-phase="searching"] .es-dot{background:var(--accent);box-shadow:0 0 0 2px var(--accent-soft);animation:esPulse 1s ease-in-out infinite}
#engine-status[data-phase="error"] .es-dot{background:#fa412d;box-shadow:0 0 0 2px rgba(250,65,45,.22)}
#engine-status[data-phase="searching"] #engine-state{color:var(--accent)}
#engine-status .es-sep{color:var(--muted-2);opacity:.6}
#engine-depth,#engine-nps{font-variant-numeric:tabular-nums;overflow:hidden;text-overflow:ellipsis}
@keyframes esPulse{0%,100%{opacity:1}50%{opacity:.35}}
/* SESSION */
.session-grid{display:grid;grid-template-columns:1fr 1fr;gap:6px;padding:8px 0 2px}
.sess{display:flex;flex-direction:column;gap:3px;padding:7px 9px;border:1px solid var(--line-soft);border-radius:9px;background:var(--surface-2);min-width:0}
.sess span{font-size:9.5px;line-height:1.2;color:var(--muted-2);letter-spacing:.2px}
.sess b{font:750 14px/1.1 Inter,"Segoe UI",sans-serif;color:var(--text-strong);font-variant-numeric:tabular-nums}
.sess-wdl{padding:8px 0 5px}
.sess-wdl-vals{font:700 11.5px/1.2 Inter,"Segoe UI",sans-serif;color:var(--text-dim);font-variant-numeric:tabular-nums}
.sess-wdl-vals[data-result="w"]{color:var(--accent)}
.sess-wdl-vals[data-result="l"]{color:#fa412d}
.sess-wdl-vals[data-result="d"]{color:var(--text-strong)}
.session-foot{display:flex;align-items:flex-end;justify-content:space-between;gap:8px;padding:2px 0 8px}
.session-foot .hint{flex:1 1 auto;padding:0}
.leg-dash{width:12px !important;height:0 !important;border-radius:0 !important;border-top:2px dashed var(--accent);background:transparent !important}
.hist-actions{display:flex;gap:6px;margin:2px 0 9px}
.hist-btn{appearance:none;border:1px solid var(--border);background:var(--surface-2);color:var(--text-dim);border-radius:9px;padding:6px 9px;font:700 10.5px/1 Inter,system-ui,sans-serif;cursor:pointer;transition:.15s ease;display:inline-flex;align-items:center;justify-content:center;gap:5px}
.hist-btn:hover{color:var(--text-strong);border-color:var(--accent-line);background:var(--surface-3)}
.hist-btn.danger:hover{color:#ffb4ab;border-color:rgba(250,65,45,.55);background:rgba(250,65,45,.12)}
.hist-list{display:flex;flex-direction:column;gap:7px;min-height:40px}
.hist-card{width:100%;text-align:left;border:1px solid var(--line-soft);background:linear-gradient(180deg,var(--surface-2),rgba(24,33,42,.72));border-radius:12px;padding:9px 10px;cursor:pointer;color:var(--text);transition:.15s ease;box-shadow:none}
.hist-card:hover{border-color:var(--accent-line);transform:translateY(-1px);box-shadow:0 8px 18px rgba(0,0,0,.22)}
.hist-card-top{display:flex;align-items:center;gap:7px;min-width:0}
.hist-site{font:800 9px/1 Inter,system-ui,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:var(--accent);background:var(--accent-soft);border-radius:999px;padding:4px 6px;flex:0 0 auto}
.hist-date{font:650 10.5px/1.2 Inter,system-ui,sans-serif;color:var(--text-dim);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex:1 1 auto}
.hist-result{font:900 11px/1 Inter,system-ui,sans-serif;border-radius:7px;padding:4px 6px;flex:0 0 auto}
.hist-result.w{color:#06280f;background:#7ddc8f}.hist-result.d{color:#2b2b2b;background:#c8d0d8}.hist-result.l{color:#3a0b08;background:#ff8a7a}.hist-result.a{color:var(--text-dim);background:var(--surface-3)}
.hist-card-review{font:800 8.5px/1 Inter,system-ui,sans-serif;color:var(--accent);background:var(--accent-soft);border:1px solid var(--accent-line);border-radius:999px;padding:4px 6px;flex:0 0 auto;font-variant-numeric:tabular-nums;white-space:nowrap}
.hist-card-mid{display:flex;align-items:center;gap:8px;margin-top:7px;flex-wrap:wrap}
.hist-opening{font:700 11px/1.25 Inter,system-ui,sans-serif;color:var(--text-strong);min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1 1 130px}
.hist-meta{font:650 10px/1.3 Inter,system-ui,sans-serif;color:var(--muted);display:flex;gap:8px;flex-wrap:wrap;margin-top:5px}
.hist-meta b{color:var(--text-dim);font-weight:800}
.hist-empty{border:1px dashed var(--border);border-radius:12px;padding:16px 12px;text-align:center;font:600 11px/1.55 Inter,system-ui,sans-serif;color:var(--muted)}
.hist-back{appearance:none;border:0;background:transparent;color:var(--accent);font:800 11px/1 Inter,system-ui,sans-serif;cursor:pointer;padding:2px 0 8px}
.hist-detail-head{display:flex;align-items:flex-start;justify-content:space-between;gap:8px;margin-bottom:8px}
.hist-detail-title{font:850 15px/1.2 Inter,system-ui,sans-serif;letter-spacing:-.2px;color:var(--text-strong)}
.hist-detail-sub{font:600 10.5px/1.45 Inter,system-ui,sans-serif;color:var(--muted);margin-top:3px}
.hist-summary{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:9px 0}
.hist-stat{border:1px solid var(--line-soft);background:var(--surface-2);border-radius:10px;padding:7px 8px;min-width:0}
.hist-stat span{display:block;font:700 8.5px/1.2 Inter,system-ui,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:var(--muted-2);margin-bottom:3px}
.hist-stat b{font:850 13px/1.1 Inter,system-ui,sans-serif;color:var(--text-strong);font-variant-numeric:tabular-nums}
.hist-graph{width:100%;height:76px;display:block;border:1px solid var(--line-soft);border-radius:11px;background:linear-gradient(180deg,rgba(255,255,255,.025),rgba(0,0,0,.08));margin:4px 0 9px}
.hist-moves{border:1px solid var(--line-soft);border-radius:11px;overflow:hidden;background:var(--surface-2)}
.hist-move-row{display:grid;grid-template-columns:34px 1fr 1fr;gap:1px;border-top:1px solid var(--line-soft);font:650 10.5px/1.25 Inter,system-ui,sans-serif}
.hist-move-row:first-child{border-top:0}
.hist-move-no{padding:7px 5px;color:var(--muted-2);text-align:center;background:rgba(255,255,255,.015)}
.hist-move-cell{padding:7px 7px;display:flex;align-items:center;gap:6px;min-width:0;border-left:1px solid var(--line-soft)}
.hist-san{color:var(--text);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hist-badge{width:17px;height:17px;border-radius:50%;flex:0 0 auto;background:var(--muted-2);display:inline-flex;align-items:center;justify-content:center;font:900 9.5px/1 Inter,system-ui,sans-serif;color:#0c1116;letter-spacing:-.3px}
.hist-badge svg{width:10px;height:10px;display:block}
.hist-badge.brilliant{background:#1baca6;color:#eafffd}.hist-badge.great{background:#4b9fd5;color:#f2f9ff}.hist-badge.best{background:#81b64c;color:#10200a}.hist-badge.excellent{background:#95bb4a;color:#14230a}.hist-badge.good{background:#8fbf5a;color:#14230a}.hist-badge.book{background:#b58863;color:#fff}.hist-badge.inaccuracy{background:#f7c631;color:#3a2c00}.hist-badge.mistake{background:#ffa459;color:#3d1c00}.hist-badge.blunder{background:#fa412d;color:#fff}.hist-badge.checkmate{background:#e7edf1;color:#1a1a1a}
.hist-cpl{margin-left:auto;color:var(--muted-2);font-size:9px;font-variant-numeric:tabular-nums}
.hist-move-cell[title]{cursor:help}
.hist-eco{font:800 8.5px/1 Inter,system-ui,sans-serif;letter-spacing:.04em;color:var(--accent);background:var(--accent-soft);border:1px solid var(--accent-line);border-radius:5px;padding:2.5px 4px;flex:0 0 auto}
.hist-opening-row{display:flex;align-items:center;gap:6px;min-width:0}
.hist-acc-hero{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:9px 0 2px}
.hah-cell{border:1px solid var(--line-soft);background:var(--surface-2);border-radius:11px;padding:8px 10px;min-width:0}
.hah-cell span{display:block;font:700 8.5px/1.2 Inter,system-ui,sans-serif;letter-spacing:.05em;text-transform:uppercase;color:var(--muted-2);margin-bottom:4px}
.hah-cell b{font:850 19px/1 Inter,system-ui,sans-serif;color:var(--text-strong);font-variant-numeric:tabular-nums}
.hah-cell b em{font-style:normal;font-size:11px;color:var(--muted);font-weight:800;margin-left:3px}
.hah-cell.opp b{color:var(--text-dim)}
.hist-quality{display:flex;flex-wrap:wrap;gap:5px;margin:9px 0 2px}
.hq-chip{display:inline-flex;align-items:center;gap:5px;border:1px solid var(--line-soft);background:var(--surface-2);border-radius:999px;padding:4px 8px 4px 6px;font:700 9.5px/1.2 Inter,system-ui,sans-serif;color:var(--text-dim);cursor:default}
.hq-chip b{font:850 10.5px/1 Inter,system-ui,sans-serif;color:var(--text-strong);font-variant-numeric:tabular-nums}
.hq-chip.zero{opacity:.5}
.hq-dot{width:9px;height:9px;border-radius:50%;flex:0 0 auto}
.hq-dot.brilliant{background:#1baca6}.hq-dot.great{background:#4b9fd5}.hq-dot.best{background:#81b64c}.hq-dot.excellent{background:#95bb4a}.hq-dot.good{background:#8fbf5a}.hq-dot.book{background:#b58863}.hq-dot.inaccuracy{background:#f7c631}.hq-dot.mistake{background:#ffa459}.hq-dot.blunder{background:#fa412d}.hq-dot.checkmate{background:#e7edf1}
.hist-review{border:1px solid var(--accent-line);background:var(--accent-soft);border-radius:11px;padding:8px 10px;margin:9px 0 2px}
.hr-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px}
.hr-label{font:800 10px/1.2 Inter,system-ui,sans-serif;color:var(--text-strong)}
.hr-count{font:800 9.5px/1 Inter,system-ui,sans-serif;color:var(--accent);font-variant-numeric:tabular-nums}
.hr-bar{height:5px;border-radius:99px;background:rgba(127,140,155,.22);overflow:hidden}
.hr-bar i{display:block;height:100%;border-radius:99px;background:var(--accent);transition:width .25s ease}
.hist-review.done{border-color:rgba(129,182,76,.4);background:rgba(129,182,76,.1)}
.hist-review.error{border-color:rgba(250,65,45,.4);background:rgba(250,65,45,.09)}
.hist-detail-actions{display:flex;align-items:center;gap:7px;flex-wrap:wrap;margin-top:9px}
.hist-detail-actions .hist-open{margin-top:0}
.hist-reanalyze{appearance:none;border:1px solid var(--border);background:var(--surface-2);color:var(--text-dim);border-radius:9px;padding:8px 11px;font:800 10.5px/1 Inter,system-ui,sans-serif;cursor:pointer;transition:.15s ease;display:inline-flex;align-items:center;gap:5px}
.hist-reanalyze:hover:not(:disabled){color:var(--text-strong);border-color:var(--accent-line);background:var(--surface-3)}
.hist-reanalyze:disabled{opacity:.55;cursor:default}
.hist-open{display:inline-flex;font:800 10.5px/1 Inter,system-ui,sans-serif;color:var(--accent);text-decoration:none;border:1px solid var(--accent-line);background:var(--accent-soft);padding:8px 10px;border-radius:9px}
.variant-notice{margin:0 0 10px;padding:10px 11px;border:1px solid rgba(255,184,77,.55);border-radius:12px;background:linear-gradient(180deg,rgba(255,184,77,.16),rgba(255,122,89,.10));color:var(--text);box-shadow:0 8px 22px rgba(0,0,0,.18)}
.variant-notice[hidden]{display:none !important}
.vn-title{font:800 12px/1.2 Inter,system-ui,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#ffd28a;margin-bottom:5px}
.vn-body{font:500 11.5px/1.45 Inter,system-ui,sans-serif;color:var(--text-dim)}
.vn-body b{color:var(--text-strong);font-weight:800}
</style>
<section>
<header class="pf-head" title="Drag to move. Double-click to reset position.">
<div class="pf-head-left">
<span class="avatar" aria-hidden="true"><svg viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
<defs>
<linearGradient id="pfbodyGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#c9270f"/>
      <stop offset="0.45" stop-color="#f04a1e"/>
      <stop offset="1" stop-color="#ff8a45"/>
    </linearGradient>
    <linearGradient id="pfformGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#5a1206" stop-opacity="0.38"/>
      <stop offset="0.3" stop-color="#5a1206" stop-opacity="0"/>
      <stop offset="0.72" stop-color="#fff2d8" stop-opacity="0"/>
      <stop offset="1" stop-color="#fff2d8" stop-opacity="0.3"/>
    </linearGradient>
    <linearGradient id="pftailGrad" x1="0" y1="0.5" x2="1" y2="0.5">
      <stop offset="0" stop-color="#e2381a"/>
      <stop offset="0.55" stop-color="#ff6a2e"/>
      <stop offset="1" stop-color="#ff9a55"/>
    </linearGradient>
    <linearGradient id="pffinGrad" x1="0" y1="0.6" x2="1" y2="0.2">
      <stop offset="0" stop-color="#e2381a"/>
      <stop offset="1" stop-color="#ff8a45"/>
    </linearGradient>
    <linearGradient id="pfpenGrad" x1="0" y1="0.2" x2="1" y2="0.8">
      <stop offset="0" stop-color="#ff6a2e" stop-opacity="0.96"/>
      <stop offset="1" stop-color="#ffb070" stop-opacity="0.9"/>
    </linearGradient>
    <linearGradient id="pfbandGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#ffffff"/>
      <stop offset="0.6" stop-color="#f6f1e8"/>
      <stop offset="1" stop-color="#d8d0c2"/>
    </linearGradient>
    <radialGradient id="pfshine" cx="0.35" cy="0.28" r="0.55">
      <stop offset="0" stop-color="#ffd2a0" stop-opacity="0.5"/>
      <stop offset="1" stop-color="#ffd2a0" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="pfiris" cx="0.45" cy="0.4" r="0.65">
      <stop offset="0" stop-color="#ffcf7a"/>
      <stop offset="0.6" stop-color="#ff8a2a"/>
      <stop offset="1" stop-color="#c23a10"/>
    </radialGradient>
    <pattern id="pfscales" width="5" height="4.4" patternUnits="userSpaceOnUse">
      <path d="M0 3.2 Q2.5 0.4 5 3.2" fill="none" stroke="#8f1f0c" stroke-width="0.55" opacity="0.3"/>
    </pattern>
    <clipPath id="pfbodyClip"><path d="M9 32C10 19 24 9 42 8 58 7 72 14 84 24L86 32 84 37C72 47 58 54 42 53 24 52 10 45 9 32Z"/></clipPath>
    <clipPath id="pftailClip"><path d="M82 25C88 13 100 3 114 2 122 8 125 20 121 30 125 40 122 50 112 53 100 52 90 45 82 38Z"/></clipPath>
    <clipPath id="pfdorsalClip"><path d="M27 14Q29 6 34 2Q36 4 38 2.4Q40-2 45-3Q46-.5 48-1.6Q51-4.6 56-4Q56.5-1.5 58.5-1.2Q62 0 64 3Q66 3.5 67.5 5.5Q71 8 73 12Q74 14 77 17C70 13 62 10 52 9 40 8 32 10 27 14Z"/></clipPath>
    <clipPath id="pfanalClip"><path d="M54 53C57 62 68 65 82 54 78 50 74 46 72 43 66 47 60 51 54 53Z"/></clipPath>
    <clipPath id="pfpelvicClip"><path d="M36 51C36 59 42 65 52 60 50 56 49 53 48 50 44 52 40 52 36 51Z"/></clipPath>
    <clipPath id="pfpenClip"><path d="M47 33C55 28 68 29 75 37 71 46 58 50 47 43 45 40 45 36 47 33Z"/></clipPath>
</defs>
<g transform="translate(64 64) rotate(-47) scale(1.02) translate(-66 -28)">
      <path d="M82 25C88 13 100 3 114 2 122 8 125 20 121 30 125 40 122 50 112 53 100 52 90 45 82 38Z" fill="url(#pftailGrad)" stroke="#2a120a" stroke-width="1.6" stroke-linejoin="round"/>
      <g clip-path="url(#pftailClip)">
        <path d="M84 31L112 7M84 31L118 12M84 31L121 20M84 31L122 29M84 31L121 38M84 31L117 46M84 31L110 51" stroke="#ffc79a" stroke-opacity="0.55" stroke-width="1.2" stroke-linecap="round"/>
        <path d="M84 31L115 9.5M84 31L120 16M84 31L122 24.5M84 31L122 33.5M84 31L119 42M84 31L114 49" stroke="#b62a12" stroke-opacity="0.35" stroke-width="0.8" stroke-linecap="round"/>
        <path d="M82 25C88 13 100 3 114 2 122 8 125 20 121 30 125 40 122 50 112 53 100 52 90 45 82 38Z" fill="none" stroke="#ffd0a8" stroke-opacity="0.35" stroke-width="4"/>
      </g>
      <path d="M27 14Q29 6 34 2Q36 4 38 2.4Q40-2 45-3Q46-.5 48-1.6Q51-4.6 56-4Q56.5-1.5 58.5-1.2Q62 0 64 3Q66 3.5 67.5 5.5Q71 8 73 12Q74 14 77 17C70 13 62 10 52 9 40 8 32 10 27 14Z" fill="url(#pffinGrad)" stroke="#2a120a" stroke-width="1.5" stroke-linejoin="round"/>
      <g clip-path="url(#pfdorsalClip)">
        <path d="M32 12L33 3M38 10L39-1M45 9L46-3M52 9L53-3M59 10L60 0M66 13L67 6M72 15L73 11" stroke="#ffc79a" stroke-opacity="0.5" stroke-width="1.1" stroke-linecap="round"/>
      </g>
      <path d="M54 53C57 62 68 65 82 54 78 50 74 46 72 43 66 47 60 51 54 53Z" fill="url(#pffinGrad)" stroke="#2a120a" stroke-width="1.5" stroke-linejoin="round"/>
      <g clip-path="url(#pfanalClip)">
        <path d="M60 51L61 59M66 49L68 60M71 47L75 57M75 45L80 52" stroke="#ffc79a" stroke-opacity="0.5" stroke-width="1.1" stroke-linecap="round"/>
      </g>
      <path d="M36 51C36 59 42 65 52 60 50 56 49 53 48 50 44 52 40 52 36 51Z" fill="url(#pffinGrad)" stroke="#2a120a" stroke-width="1.5" stroke-linejoin="round"/>
      <g clip-path="url(#pfpelvicClip)">
        <path d="M40 52L40 60M44 52L46 61M47 52L51 58" stroke="#ffc79a" stroke-opacity="0.5" stroke-width="1.1" stroke-linecap="round"/>
      </g>
      <path d="M9 32C10 19 24 9 42 8 58 7 72 14 84 24L86 32 84 37C72 47 58 54 42 53 24 52 10 45 9 32Z" fill="url(#pfbodyGrad)"/>
      <g clip-path="url(#pfbodyClip)">
        <ellipse cx="40" cy="24" rx="30" ry="18" fill="url(#pfshine)"/>
        <rect x="8" y="6" width="80" height="50" fill="url(#pfscales)"/>
        <g fill="#1c100b" stroke="#1c100b" stroke-width="2.2" stroke-linejoin="round">
          <path d="M25 8C33 16 35 32 29 50L39 54C46 34 44 17 35 6Z"/>
          <path d="M52 6C43 16 43 39 51 54L62 55C55 40 56 18 64 8Z"/>
          <path d="M72 13C69 22 70 36 75 48L83 45C78 35 78 23 81 15Z"/>
        </g>
        <g fill="url(#pfbandGrad)">
          <path d="M25 8C33 16 35 32 29 50L39 54C46 34 44 17 35 6Z"/>
          <path d="M52 6C43 16 43 39 51 54L62 55C55 40 56 18 64 8Z"/>
          <path d="M72 13C69 22 70 36 75 48L83 45C78 35 78 23 81 15Z"/>
        </g>
        <path d="M13 27C19 17 33 12 50 12" fill="none" stroke="#ffe0bf" stroke-opacity="0.28" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M9 32C10 19 24 9 42 8 58 7 72 14 84 24L86 32 84 37C72 47 58 54 42 53 24 52 10 45 9 32Z" fill="url(#pfformGrad)"/>
        <path d="M39 14C42 22 42 36 38 46" fill="none" stroke="#8f1f0c" stroke-opacity="0.45" stroke-width="1" stroke-linecap="round"/>
      </g>
      <ellipse cx="48" cy="37.5" rx="6" ry="4.6" fill="#7a1f0e" opacity="0.35" clip-path="url(#pfbodyClip)"/>
      <path d="M47 33C55 28 68 29 75 37 71 46 58 50 47 43 45 40 45 36 47 33Z" fill="url(#pfpenGrad)" stroke="#7a240e" stroke-opacity="0.75" stroke-width="1.1" stroke-linejoin="round"/>
      <g clip-path="url(#pfpenClip)">
        <path d="M48 36L70 33M48 36L74 37M48 36L70 44M48 36L60 47M48 36L52 44" stroke="#ffe0c2" stroke-opacity="0.55" stroke-width="1" stroke-linecap="round"/>
      </g>
      <circle cx="21" cy="25.5" r="5.6" fill="#7a1f0e" opacity="0.28"/>
      <circle cx="21" cy="25.5" r="4.7" fill="#1d120d"/>
      <circle cx="21" cy="25.5" r="3.9" fill="url(#pfiris)"/>
      <circle cx="20.6" cy="25.7" r="2.2" fill="#120b08"/>
      <circle cx="19.5" cy="24.4" r="0.95" fill="#ffffff"/>
      <circle cx="22" cy="27.1" r="0.45" fill="#ffffff" fill-opacity="0.75"/>
      <path d="M16.8 22.4C18.7 20.3 22.2 20 24.9 21.9" fill="none" stroke="#7a1f0e" stroke-width="1.2" stroke-linecap="round" opacity="0.85"/>
      <circle cx="15.2" cy="28.2" r="0.55" fill="#7a1f0e" opacity="0.55"/>
    </g>
</svg></span>
<div class="pf-hd-text">
<div class="pf-name">PocketFish</div>
<div class="pf-sub" id="color-badge">playing as <b>White</b></div>
</div>
</div>
<div class="pf-head-actions">
<button class="icon-btn" id="stream-eye" type="button" title="Stream Safe (Shift+S)" aria-label="Hide panel (Stream Safe)" aria-pressed="false">
<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M1.7 8S4.1 3.8 8 3.8 14.3 8 14.3 8 11.9 12.2 8 12.2 1.7 8 1.7 8Z"/><circle cx="8" cy="8" r="2.1"/></svg>
</button>
<button class="icon-btn" id="collapse" type="button" title="Collapse panel" aria-label="Collapse panel" aria-expanded="true">
<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6.2 8 10l4-3.8"/></svg>
</button>
</div>
</header>
<main class="pf-main">
  <div id="variant-notice" class="variant-notice" role="status" hidden>
    <div class="vn-title">Standard chess only</div>
    <div class="vn-body" id="variant-body">PocketFish supports standard chess on Lichess for now. This variant is not analyzed and the engine stays off.</div>
  </div>
  <div class="hero-card">
    <div class="hero-top"><span class="status-dot"></span><span id="status">Waiting</span></div>
    <div class="move-num" id="best">—</div>
    <div class="hero-meta">
      <span id="turn">Waiting for verified position</span>
      <span id="move-score"></span>
    </div>
    <div id="evalbar"><div id="evalfill"></div></div>
    <div id="engine-status" data-phase="idle" role="status" title="Engine idle">
      <span class="es-dot" aria-hidden="true"></span>
      <span id="engine-state">Idle</span>
      <span class="es-sep" aria-hidden="true">\xB7</span>
      <span id="engine-depth">d0</span>
      <span class="es-sep" aria-hidden="true">\xB7</span>
      <span id="engine-nps">0 kN/s</span>
    </div>
    <div id="action"></div>
    <div id="tactic" role="status"></div>
    <div id="promotion" hidden role="status"></div>
  </div>

  <div class="quick-grid">
    <button class="quick-btn toggle" id="btn-automove" type="button" aria-pressed="false">Auto-Move</button>
    <button class="quick-btn toggle" id="btn-sound" type="button" aria-pressed="false">Sound</button>
    <button class="quick-btn toggle" id="btn-arrow" type="button" aria-pressed="false">Arrow</button>
    <button class="quick-btn primary" id="btn-analyze2" type="button">Analyze</button>
  </div>

  <nav class="tabs" role="tablist" aria-label="Panel sections">
    <button class="tab-btn active" type="button" role="tab" id="tab-play" aria-selected="true" aria-controls="panel-play" data-tab="play">
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true"><path d="M5.5 3.3 12.4 8l-6.9 4.7V3.3Z"/></svg>Play
    </button>
    <button class="tab-btn" type="button" role="tab" id="tab-games" aria-selected="false" aria-controls="panel-games" data-tab="games" tabindex="-1">
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.2 3.2h9.6M3.2 6.4h9.6M3.2 9.6h6.2M3.2 12.8h4.4"/><circle cx="12.1" cy="11.4" r="2.1"/><path d="m13.7 13 1.2 1.2"/></svg>Games
    </button>
    <button class="tab-btn" type="button" role="tab" id="tab-board" aria-selected="false" aria-controls="panel-board" data-tab="board" tabindex="-1">
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="2.5" width="11" height="11" rx="2"/><path d="M8 2.5v11M2.5 8h11"/></svg>Board
    </button>
    <button class="tab-btn" type="button" role="tab" id="tab-style" aria-selected="false" aria-controls="panel-style" data-tab="style" tabindex="-1">
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true"><path d="M8 2.2c2.2 2.8 4 4.9 4 7.2a4 4 0 0 1-8 0c0-2.3 1.8-4.4 4-7.2Z"/></svg>Style
    </button>
    <button class="tab-btn" type="button" role="tab" id="tab-about" aria-selected="false" aria-controls="panel-about" data-tab="about" tabindex="-1">
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><circle cx="8" cy="8" r="5.7"/><path d="M8 7.3v3.5"/><circle cx="8" cy="5.1" r=".8" fill="currentColor" stroke="none"/></svg>About
    </button>
  </nav>

  <div class="tab-view">
    <div class="tab-panel" role="tabpanel" id="panel-play" aria-labelledby="tab-play" data-panel="play">
      <div class="board-state" id="board">Searching for board</div>

      <div class="group-label">Mode <span class="gl-right" id="mode-label">Expert</span></div>
      <div id="mode-grid" class="mode-grid" role="radiogroup" aria-label="Playing mode">${modeCardsHtml}</div>
      <select id="mode" aria-label="Playing mode" hidden>${modeOptionsHtml}</select>
      <div class="hint" style="margin-top:6px" data-i18n="modes_hint">Each mode sets engine strength, move style, opening pool and sound preset. Your theme and accent stay unchanged.</div>
      <div class="error-rate-card" id="error-rate-card">
        <div class="er-head"><span id="error-rate-label">Mistake rate</span><b id="error-rate-value">2%</b></div>
        <div class="er-controls">
          <button class="er-step" id="error-rate-down" type="button" aria-label="Fewer mistakes">−</button>
          <input id="error-rate" type="range" min="0" max="100" step="1" value="2" aria-label="Mistake rate for selected mode">
          <button class="er-step" id="error-rate-up" type="button" aria-label="More mistakes">+</button>
        </div>
        <div class="hint er-hint" id="error-rate-hint">Chance for this mode to choose a weaker move after the opening. 0% keeps the engine best.</div>
      </div>

      <div class="group-label">Focus <span class="gl-right" id="focus-label">Balanced</span></div>
      <div id="focus-grid" class="focus-grid" role="radiogroup" aria-label="Study focus">${focusCardsHtml}</div>
      <select id="study-focus" aria-label="Study focus" hidden>${focusOptionsHtml}</select>
      <div class="hint" style="margin-top:6px">Focus shapes move choices among the best lines and the coaching plans in Continuation.</div>

      <div class="group-label">Opening</div>
      <div class="card">
        <div class="row"><span>Preferred opening</span><select id="opening" aria-label="Preferred opening"></select></div>
        <div class="row"><span class="row-sub">Auto-collapse other colour</span><input id="auto-collapse-color" class="sw" type="checkbox" checked title="Automatically collapse the column for the colour you are not playing"></div>
        <div id="opening-grid" class="opening-grid">
          <div id="col-w" class="opening-col"><button id="opening-toggle-w" class="opening-head" type="button" title="Collapse / expand White openings">White <span>▾</span></button><select id="opening-white" aria-label="White openings"></select></div>
          <div id="col-b" class="opening-col"><button id="opening-toggle-b" class="opening-head" type="button" title="Collapse / expand Black openings">Black <span>▾</span></button><select id="opening-black" aria-label="Black openings"></select></div>
        </div>
        <div id="opening-hint" class="hint"></div>
      </div>

      <div class="group-label">Engine</div>
      <div class="card">
        <div class="row"><span>Depth</span><input id="depth" aria-label="Search depth" type="number" min="1" max="40" value="16"></div>
        <div class="row"><span>Auto-analyze</span><input id="auto" class="sw" type="checkbox" checked></div>
        <div class="row"><span title="Natural timing, curved mouse path, hover and human-like move choices while Auto-Move is active">Human auto-move</span><input id="humanmove" class="sw" type="checkbox" checked title="Natural timing, curved mouse path, hover and human-like move choices while Auto-Move is active"></div>
      </div>
      <div class="row"><span>Profile</span><span class="row-controls"><select id="profile" aria-label="Settings profile" style="max-width:112px"></select><button id="profile-delete" class="mini-btn" hidden title="Delete selected profile" aria-label="Delete selected profile">×</button></span></div>
      <div class="row" style="border:none;padding-top:0;padding-bottom:4px"><input id="profile-name" type="text" maxlength="28" placeholder="Profile name" aria-label="Profile name" style="flex:1;min-width:0;cursor:text"><button id="profile-save" class="mini-btn" title="Save current settings as a profile">Save</button></div>
      <div id="profile-hint" class="hint"></div>
      <div id="mode-hint" class="hint" style="margin-top:6px"></div>

      <details class="coach" id="coach-panel" hidden>
        <summary>Continuation</summary>
        <div class="det-body">
          <p id="study-note"></p>
          <ul id="plans"></ul>
          <p id="material"></p>
          <p id="continuation"></p>
        </div>
      </details>

      <div class="group-label">Session <span class="gl-right" id="session-right"></span></div>
      <div class="card">
        <div class="session-grid">
          <div class="sess"><span>Accuracy</span><b id="sess-acc">\u2014</b></div>
          <div class="sess"><span>Avg CPL</span><b id="sess-cpl">\u2014</b></div>
          <div class="sess"><span>Mistakes</span><b id="sess-mis">0</b></div>
          <div class="sess"><span>Blunders</span><b id="sess-bl">0</b></div>
        </div>
        <div class="row sess-wdl"><span>W / D / L</span><span class="sess-wdl-vals" id="sess-wdl" data-result="">0 / 0 / 0</span></div>
        <div class="session-foot"><span class="hint">Only your moves with an engine evaluation before and after are counted.</span><button class="mini-btn" id="session-reset" type="button">Reset</button></div>
      </div>
    </div>

    <div class="tab-panel" role="tabpanel" id="panel-games" aria-labelledby="tab-games" data-panel="games" hidden>
      <div id="history-list-view">
        <div class="group-label">Game history <span class="gl-right" id="hist-count"></span></div>
        <div class="hist-actions">
          <button class="hist-btn" id="hist-export" type="button">Export</button>
          <button class="hist-btn" id="hist-import-btn" type="button">Import</button>
          <input id="hist-import" type="file" accept="application/json,.json" hidden>
          <button class="hist-btn danger" id="hist-clear" type="button">Clear</button>
        </div>
        <div class="hint" style="margin:0 0 8px">Completed games from this browser only. No account, no upload.</div>
        <div id="history-list" class="hist-list"></div>
        <div class="hist-empty" id="history-empty">No completed games yet.<br>Finish a chess.com or Lichess game and PocketFish will save a local review.</div>
      </div>
      <div id="history-detail-view" hidden>
        <button class="hist-back" id="hist-back" type="button">← Back to games</button>
        <div id="history-detail"></div>
      </div>
    </div>

    <div class="tab-panel" role="tabpanel" id="panel-board" aria-labelledby="tab-board" data-panel="board" hidden>
      <div class="group-label">Board overlays</div>
      <div class="card">
        <div class="row"><span>Highlights</span><input id="overlay" class="sw" type="checkbox" checked></div>
        <div class="row" title="Show up to two alternative engine moves as extra arrows"><span>Show alternatives</span><input id="arrow-alts" class="sw" type="checkbox" checked></div>
        <div class="row" title="Dashed theme-colored prediction: on your turn it previews the opponent's reply from PV[1]; on the opponent's turn it shows their single predicted move. Not counted in the 1/2/3 arrows."><span>Predicted reply</span><input id="arrow-reply" class="sw" type="checkbox" checked></div>
        <div class="row" title="Maximum number of arrows: main move plus alternatives"><span>Arrows</span><div class="seg" id="arrow-count" role="group" aria-label="Number of arrows"><button type="button" data-arrow-count="1" aria-pressed="false">1</button><button type="button" data-arrow-count="2" aria-pressed="false">2</button><button type="button" data-arrow-count="3" class="active" aria-pressed="true">3</button></div></div>
        <div class="row" title="Arrow style"><span>Arrow style</span><select id="arrow-style" aria-label="Arrow style"><option value="classic" selected>Classic</option><option value="thin">Thin</option><option value="bold">Bold</option><option value="dashed">Dashed</option><option value="neon">Neon</option></select></div>
        <div class="legend">
          <span><span class="leg-dot" style="background:var(--accent)"></span>Move</span>
          <span><span class="leg-dot" style="background:var(--arrow-2)"></span>Alt 2</span>
          <span><span class="leg-dot" style="background:var(--arrow-3)"></span>Alt 3</span>
          <span><span class="leg-dot leg-dash"></span>Reply</span>
          <span><span class="leg-dot" style="background:var(--danger)"></span>Destination</span>
        </div>
      </div>

      <div class="group-label">Cursor &amp; moves</div>
      <div class="card">
        <div class="row stack" title="Auto picks drag speed from the time control and speeds up under time pressure">
          <div class="row-line"><span>Drag speed</span><span class="row-val" id="drag-speed-val">Auto</span></div>
          <div class="row-controls">
            <select id="drag-speed-mode" aria-label="Drag speed mode"><option value="auto" selected>Auto</option><option value="manual">Manual</option></select>
            <input id="drag-speed" type="range" min="1" max="10" step="1" value="6" aria-label="Manual drag speed" disabled>
          </div>
        </div>
      </div>

      <div class="group-label">Stream</div>
      <div class="stream-card">
        <div class="stream-info">
          <span class="stream-ico" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M1.7 8S4.1 3.8 8 3.8 14.3 8 14.3 8 11.9 12.2 8 12.2 1.7 8 1.7 8Z"/><path d="m2.4 2.4 11.2 11.2"/></svg></span>
          <div>
            <div class="stream-title">Stream Safe</div>
            <div class="stream-desc">Instantly removes the panel, square highlights, and arrows from the page. Bring everything back with Shift+S or Show panel in the popup.</div>
          </div>
        </div>
        <button class="stream-btn" id="btn-stream" type="button"><span id="stream-btn-label">Hide panel now</span><kbd>Shift+S</kbd></button>
      </div>
    </div>

    <div class="tab-panel" role="tabpanel" id="panel-style" aria-labelledby="tab-style" data-panel="style" hidden>
      <div class="group-label">Theme <span class="gl-right" id="theme-name">Coral</span></div>
      <div class="theme-filter" role="group" aria-label="Theme type">
        <button class="theme-filter-btn active" type="button" data-theme-filter="all" aria-pressed="true">All</button>
        <button class="theme-filter-btn" type="button" data-theme-filter="dark" aria-pressed="false">Dark</button>
        <button class="theme-filter-btn" type="button" data-theme-filter="light" aria-pressed="false">Light</button>
      </div>
      <div class="theme-grid" id="theme-grid"></div>

      <div class="group-label">Accent</div>
      <div class="card">
        <div class="row"><span>Custom accent</span><span class="row-controls"><input id="accent-color" type="color" aria-label="Custom accent color" value="#ff7a59"><button id="accent-reset" class="mini-btn" type="button" hidden title="Use theme accent">Reset</button></span></div>
      </div>
      <div class="hint" style="margin-top:6px">Overrides the accent color for the panel, arrow, and source highlight. Reset returns to the theme accent.</div>

      <div class="group-label">Language</div>
      <div class="card">
        <div class="row"><span>Interface language</span><span class="row-controls"><span class="seg" id="lang-seg" role="group" aria-label="Interface language"><button type="button" data-lang="en" class="active" aria-pressed="true">EN</button><button type="button" data-lang="ru" aria-pressed="false">RU</button></span></span></div>
      </div>
    </div>

    <div class="tab-panel" role="tabpanel" id="panel-about" aria-labelledby="tab-about" data-panel="about" hidden>
      <div class="about-card">
        <span class="about-logo" aria-hidden="true"></span>
        <div>
          <div class="about-title">PocketFish<span class="about-ver">v${chrome.runtime.getManifest().version}</span></div>
          <div class="about-tag">Chess vision assistant for chess.com and Lichess</div>
        </div>
      </div>

      <div class="group-label">Shortcuts</div>
      <div class="card">
        <div class="kv"><span>Stream Safe</span><span class="keys"><kbd>Shift</kbd><em>+</em><kbd>S</kbd></span></div>
        <div class="kv"><span>Analyze now</span><span class="keys"><kbd>A</kbd></span></div>
        <div class="kv"><span>Auto-analyze on / off</span><span class="keys"><kbd>Space</kbd></span></div>
        <div class="kv"><span>Move panel / reset position</span><span class="keys"><em>drag header · double-click</em></span></div>
      </div>

      <div class="group-label">Legend</div>
      <div class="card">
        <div class="legend">
          <span><span class="leg-dot" style="background:var(--accent)"></span>Move</span>
          <span><span class="leg-dot" style="background:var(--arrow-2)"></span>Alt 2</span>
          <span><span class="leg-dot" style="background:var(--arrow-3)"></span>Alt 3</span>
          <span><span class="leg-dot leg-dash"></span>Reply</span>
          <span><span class="leg-dot" style="background:var(--danger)"></span>Destination</span>
        </div>
      </div>

      <div class="group-label">Credits</div>
      <div class="card" style="padding:9px 10px">
        <div class="credits">Built and coded by <b>Kirushash97</b><br>Designed by <b>AI</b><br>Heavily inspired by <b>BadChess</b></div>
      </div>
      <div class="pf-foot">PocketFish v${chrome.runtime.getManifest().version}</div>
    </div>
  </div>

</main>
</section>
`;
  var _elReal = (id) => shadow.getElementById(id);
  var _elShim = () => ({ value:"", checked:false, hidden:true, disabled:false, style:{}, dataset:{}, textContent:"", innerHTML:"", classList:{toggle:()=>{},add:()=>{},remove:()=>{},contains:()=>false}, addEventListener:()=>{}, removeEventListener:()=>{}, appendChild:()=>{}, querySelectorAll:()=>[], querySelector:()=>null, setAttribute:()=>{}, getAttribute:()=>null, focus:()=>{}, click:()=>{}, append:()=>{}, prepend:()=>{}, remove:()=>{}, replaceChildren:()=>{} });
  var el = (id) => _elReal(id) || _elShim();

  var overlay = document.createElement("div");
  overlay.id = "chess-vision-overlay";
  overlay.style.cssText = "position:fixed;pointer-events:none;z-index:2147483645;contain:layout style;display:none";
  var source = document.createElement("div");
  var dest = document.createElement("div"); // main destination (kept first for compatibility)
  // every engine line gets its own destination square: dest + 2 extra markers
  var destMarkers = [dest, document.createElement("div"), document.createElement("div")];
  // chess.com-style move quality badges (top-right corner of each destination square)
  var badges = [document.createElement("div"), document.createElement("div"), document.createElement("div")];
  for (const badge of badges) {
    badge.style.cssText = "position:absolute;box-sizing:border-box;border-radius:50%;display:none;align-items:center;justify-content:center;color:#fff;font:800 14px/1 Inter,system-ui,sans-serif;letter-spacing:-.5px;text-shadow:0 1px 2px rgba(0,0,0,.35);box-shadow:0 1px 4px rgba(0,0,0,.5),0 0 0 2px rgba(0,0,0,.2);pointer-events:none;z-index:2;overflow:hidden;transition:left .12s,top .12s,width .12s,height .12s";
  }
  overlay.append(source, ...destMarkers, ...badges);
  document.documentElement.append(host, overlay);
  function cssThemeVar(name) {
    return getComputedStyle(host).getPropertyValue(name).trim();
  }
  function applyOverlayTheme() {
    const src = cssThemeVar("--source") || "#35e884";
    const dst = cssThemeVar("--dest") || "#ff4657";
    // destination markers of all lines share the same red highlight style as the main destination
    for (const [nodes, color] of [[[source], src], [destMarkers, dst]]) {
      for (const node2 of nodes) {
        node2.style.cssText = `position:absolute;width:12.5%;height:12.5%;box-sizing:border-box;background:${color}55;border:3px solid ${color};border-radius:12%;transition:left .18s,top .18s;pointer-events:none;box-shadow:0 0 12px ${color}88;display:none`;
      }
    }
  }
  applyOverlayTheme();
  var themeFilter = "all";
  function applyThemeFilter() {
    if (!shadow) return;
    shadow.querySelectorAll("[data-set-theme]").forEach((btn) => {
      const meta = THEME_META.find((t) => t.id === btn.dataset.setTheme);
      const tone = meta ? themeTone(meta) : "dark";
      btn.hidden = themeFilter !== "all" && tone !== themeFilter;
    });
    shadow.querySelectorAll("[data-theme-filter]").forEach((btn) => {
      const on = btn.dataset.themeFilter === themeFilter;
      btn.classList.toggle("active", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }
  function renderThemeGrid() {
    const grid = el("theme-grid");
    if (!grid) return;
    const check = '<svg viewBox="0 0 10 10" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 5.2 4.1 7.3 8 3"/></svg>';
    grid.innerHTML = THEME_META.map((t) => `<button class="theme-card" type="button" data-set-theme="${t.id}" aria-pressed="false" title="${t.name}"><span class="tc-swatch" style="background:${t.bg}"><i style="background:${t.accent}"></i><b style="background:${t.dest}"></b></span><span class="tc-name">${t.name}<span class="tc-check">${check}</span></span></button>`).join("");
    applyThemeFilter();
    syncThemePicker();
  }
  function syncThemePicker() {
    if (!shadow) return;
    shadow.querySelectorAll("[data-set-theme]").forEach((btn) => {
      const on = btn.dataset.setTheme === theme;
      btn.classList.toggle("active", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
    const nameEl = el("theme-name");
    if (nameEl) setTranslatedText(nameEl, themeLabel(theme));
  }
  function setTheme(value2, persist = true) {
    theme = themeId(value2);
    host.dataset.theme = theme;
    syncThemePicker();
    applyOverlayTheme();
    syncAccentPicker();
    drawArrow();
    if (persist) save();
  }
  function normalizeAccent(value2) {
    return typeof value2 === "string" && /^#[0-9a-f]{6}$/i.test(value2) ? value2.toLowerCase() : "";
  }
  function syncAccentPicker() {
    const picker = el("accent-color");
    if (picker) picker.value = customAccent || cssThemeVar("--accent") || "#ff7a59";
    const resetBtn = el("accent-reset");
    if (resetBtn) resetBtn.hidden = !customAccent;
  }
  function setCustomAccent(value2, persist = true) {
    customAccent = normalizeAccent(value2);
    if (customAccent) {
      host.style.setProperty("--accent", customAccent);
      host.style.setProperty("--accent-2", customAccent);
      host.style.setProperty("--source", customAccent);
    } else {
      host.style.removeProperty("--accent");
      host.style.removeProperty("--accent-2");
      host.style.removeProperty("--source");
    }
    syncAccentPicker();
    applyOverlayTheme();
    drawArrow();
    if (persist) save();
  }
  function clampPanelPos(pos) {
    const width = Math.min(host.offsetWidth || 320, window.innerWidth);
    const maxLeft = Math.max(0, window.innerWidth - width);
    // keep the drag header reachable even when the expanded panel is taller than the viewport
    const maxTop = Math.max(0, window.innerHeight - 52);
    return {
      left: Math.round(Math.max(0, Math.min(maxLeft, Number(pos.left) || 0))),
      top: Math.round(Math.max(0, Math.min(maxTop, Number(pos.top) || 0)))
    };
  }
  function applyPanelPos(pos) {
    if (!pos || !Number.isFinite(Number(pos.left)) || !Number.isFinite(Number(pos.top))) return;
    panelPos = clampPanelPos(pos);
    host.style.left = `${panelPos.left}px`;
    host.style.top = `${panelPos.top}px`;
    host.style.right = "auto";
  }
  var arrowCanvas = document.createElement("canvas");
  arrowCanvas.id = "cv-arrow";
  arrowCanvas.style.cssText = "position:fixed;left:0;top:0;pointer-events:none;z-index:2147483644;display:none";
  document.documentElement.append(arrowCanvas);
  function command(data, opts) {
    const requestRevision = revision;
    const silent = !!(opts && opts.silent);
    delivery = delivery.catch(() => {
    }).then(async () => {
      try {
        const result = await chrome.runtime.sendMessage({ target: "background", type: "CV_REQUEST", nonce, data });
        if (result?.error) throw Error(result.error);
      } catch (error) {
        if (silent) {
          try { opts.onError && opts.onError(error); } catch {
          }
          return;
        }
        if (!data.stop && revision === requestRevision) {
          engineFailed = true;
          enginePhase = "error";
          status = String(error);
          lines.clear();
          source.dataset.square = "";
          dest.dataset.square = "";
          draw();
          render();
        }
      }
    });
  }
  function cancel() {
    revision++;
    clearTimeout(searchWatchdog);
    searchWatchdog = 0;
    searchInFlight = false;
    activePositionKey = "";
    activeSettingsKey = "";
    command({ stop: true });
    lines.clear();
    collector = new MultiPV(3);
    selectedMove = "";
    selectedLine = void 0;
    sacrifice = void 0;
    styleNote = "";
    host.dataset.moveSource = "";
    host.dataset.recordedGame = "";
    host.dataset.engineMove = "";
    source.dataset.square = "";
    dest.dataset.square = "";
    analysisSettled = false;
    enginePhase = "idle";
    engineDepth = 0;
    engineTargetDepth = 0;
    engineSeldepth = 0;
    engineNps = 0;
    engineNodes = 0;
    engineTime = 0;
    engineHashfull = 0;
    renderEngineStatus();
    draw();
    drawArrow();
  }
  function isPlayersTurn() {
    if (!current) return false;
    var fenTurn = current.split(" ")[1]; // 'w' or 'b'
    var playerIsWhite = !flipped;
    return (fenTurn === "w" && playerIsWhite) || (fenTurn === "b" && !playerIsWhite);
  }
  function draw() {
    // Highlights/badges are player-turn only. Opponent turns use just the dashed prediction arrow.
    drawOverlay(isPlayersTurn() ? moveItems() : []);
  }

  function hideOverlayNodes() {
    overlay.style.display = "none";
    for (const node2 of [source, ...destMarkers, ...badges]) node2.style.display = "none";
  }

  function drawOverlay(items) {
    // while Stockfish is still thinking nothing is drawn, so arrows/highlights/badges never jump
    if (!analysisSettled) items = [];
    syncOverlayItems(items);
    if (streamProof || variantBlocked || !board || !overlayEnabled || !allowedPage(location.pathname)) {
      hideOverlayNodes();
      return;
    }
    // COLOR LOCK: only show highlights/badges on the player's own turn
    if (!isPlayersTurn()) {
      hideOverlayNodes();
      return;
    }
    const hasDest = destMarkers.some((m) => m.dataset.square);
    if (!source.dataset.square && !hasDest) {
      hideOverlayNodes();
      return;
    }
    const r = board.getBoundingClientRect();
    overlay.style.display = "block";
    Object.assign(overlay.style, { left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px` });
    if (source.dataset.square) {
      const p = squareBox(source.dataset.square, flipped);
      source.style.left = `${p.x}%`;
      source.style.top = `${p.y}%`;
      source.style.display = "block";
    } else {
      source.style.display = "none";
    }
    for (const marker of destMarkers) {
      const sq = marker.dataset.square;
      if (!sq) {
        marker.style.display = "none";
        continue;
      }
      const p = squareBox(sq, flipped);
      marker.style.left = `${p.x}%`;
      marker.style.top = `${p.y}%`;
      marker.style.display = "block";
    }
    const sqSize = r.width / 8;
    const badgeSize = Math.max(18, Math.min(34, r.width * 0.045));
    for (const badge of badges) {
      const sq = badge.dataset.square;
      if (!sq || !badge.dataset.kind) {
        badge.style.display = "none";
        continue;
      }
      const p = squareBox(sq, flipped);
      badge.style.width = `${badgeSize}px`;
      badge.style.height = `${badgeSize}px`;
      badge.style.fontSize = `${(badgeSize * (badge._ratio || 0.56)).toFixed(1)}px`;
      // badge is centered on the top-right corner of the destination square, like chess.com analysis
      badge.style.left = `${(p.x / 100) * r.width + sqSize - badgeSize * 0.5}px`;
      badge.style.top = `${(p.y / 100) * r.height - badgeSize * 0.5}px`;
      badge.style.display = "flex";
    }
  }

  // All lines currently offered: engine MultiPV 1..3 (deduped by move) + selected move if not among them.
  function moveItems() {
    const items = [];
    const seen = /* @__PURE__ */ new Set();
    const sorted = [...lines.values()].sort((a, b) => a.rank - b.rank);
    for (const line2 of sorted) {
      const uci = line2.pv?.[0];
      if (typeof uci !== "string" || !/^[a-h][1-8][a-h][1-8][qrbn]?$/.test(uci) || seen.has(uci)) continue;
      seen.add(uci);
      items.push({ move: uci, rank: line2.rank || items.length + 1, selected: uci === selectedMove, line: line2, engine: true });
      if (items.length >= 3) break;
    }
    if (selectedMove && /^[a-h][1-8][a-h][1-8][qrbn]?$/.test(selectedMove) && !seen.has(selectedMove)) {
      items.push({ move: selectedMove, rank: 0, selected: true, line: selectedLine, engine: false });
    }
    return items;
  }

  // ---- chess.com-like move quality badges ----
  // Brilliant (!!) teal, Great (!) blue, Best (star) green, Excellent/Good (check) green,
  // Book (book icon) brown, Inaccuracy (!?) yellow, Mistake (?) orange, Blunder (??) red, Checkmate (#) dark.
  var BADGE_STYLES = {
    brilliant: { glyph: "!!", color: "#1baca6", ratio: 0.4, label: "Brilliant move" },
    great: { glyph: "!", color: "#4b9fd5", ratio: 0.58, label: "Great move" },
    best: { glyph: "\u2605", color: "#81b64c", ratio: 0.56, label: "Best move" },
    excellent: { glyph: "\u2713", color: "#95bb4a", ratio: 0.56, label: "Excellent move" },
    good: { glyph: "\u2713", color: "#81b64c", ratio: 0.56, label: "Good move" },
    book: { glyph: "", color: "#b58863", ratio: 0.55, label: "Book move" },
    inaccuracy: { glyph: "!?", color: "#f7c631", ratio: 0.4, label: "Inaccuracy" },
    mistake: { glyph: "?", color: "#ffa459", ratio: 0.58, label: "Mistake" },
    blunder: { glyph: "??", color: "#fa412d", ratio: 0.4, label: "Blunder" },
    checkmate: { glyph: "#", color: "#4a4a4a", ratio: 0.62, label: "Checkmate" }
  };
  // Widths/heights are authored for a 640px board and scaled proportionally at draw time.
  // The selected line is always thicker and fully opaque; alternatives are thinner and softer.
  var ARROW_STYLES = {
    classic: { widthMain: 10, widthAlt: 7.5, alphaMain: 1, alphaAlt: 0.82, headMain: 22, headAlt: 19, shadow: 3 },
    thin:    { widthMain: 5,  widthAlt: 4,   alphaMain: 0.94, alphaAlt: 0.72, headMain: 16, headAlt: 14, shadow: 2 },
    bold:    { widthMain: 14, widthAlt: 10.5, alphaMain: 1, alphaAlt: 0.86, headMain: 28, headAlt: 24, shadow: 4 },
    dashed:  { widthMain: 9,  widthAlt: 7,   alphaMain: 0.96, alphaAlt: 0.8, headMain: 20, headAlt: 17, dash: [16, 10], shadow: 3 },
    neon:    { widthMain: 9,  widthAlt: 7,   alphaMain: 1, alphaAlt: 0.85, headMain: 22, headAlt: 19, glow: 14 }
  };
  function arrowStyleId(value2) {
    return ARROW_STYLES[value2] ? value2 : "classic";
  }
  function arrowCountId(value2) {
    if (value2 === undefined || value2 === null || value2 === "") return 3;
    const n = Math.round(Number(value2));
    return Number.isFinite(n) ? Math.max(1, Math.min(3, n)) : 3;
  }
  var BOOK_SVG = '<svg viewBox="0 0 24 24" style="width:64%;height:64%;display:block;fill:currentColor" aria-hidden="true"><path d="M4 5.2C4 4.5 4.5 4 5.2 4H9c1.2 0 2.3.5 3 1.3.7-.8 1.8-1.3 3-1.3h3.8c.7 0 1.2.5 1.2 1.2V17c0 .7-.5 1.2-1.2 1.2H15c-1.2 0-2.3.5-3 1.3-.7-.8-1.8-1.3-3-1.3H5.2C4.5 18.2 4 17.7 4 17V5.2zm2 1.3V16h3c1 0 1.9.3 2.6.9V7.2c-.5-.5-1.3-.7-2.2-.7H6zm11.4 9.5V6.5h-2.8c-.9 0-1.7.2-2.2.7v9.7c.7-.6 1.6-.9 2.6-.9h2.4z"/></svg>';
  var overlayPlanSig = "";

  function lineScoreValue(line) {
    if (!line) return null;
    if (line.mate !== undefined) return line.mate > 0 ? 100000 - line.mate * 100 : -100000 - line.mate * 100;
    return line.cp !== undefined ? line.cp : null;
  }

  function moveIsCheckmate(fen, uci) {
    try {
      const c = new Chess(fen);
      const m = c.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] });
      return !!m && c.isCheckmate();
    } catch {
      return false;
    }
  }

  function classifyMoveBadge(item, best, second) {
    const line = item.line;
    if (item.selected && ["book", "recorded"].includes(host.dataset.moveSource ?? "")) return "book";
    // "#" is only for a real checkmate move on the board, never for a positive mate score in the PV
    if (moveIsCheckmate(current, item.move)) return "checkmate";
    // sound sacrifice that keeps the evaluation = Brilliant (same test the Pro sacrifice hunt uses)
    if (best) {
      try {
        if (sacrificeCandidate(current, line, best)) return "brilliant";
      } catch {
      }
    }
    if (item.selected && sacrifice && sacrifice.move === item.move) return "brilliant";
    // no engine evaluation => no designation => show nothing on the square
    if (!line || lineScoreValue(line) === null) return "";
    if (best && line.rank === best.rank) {
      // the best line is far ahead of every alternative = Great move (only good move)
      const bestScore = lineScoreValue(best), secondScore = lineScoreValue(second);
      if (second && bestScore !== null && secondScore !== null && bestScore - secondScore >= 150) return "great";
      return "best";
    }
    const bestScore = lineScoreValue(best), ownScore = lineScoreValue(line);
    if (bestScore === null) return "";
    const loss = bestScore - ownScore;
    if (loss <= 50) return "";
    if (loss <= 100) return "inaccuracy";
    if (loss <= 300) return "mistake";
    return "blunder";
  }

  function setBadge(node2, square, kind) {
    node2.dataset.square = square || "";
    if (!square || !kind || !BADGE_STYLES[kind]) {
      node2.style.display = "none";
      node2.style.backgroundColor = "";
      node2.innerHTML = "";
      delete node2.dataset.kind;
      delete node2.dataset.label;
      return;
    }
    const info = BADGE_STYLES[kind];
    node2.style.backgroundColor = info.color;
    node2.innerHTML = kind === "book" ? BOOK_SVG : info.glyph;
    node2._ratio = info.ratio;
    node2.dataset.kind = kind;
    node2.dataset.label = info.label;
    node2.setAttribute("aria-label", info.label);
  }

  function syncOverlayItems(items) {
    // one destination marker per unique destination square; selected line first, then by rank
    const ordered = [...items].sort((a, b) => Number(b.selected) - Number(a.selected) || (a.rank || 99) - (b.rank || 99));
    const dests = [];
    for (const item of ordered) {
      const sq = item.move.slice(2, 4);
      if (!dests.some((d) => d.sq === sq)) dests.push({ sq, item });
      if (dests.length >= destMarkers.length) break;
    }
    destMarkers.forEach((marker, i) => { marker.dataset.square = dests[i]?.sq ?? ""; });
    const sig = [
      current, selectedMove, host.dataset.moveSource || "",
      host.dataset.engineMove || "", sacrifice?.move || "",
      ...items.map((it) => `${it.move}:${it.rank}:${it.selected ? 1 : 0}:${it.line ? `${it.line.depth}:${it.line.cp ?? ""}:${it.line.mate ?? ""}:${it.line.pv?.length ?? 0}` : "x"}`)
    ].join("|");
    if (sig === overlayPlanSig) return;
    overlayPlanSig = sig;
    const ranked = [...lines.values()].sort((a, b) => a.rank - b.rank);
    const best = ranked[0], second = ranked[1];
    dests.forEach((d, i) => setBadge(badges[i], d.sq, classifyMoveBadge(d.item, best, second)));
    for (let i = dests.length; i < badges.length; i++) setBadge(badges[i], "", "");
  }

  function playSound(kind = "move") {
    if (!soundEnabled || streamProof) return;
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.connect(g);
      g.connect(ctx.destination);
      const freq = kind === "best" ? 880 : kind === "error" ? 220 : 440;
      o.frequency.value = freq;
      o.type = kind === "best" ? "triangle" : "sine";
      g.gain.setValueAtTime(0.08 * soundVolume, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(1e-3, ctx.currentTime + 0.15);
      o.start();
      o.stop(ctx.currentTime + 0.15);
    } catch {
    }
  }

  // Visible arrows: the chosen move first (accent, always on top), then up to arrowCount-1
  // alternative engine lines in rank order. Turning alternatives off leaves only the chosen move.
  function pickArrowItems(allItems) {
    if (!allItems.length) return [];
    const mainIdx = allItems.findIndex((it) => it.selected);
    const main = mainIdx >= 0 ? allItems[mainIdx] : allItems[0];
    const alts = allItems.filter((it) => it !== main).sort((a, b) => (a.rank || 99) - (b.rank || 99));
    const max = showAlternatives ? arrowCountId(arrowCount) : 1;
    const out = [{ ...main, slot: 0 }];
    for (const alt of alts) {
      if (out.length >= max) break;
      out.push({ ...alt, slot: out.length });
    }
    return out;
  }
  var arrowFrameSig = "";
  function hideArrowCanvas() {
    if (arrowCanvas.style.display !== "none") arrowCanvas.style.display = "none";
    arrowFrameSig = "";
  }
  function arrowPalette() {
    return [
      cssThemeVar("--accent") || "#22c55e",
      cssThemeVar("--arrow-2") || "#38bdf8",
      cssThemeVar("--arrow-3") || "#a78bfa"
    ];
  }

  function drawArrow() {
    // Only show arrows after the search is finished and the final decision is made.
    // Own turn: main + alternatives + dashed opponent-reply preview.
    // Opponent turn: one dashed prediction only; no opponent alternatives and no PV[1]
    // (which would otherwise predict the player's next move).
    const playerTurn = isPlayersTurn();
    const allItems = analysisSettled && playerTurn ? moveItems() : [];
    drawOverlay(allItems);
    const items = playerTurn ? pickArrowItems(allItems) : [];
    let replyUci = "";
    if (analysisSettled) replyUci = playerTurn ? predictedReplyUci() : opponentPredictionUci();
    if (streamProof || variantBlocked || !showArrow || !board || !board.isConnected || !allowedPage(location.pathname) || (!items.length && !replyUci)) {
      hideArrowCanvas();
      return;
    }
    const r = board.getBoundingClientRect();
    if (r.width <= 0 || r.height <= 0) {
      hideArrowCanvas();
      return;
    }
    const styleId = arrowStyleId(arrowStyle);
    const style = ARROW_STYLES[styleId];
    const palette = arrowPalette();
    const dpr = Math.max(1, Math.min(3, Number(window.devicePixelRatio) || 1));
    const vw = Math.max(1, window.innerWidth);
    const vh = Math.max(1, window.innerHeight);
    const pxW = Math.max(1, Math.round(vw * dpr));
    const pxH = Math.max(1, Math.round(vh * dpr));
    // Skip redundant full-window redraws (tick runs 10x per second): only redraw when the
    // arrows, geometry, viewport, DPR, style or theme colors actually change.
    const sig = [
      Math.round(r.left * 100) / 100, Math.round(r.top * 100) / 100,
      Math.round(r.width * 100) / 100, Math.round(r.height * 100) / 100,
      flipped ? 1 : 0, playerTurn ? "own" : "opp", styleId, palette.join(","), dpr, vw, vh, replyUci,
      items.map((it) => `${it.slot}:${it.move}:${it.rank || 0}:${it.selected ? 1 : 0}`).join("|")
    ].join(";");
    if (arrowFrameSig === sig && arrowCanvas.style.display === "block" && arrowCanvas.width === pxW && arrowCanvas.height === pxH) return;
    arrowFrameSig = sig;
    if (arrowCanvas.width !== pxW) arrowCanvas.width = pxW;
    if (arrowCanvas.height !== pxH) arrowCanvas.height = pxH;
    arrowCanvas.style.width = `${vw}px`;
    arrowCanvas.style.height = `${vh}px`;
    arrowCanvas.style.display = "block";
    const ctx = arrowCanvas.getContext("2d");
    if (!ctx) {
      hideArrowCanvas();
      return;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, vw, vh);
    // proportional sizing: 1.0 on a 640px board, clamped on tiny/huge boards
    const scale = Math.max(0.5, Math.min(2, Math.min(r.width, r.height) / 640));
    const centerOf = (sq) => {
      const box = squareBox(sq, flipped);
      return { x: r.left + (box.x + 6.25) / 100 * r.width, y: r.top + (box.y + 6.25) / 100 * r.height };
    };
    const paintArrow = (uci, color, lineWidth, headLen, alpha, dash, glow, shadowAmt) => {
      const from = centerOf(uci.slice(0, 2));
      const to = centerOf(uci.slice(2, 4));
      const dx = to.x - from.x, dy = to.y - from.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 1) return;
      const ux = dx / dist, uy = dy / dist;
      const px = -uy, py = ux;
      const notch = headLen * 0.82;
      const backX = to.x - ux * headLen, backY = to.y - uy * headLen;
      const half = headLen * 0.52;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      if (glow) {
        ctx.shadowColor = color;
        ctx.shadowBlur = glow * scale;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;
      } else {
        ctx.shadowColor = "rgba(0,0,0,.32)";
        ctx.shadowBlur = (shadowAmt || 0) * scale;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = (shadowAmt ? 1.2 : 0) * scale;
      }
      // shaft: straight line with a rounded tail, tucked under the arrowhead notch
      ctx.setLineDash(dash ? dash.map((v) => v * scale) : []);
      ctx.lineWidth = lineWidth;
      ctx.beginPath();
      ctx.moveTo(from.x, from.y);
      ctx.lineTo(to.x - ux * notch, to.y - uy * notch);
      ctx.stroke();
      // modern notched arrowhead, tip exactly on the destination square centre
      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.moveTo(to.x, to.y);
      ctx.lineTo(backX + px * half, backY + py * half);
      ctx.lineTo(to.x - ux * notch, to.y - uy * notch);
      ctx.lineTo(backX - px * half, backY - py * half);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };
    // predicted opponent reply: dashed theme accent, drawn behind the main/alternative arrows
    if (replyUci) paintArrow(replyUci, palette[0], Math.max(1.5, 6 * scale), Math.max(7, 18 * scale), 0.95, [9, 7], 0, 2);
    // alternatives first (lowest rank at the very back), chosen move last so it stays on top
    for (let i = items.length - 1; i >= 0; i--) {
      const item = items[i];
      const main = item.slot === 0;
      const color = main ? palette[0] : (palette[item.slot] || palette[1]);
      const lineWidth = Math.max(1.5, (main ? style.widthMain : style.widthAlt) * scale);
      const headLen = Math.max(7, (main ? style.headMain : style.headAlt) * scale);
      paintArrow(item.move, color, lineWidth, headLen, main ? style.alphaMain : style.alphaAlt, style.dash, style.glow, style.shadow);
    }
  }

  // Human-like jitter: offset clicks ±jitter pixels so every move looks slightly different
  function humanJitter(px, amount = 4) {
    return px + (Math.random() - 0.5) * 2 * amount;
  }
  function wait(ms) {
    return new Promise(function(resolve) { setTimeout(resolve, ms); });
  }

  function fireAt(x, y, ptype, mtype, buttons) {
    var pointerOpts = {
      bubbles: true, cancelable: true, composed: true,
      clientX: x, clientY: y, screenX: x + window.scrollX, screenY: y + window.scrollY,
      pointerId: 1, pointerType: "mouse", isPrimary: true,
      buttons: buttons, button: buttons > 0 ? 0 : 0,
      pressure: buttons > 0 ? 0.5 : 0,
      movementX: 0, movementY: 0, width: 1, height: 1
    };
    var mouseOpts = {
      bubbles: true, cancelable: true, composed: true,
      clientX: x, clientY: y, button: 0, buttons: buttons
    };
    var target = document.elementFromPoint(x, y) || board;
    target.dispatchEvent(new PointerEvent(ptype, pointerOpts));
    target.dispatchEvent(new MouseEvent(mtype, mouseOpts));
    if (target !== board && board) {
      board.dispatchEvent(new PointerEvent(ptype, pointerOpts));
      board.dispatchEvent(new MouseEvent(mtype, mouseOpts));
    }
  }
  function clickAt(pt) {
    var clickTarget = document.elementFromPoint(pt.x, pt.y) || board;
    clickTarget.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true, composed: true, clientX: pt.x, clientY: pt.y, button: 0, buttons: 0 }));
    if (clickTarget !== board && board) {
      board.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true, composed: true, clientX: pt.x, clientY: pt.y, button: 0, buttons: 0 }));
    }
  }
  function humanDelay(min, max) {
    return min + Math.random() * (max - min);
  }
  function bezierPoint(p0, p1, p2, p3, t) {
    const u = 1 - t;
    return {
      x: u * u * u * p0.x + 3 * u * u * t * p1.x + 3 * u * t * t * p2.x + t * t * t * p3.x,
      y: u * u * u * p0.y + 3 * u * u * t * p1.y + 3 * u * t * t * p2.y + t * t * t * p3.y
    };
  }
  // Curved, eased, slightly jittered cursor path (like a hand moving a mouse)
  async function glideMouse(from, to, opts = {}) {
    const dx = to.x - from.x, dy = to.y - from.y;
    const dist = Math.hypot(dx, dy) || 1;
    const nx = -dy / dist, ny = dx / dist;
    const bend = opts.bend ?? Math.min(70, Math.max(10, dist * 0.16));
    const off = (Math.random() - 0.5) * 2 * bend;
    const p1 = { x: from.x + dx * 0.33 + nx * off, y: from.y + dy * 0.33 + ny * off };
    const p2 = { x: from.x + dx * 0.67 + nx * off * 0.65, y: from.y + dy * 0.67 + ny * off * 0.65 };
    const steps = Math.max(opts.minSteps ?? 6, Math.min(opts.maxSteps ?? 20, Math.round(dist / 26) + 4));
    const buttons = opts.buttons ?? 0;
    for (let i = 1; i <= steps; i++) {
      if (opts.guard && !opts.guard()) return false;
      const raw = i / steps;
      const t = raw < 0.5 ? 2 * raw * raw : 1 - Math.pow(-2 * raw + 2, 2) / 2;
      const jitterAmt = (1 - raw) * 1.4;
      const pt = bezierPoint(from, p1, p2, to, t);
      const x = pt.x + (Math.random() - 0.5) * jitterAmt;
      const y = pt.y + (Math.random() - 0.5) * jitterAmt;
      fireAt(x, y, "pointermove", "mousemove", buttons);
      await wait((opts.minStep ?? 14) + Math.random() * (opts.stepJitter ?? 24));
    }
    lastMouse = { x: to.x, y: to.y };
    return true;
  }
  // ---- Auto drag speed: time control + live time pressure ----
  function clockSeconds() {
    let min = Infinity;
    const nodes = document.querySelectorAll('[class*="clock" i], [id*="clock" i], [data-test-el*="clock" i]');
    for (const n of nodes) {
      const t = (n.textContent || "").trim();
      if (t.length > 10) continue;
      const m = /^(\d{1,3}):([0-5]\d)(?:\.\d+)?$/.exec(t);
      if (!m) continue;
      const sec = Number(m[1]) * 60 + Number(m[2]);
      if (sec > 0 && sec <= 7200 && sec < min) min = sec;
    }
    return Number.isFinite(min) ? min : null;
  }
  function baseDragLevel() {
    const path = location.pathname.toLowerCase();
    const q = new URLSearchParams(location.search);
    const tc = Number(q.get("time") || q.get("timecontrol"));
    const total = Number.isFinite(tc) && tc > 0 ? tc : null;
    if (/bullet/.test(path) || (total !== null && total <= 180)) return 10;
    if (/blitz/.test(path) || (total !== null && total <= 300)) return 8;
    if (/classical/.test(path) || (total !== null && total > 900)) return 3;
    if (/rapid/.test(path) || (total !== null && total <= 900)) return 6;
    if (maxClockSeen > 0) {
      if (maxClockSeen <= 180) return 10;
      if (maxClockSeen <= 300) return 8;
      if (maxClockSeen > 900) return 3;
      return 6;
    }
    return 6;
  }
  function dragSpeedLevel() {
    if (dragSpeedMode === "manual") return Math.max(1, Math.min(10, Number(dragSpeed) || 6));
    let level = Math.max(1, Math.min(10, baseDragLevel() + (flipped ? -1 : 2)));
    const sec = clockSeconds();
    if (sec !== null) {
      if (sec > maxClockSeen) maxClockSeen = sec;
      if (sec < 20) level = 10;
      else if (sec < 45) level = Math.min(10, level + 4);
      else if (sec < 90) level = Math.min(10, level + 2);
      else if (sec < 180) level = Math.min(10, level + 1);
      if (maxClockSeen >= 60 && sec < maxClockSeen * 0.2) level = 10;
      else if (maxClockSeen >= 120 && sec < maxClockSeen * 0.4) level = Math.min(10, level + 2);
    }
    return level;
  }
  function dragTiming() {
    const level = dragSpeedLevel();
    const scale = [2.4, 2.0, 1.7, 1.4, 1.2, 1, 0.8, 0.58, 0.36, 0.18][level - 1];
    return { level, scale, minStep: Math.max(2, Math.round(14 * scale)), stepJitter: Math.max(1, Math.round(24 * scale)), maxSteps: level >= 9 ? 6 : 20 };
  }
  function urgentAutoMove() {
    if (!autoMoveEnabled || streamProof) return false;
    if (dragSpeedMode === "manual") return dragSpeed >= 9;
    return dragSpeedLevel() >= 9;
  }
  function autoMoveDelay() {
    const t = dragTiming();
    if (urgentAutoMove()) return humanMode ? 45 + Math.random() * 120 : 15 + Math.random() * 45;
    if (humanMode) {
      // Human-like timing: mostly quick, sometimes a short think, rarely longer.
      const roll = Math.random();
      const think = roll < 0.12 ? (900 + Math.random() * 1600) : roll < 0.45 ? (260 + Math.random() * 520) : (120 + Math.random() * 260);
      const modeBase = mode === "stealth" ? 1.15 : 1;
      return Math.max(80, Math.round(think * modeBase * Math.max(0.45, t.scale)));
    }
    const base = mode === "stealth" ? 800 + Math.random() * 1400 : 150 + Math.random() * 400;
    return Math.max(40, base * t.scale);
  }
  // Schedule the auto-move; the revision guard cancels it if the position changes first
  function scheduleAutoMove(delay) {
    if (!autoMoveEnabled || streamProof || dragInProgress || performance.now() < dragSuppressedUntil) return;
    const token = revision;
    setTimeout(() => {
      if (token !== revision || streamProof || !autoMoveEnabled) return;
      autoMovePiece();
    }, delay ?? autoMoveDelay());
  }

  async function autoMovePiece() {
    if (streamProof || !autoMoveEnabled || !board || !selectedMove || selectedMove.length < 4 || !analysisSettled) return;
    if (!isPlayersTurn()) return;
    const moveAtStart = selectedMove;
    const t = dragTiming();
    const scale = t.scale;
    const humanAuto = humanMode && autoMoveEnabled;
    dragInProgress = true;
    let released = false;
    let lastPt = null;
    const release = () => {
      if (released) return;
      released = true;
      try {
        if (lastPt) fireAt(lastPt.x, lastPt.y, "pointerup", "mouseup", 0);
      } catch {
      }
      dragInProgress = false;
      dragSuppressedUntil = performance.now() + (urgentAutoMove() ? 120 : 350);
      dirty = true;
    };
    try {
      var r = board.getBoundingClientRect();
      var sq = function(s) {
        var p = squareBox(s, flipped);
        var j = humanAuto ? 4.5 : 5;
        return {
          x: humanJitter(r.left + (p.x + 6.25) / 100 * r.width, j),
          y: humanJitter(r.top  + (p.y + 6.25) / 100 * r.height, j)
        };
      };
      var from = sq(moveAtStart.slice(0, 2));
      var to   = sq(moveAtStart.slice(2, 4));
      if (!humanMode) {
        fireAt(from.x, from.y, "pointerdown", "mousedown", 1);
        lastPt = from;
        await wait((50 + Math.random() * 60) * scale);
        var mid = {
          x: from.x + (to.x - from.x) * (0.3 + Math.random() * 0.2),
          y: from.y + (to.y - from.y) * (0.3 + Math.random() * 0.2)
        };
        fireAt(mid.x, mid.y, "pointermove", "mousemove", 1);
        lastPt = mid;
        await wait((30 + Math.random() * 50) * scale);
        fireAt(to.x, to.y, "pointermove", "mousemove", 1);
        lastPt = to;
        await wait((20 + Math.random() * 30) * scale);
        release();
        await wait(10 * scale);
        clickAt(to);
        return;
      }
      // Human mode: only Stream Safe or turning Auto-Move off can abort a drag.
      // Clock/animation churn must never bump revision and snap the piece back mid-drag.
      const alive = () => !streamProof && autoMoveEnabled;
      const start = lastMouse && Number.isFinite(lastMouse.x) ? { x: humanJitter(lastMouse.x, 6), y: humanJitter(lastMouse.y, 6) } : { x: r.left + Math.random() * r.width, y: r.top + Math.random() * r.height };
      if (Math.hypot(from.x - start.x, from.y - start.y) > 8) {
        if (!await glideMouse(start, { x: from.x + humanDelay(-3, 3), y: from.y + humanDelay(-3, 3) }, { minStep: t.minStep, stepJitter: t.stepJitter, maxSteps: t.maxSteps, guard: alive })) return;
      }
      await wait(humanDelay(90, 280) * scale);
      if (!alive()) return;
      fireAt(from.x, from.y, "pointerdown", "mousedown", 1);
      lastPt = from;
      await wait(humanDelay(70, 170) * scale);
      const dx = to.x - from.x, dy = to.y - from.y, len = Math.hypot(dx, dy) || 1;
      const overshoot = humanDelay(-3, 5);
      const dragTarget = { x: to.x + (dx / len) * overshoot + humanDelay(-2, 2), y: to.y + (dy / len) * overshoot + humanDelay(-2, 2) };
      if (!await glideMouse(from, dragTarget, { bend: humanDelay(8, 30), minStep: t.minStep, stepJitter: t.stepJitter, maxSteps: t.maxSteps, buttons: 1, guard: alive }) || !alive()) return;
      if (Math.random() < 0.5) await wait(humanDelay(25, 120) * scale);
      if (!alive()) return;
      fireAt(humanJitter(to.x, 2), humanJitter(to.y, 2), "pointermove", "mousemove", 1);
      lastPt = to;
      await wait(humanDelay(25, 90) * scale);
      if (!alive()) return;
      release();
      await wait(humanDelay(15, 45) * scale);
      if (alive()) clickAt(to);
    } catch(e) {
      // silent
    } finally {
      release();
    }
  }
  function updateDragSpeedLabel() {
    const speedLabel = el("drag-speed-val");
    if (!speedLabel) return;
    const text = dragSpeedMode === "manual" ? String(dragSpeed) : "Auto \u00B7 L" + dragTiming().level;
    setTranslatedText(speedLabel, text);
    const slider = el("drag-speed");
    if (slider) {
      slider.disabled = dragSpeedMode !== "manual";
      if (slider.value !== String(dragSpeed)) slider.value = String(dragSpeed);
    }
    const modeSelect = el("drag-speed-mode");
    if (modeSelect && modeSelect.value !== dragSpeedMode) modeSelect.value = dragSpeedMode;
  }
  function syncErrorRateUI() {
    const rate = effectiveModeErrorRate(mode);
    const slider = _elReal("error-rate");
    const value = _elReal("error-rate-value");
    if (slider) {
      slider.value = String(rate);
      slider.setAttribute("aria-valuetext", rate + "%");
    }
    if (value) value.textContent = rate + "%";
  }
  function setModeErrorRate(value2, persist = true) {
    modeErrorOverrides[mode] = clampErrorRate(value2);
    syncErrorRateUI();
    if (persist) save();
    dirty = true;
  }
  function syncModePicker() {
    syncErrorRateUI();
    shadow.querySelectorAll("[data-set-mode]").forEach((btn) => {
      const on = btn.dataset.setMode === mode;
      btn.classList.toggle("active", on);
      btn.setAttribute("aria-checked", on ? "true" : "false");
    });
    const sel = el("mode");
    if (sel && sel.value !== mode) sel.value = mode;
    const lbl = el("mode-label");
    if (lbl) setTranslatedText(lbl, (MODES[mode] || MODES.expert).label);
  }
  function syncFocusPicker() {
    shadow.querySelectorAll("[data-set-focus]").forEach((btn) => {
      const on = btn.dataset.setFocus === studyFocus;
      btn.classList.toggle("active", on);
      btn.setAttribute("aria-checked", on ? "true" : "false");
    });
    const sel = el("study-focus");
    if (sel && sel.value !== studyFocus) sel.value = studyFocus;
    const lbl = el("focus-label");
    if (lbl) setTranslatedText(lbl, (STUDY_FOCI[studyFocus] || STUDY_FOCI.balanced).label);
  }
  function syncArrowControls() {
    const alts = _elReal("arrow-alts");
    if (alts) alts.checked = showAlternatives;
    const reply = _elReal("arrow-reply");
    if (reply) reply.checked = showReply;
    const count = arrowCountId(arrowCount);
    shadow.querySelectorAll("[data-arrow-count]").forEach((btn) => {
      const on = Number(btn.dataset.arrowCount) === count;
      btn.classList.toggle("active", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      btn.disabled = !showAlternatives;
    });
    const styleSel = _elReal("arrow-style");
    if (styleSel) styleSel.value = arrowStyleId(arrowStyle);
  }
  // Switching mode only applies that archetype's sound preset. The active theme/accent is
  // always owned by the user and is never changed by a mode switch (profiles still restore it).
  function applyModePreset(id) {
    const p = MODES[id] || MODES.expert;
    if (p.sound) {
      soundEnabled = p.sound.enabled !== false;
      soundVolume = volumeId(p.sound.volume);
    }
  }
  function selectMode(value2) {
    mode = modeId(value2);
    applyModePreset(mode);
    resetAutoPick();
    renderOpeningOptions();
    el("opening").value = openingId(openingPref);
    syncModePicker();
    syncFocusPicker();
    save();
    if (auto) analyze();
    else {
      cancel();
      status = "Mode updated";
      render();
    }
  }
  function selectFocus(value2) {
    const next = focusId(value2);
    if (next === studyFocus) {
      syncFocusPicker();
      return;
    }
    studyFocus = next;
    syncFocusPicker();
    save();
    if (auto) analyze();
    else {
      cancel();
      render();
    }
  }
  // ---- Engine status row (hero) ----
  var ENGINE_PHASE_LABEL = { idle: "Idle", starting: "Starting", searching: "Searching", ready: "Ready", error: "Error" };
  function engineStateLabel() {
    return ENGINE_PHASE_LABEL[enginePhase] || "Idle";
  }
  function formatKnps(nps) {
    const n = Math.max(0, Number(nps) || 0);
    const unit = lang === "ru" ? " тыс. узл./с" : " kN/s";
    if (!n) return "0" + unit;
    if (n >= 1e5) return Math.round(n / 1e3) + unit;
    return (n / 1e3).toFixed(1) + unit;
  }
  function formatNodes(n) {
    if (n >= 1e6) return (n / 1e6).toFixed(2) + "M";
    if (n >= 1e3) return (n / 1e3).toFixed(1) + "k";
    return String(n);
  }
  function engineDepthLabel() {
    if (!engineDepth) return "d0";
    return engineTargetDepth && engineTargetDepth > 0 ? `d${engineDepth}/${engineTargetDepth}` : `d${engineDepth}`;
  }
  function engineStatusSnapshot() {
    return {
      backend: engineBackend || "",
      phase: enginePhase,
      state: engineStateLabel(),
      depth: engineDepth,
      targetDepth: engineTargetDepth,
      seldepth: engineSeldepth,
      nps: engineNps,
      nodes: engineNodes,
      time: engineTime,
      hashfull: engineHashfull
    };
  }
  // Write dynamic text straight into its final language (RU never flashes English first).
  // Optional third argument supplies an already-composed Russian string for composite text.
  function setTranslatedText(node, text, translated) {
    if (!node) return;
    const src = String(text == null ? "" : text);
    const out = translated !== void 0 ? String(translated) : (lang === "ru" ? ruTranslate(src) : src);
    if (node.textContent !== out) node.textContent = out;
    const tn = node.firstChild;
    if (tn && tn.nodeType === 3 && !tn.nextSibling) {
      tn._ruSrcFull = src;
      tn._ruOut = out !== src ? out : null;
    }
  }
  function renderEngineStatus() {
    const box = _elReal("engine-status");
    if (!box) return;
    box.dataset.phase = enginePhase;
    setTranslatedText(_elReal("engine-state"), engineStateLabel());
    setTranslatedText(_elReal("engine-depth"), engineDepthLabel());
    setTranslatedText(_elReal("engine-nps"), formatKnps(engineNps));
    const tr = (s) => lang === "ru" ? ruTranslate(s) : s;
    const parts = [];
    parts.push(`${tr("Engine")}: Stockfish${engineBackend ? " \xB7 " + engineBackend : " \xB7 " + tr("not started yet")}`);
    parts.push(`${tr("State")}: ${tr(engineStateLabel())}${engineDepth ? " \xB7 " + tr("depth") + " " + engineDepth : ""}${engineTargetDepth ? (engineDepth ? " / " + engineTargetDepth : " \xB7 " + tr("target depth") + " " + engineTargetDepth) : ""}${engineSeldepth ? " \xB7 " + tr("seldepth") + " " + engineSeldepth : ""}`);
    parts.push(`${tr("Speed")}: ${formatKnps(engineNps)}${engineNodes ? " \xB7 " + formatNodes(engineNodes) + " " + tr("nodes") : ""}${engineTime ? " \xB7 " + (engineTime / 1e3).toFixed(2) + " " + tr("sec") : ""}`);
    if (engineHashfull) parts.push(`${tr("Hash")}: ${(engineHashfull / 10).toFixed(1)}%`);
    const title = parts.join("\n");
    if (box.title !== title) box.title = title;
  }
  function predictedReplyUci() {
    if (!showReply || !current || !selectedLine || !Array.isArray(selectedLine.pv) || selectedLine.pv.length < 2) return "";
    try {
      const pv = legalPV(current, selectedLine.pv.slice(0, 2));
      return pv.length === 2 ? pv[1].uci : "";
    } catch {
      return "";
    }
  }
  // While the opponent is to move, the same dashed prediction layer becomes a single
  // prediction of their move. Use raw MultiPV rank 1 rather than the mode/humanized
  // selectedMove; fall back to the settled book/selected move when no PV lines exist.
  function opponentPredictionUci() {
    if (!showReply || !current) return "";
    try {
      const ranked = [...lines.values()].sort((a, b) => a.rank - b.rank);
      const uci = ranked[0]?.pv?.[0] || selectedLine?.pv?.[0] || selectedMove || "";
      if (!uci || !/^[a-h][1-8][a-h][1-8][qrbn]?$/.test(uci)) return "";
      const pv = legalPV(current, [uci]);
      return pv.length ? pv[0].uci : "";
    } catch {
      return "";
    }
  }
  // Hero/popup should show the user's chosen recommendation on their turn and the
  // raw engine prediction while the opponent is to move.
  function heroMoveUci() {
    if (!current) return "";
    return isPlayersTurn() ? selectedMove : opponentPredictionUci();
  }
  function heroLine() {
    if (isPlayersTurn()) return selectedLine;
    return [...lines.values()].sort((a, b) => a.rank - b.rank)[0] || selectedLine;
  }
  function render() {
    host.dataset.fen = current;
    host.dataset.turn = current ? (isPlayersTurn() ? "player" : "opponent") : "";
    const variantNotice = _elReal("variant-notice");
    if (variantNotice) variantNotice.hidden = !variantBlocked;
    const variantBody = _elReal("variant-body");
    if (variantBody) variantBody.dataset.variant = variantKey || "";
    renderEngineStatus();
    updateDragSpeedLabel();
    host.dataset.mode = mode;
    host.dataset.focus = studyFocus;
    const settings = searchSettings(mode, depth);
    const modeHintSrc = `${settings.description}. Skill ${settings.skill}/20 \xB7 depth \u2264 ${settings.depth} \xB7 ${settings.time / 1e3}s \xB7 ${settings.hash}MB hash \xB7 ${STUDY_FOCI[studyFocus].label} focus.`;
    const modeHintRu = `${ruTranslate(settings.description)}. Сила ${settings.skill}/20 \xB7 глубина \u2264 ${settings.depth} \xB7 ${settings.time / 1e3} с \xB7 ${settings.hash} МБ хеш \xB7 ${ruTranslate(STUDY_FOCI[studyFocus].label)}: фокус.`;
    setTranslatedText(el("mode-hint"), modeHintSrc, lang === "ru" ? modeHintRu : void 0);
    setTranslatedText(el("status"), status);
    setTranslatedText(el("board"), boardStatus);
    const playerTurnNow = isPlayersTurn();
    const displayMove = heroMoveUci();
    const displayLine = heroLine();
    const pv = displayMove && current ? legalPV(current, [displayMove]) : [];
    const bestText = pv[0]?.san ?? "\u2014";
    if (el("best").textContent !== bestText) el("best").textContent = bestText;
    if (playerTurnNow && bestText !== "\u2014" && bestText !== lastBestMove) {
      lastBestMove = bestText;
      playSound("best");
    }
    setTranslatedText(el("turn"), current ? `${current.split(" ")[1] === "w" ? "White" : "Black"} to move` : "Waiting for verified position");
    let evalPct = 50;
    if (displayLine) {
      if (displayLine.mate !== void 0) {
        evalPct = displayLine.mate > 0 ? 95 : 5;
      } else if (displayLine.cp !== void 0) {
        const v = Math.max(-8, Math.min(8, displayLine.cp / 100));
        evalPct = 50 + v * 5;
      }
    }
    el("evalfill").style.width = `${evalPct}%`;
    el("tactic").classList.toggle("found", playerTurnNow && (!!sacrifice || host.dataset.moveSource === "opening" || !!styleNote));
    setTranslatedText(el("tactic"), !playerTurnNow
      ? (displayMove ? "Opponent prediction · not a move instruction" : "")
      : (styleNote || (sacrifice ? `!! Sound sacrifice candidate: ${sacrifice.san} invests a ${sacrifice.piece}. Near-best at depth ${sacrifice.depth}.` : "")));
    el("tactic").title = "";
    renderOpeningHint();
    renderProfileHint();
    el("coach-panel").hidden = !current;
    if (current) {
      const guide = coaching(current, displayMove, displayLine?.pv ?? [], studyFocus);
      if (playerTurnNow && guide.promotion && selectedMove.length === 5) promotionAdvice = { from: selectedMove.slice(0, 2), to: selectedMove.slice(2, 4), color: current.split(" ")[1], message: guide.promotion, fen: current };
      const promotion = playerTurnNow ? (guide.promotion || (promotionInProgress ? promotionAdvice?.message : "") || "") : "";
      if (!playerTurnNow) {
        setTranslatedText(el("action"), displayMove
          ? "Opponent's turn — the dashed theme-colored arrow is a prediction of their move. Your move hints return on your turn."
          : "Waiting for opponent prediction.");
      } else {
        setTranslatedText(el("action"), selectedMove ? guide.action : promotionInProgress ? "Choose the promotion piece shown below." : "Waiting for a move recommendation.");
      }
      setTranslatedText(el("promotion"), promotion);
      el("promotion").hidden = !promotion;
      setTranslatedText(el("study-note"), guide.focusNote);
      setTranslatedText(el("material"), guide.material);
      setTranslatedText(el("continuation"), guide.continuation);
      const plansEl = _elReal("plans");
      const plansSig = lang + "\u001f" + guide.plans.join("\u001f");
      if (plansEl && plansEl.dataset.sig !== plansSig && typeof plansEl.replaceChildren === "function") {
        plansEl.dataset.sig = plansSig;
        plansEl.replaceChildren(...guide.plans.map((text) => {
          const item = document.createElement("li");
          item.style.cssText = "border:0;padding:3px 0;font-size:11px";
          setTranslatedText(item, text);
          return item;
        }));
      }
    } else {
      setTranslatedText(el("action"), promotionInProgress ? "Choose the promotion piece shown below." : "");
      setTranslatedText(el("promotion"), promotionInProgress ? promotionAdvice?.message ?? "" : "");
      el("promotion").hidden = !promotionInProgress;
    }
    // PocketFish v3 UI state sync
    var soundBtn = el("btn-sound");
    if (soundBtn) { soundBtn.classList.toggle("on", soundEnabled); soundBtn.setAttribute("aria-pressed", soundEnabled ? "true" : "false"); }
    var arrowBtn = el("btn-arrow");
    if (arrowBtn) { arrowBtn.classList.toggle("on", showArrow); arrowBtn.setAttribute("aria-pressed", showArrow ? "true" : "false"); }
    syncArrowControls();
    var autoMoveBtn = el("btn-automove");
    if (autoMoveBtn) { autoMoveBtn.classList.toggle("on", autoMoveEnabled); autoMoveBtn.setAttribute("aria-pressed", autoMoveEnabled ? "true" : "false"); }
    var streamBtn = el("btn-stream");
    if (streamBtn) {
      streamBtn.classList.toggle("on", streamProof);
      setTranslatedText(el("stream-btn-label"), streamProof ? "Stream Safe is on" : "Hide panel now");
    }
    var streamEye = el("stream-eye");
    if (streamEye) { streamEye.classList.toggle("armed", streamProof); streamEye.setAttribute("aria-pressed", streamProof ? "true" : "false"); }
    // color badge in header
    var badge = el("color-badge");
    if (badge) { badge.innerHTML = (lang === "ru" ? "вы играете за <b>" : "playing as <b>") + (lang === "ru" ? (flipped ? "чёрных" : "белых") : (flipped ? "Black" : "White")) + "</b>"; }
    syncModePicker();
    syncFocusPicker();
    // move score
    if (el("move-score") && displayLine) { setTranslatedText(el("move-score"), scoreLabel(displayLine, current ? current.split(" ")[1] : "w")); }
    else if (el("move-score")) { setTranslatedText(el("move-score"), ""); }
    renderSession();
  }
  function beginEngineSearch() {
    const c = tracker.chess ?? new Chess(current);
    collector = new MultiPV(Math.min(3, c.moves().length));
    engineFailed = false;
    analysisSettled = false;
    searchInFlight = true;
    activePositionKey = fenKey(current);
    activeSettingsKey = analysisSignature();
    clearTimeout(searchWatchdog);
    const urgent = urgentAutoMove();
    const budget = urgent ? 1200 : Math.min(45e3, Math.max(12e3, searchSettings(mode, depth).time + 10e3));
    const token = revision;
    searchWatchdog = setTimeout(() => finishStalledSearch(token), budget);
    status = "Analyzing\u2026";
    const sendDepth = urgent ? Math.max(1, 8 - (MODES[mode].depthBoost || 0)) : depth;
    enginePhase = "starting";
    engineDepth = 0;
    engineTargetDepth = sendDepth;
    engineSeldepth = 0;
    engineNps = 0;
    engineNodes = 0;
    engineTime = 0;
    engineHashfull = 0;
    command({ id: revision, fen: current, depth: sendDepth, mode });
    render();
  }
  function finishStalledSearch(token) {
    if (token !== revision || !current || analysisSettled || streamProof) return;
    if (fenKey(current) !== activePositionKey) return;
    command({ stop: true });
    const c = new Chess(current);
    const pool = [...lines.values()].map((l) => l.pv[0]).filter((uci) => /^[a-h][1-8][a-h][1-8][qrbn]?$/.test(uci));
    const first = c.moves({ verbose: true })[0];
    const fallback = first ? first.from + first.to + (first.promotion ?? "") : "";
    settleRecommendation(pool[0] ?? fallback, "Analysis ready (time limit)");
  }
  function settleOpeningBook(book) {
    engineFailed = false;
    analysisSettled = true;
    selectedMove = book.move;
    selectedLine = void 0;
    sacrifice = void 0;
    styleNote = book.note;
    enginePhase = "ready";
    engineDepth = 0;
    engineTargetDepth = 0;
    engineSeldepth = 0;
    engineNps = 0;
    engineNodes = 0;
    engineTime = 0;
    engineHashfull = 0;
    host.dataset.moveSource = "opening";
    host.dataset.recordedGame = "";
    host.dataset.engine = "opening-book";
    source.dataset.square = book.move.slice(0, 2);
    dest.dataset.square = book.move.slice(2, 4);
    status = "Opening book move ready";
    finalizePendingStats(null, fenKey(current));
    render();
    draw();
    drawArrow();
    playSound("best");
    scheduleAutoMove();
  }
  function analyze() {
    if (streamProof) return;
    if (variantBlocked || (hostIsLichess() && !lichessVariantAllowed(lichessVariantKey()))) {
      variantBlocked = true;
      status = "Standard chess only";
      boardStatus = `Unsupported Lichess variant${variantKey ? ": " + variantKey : ""} · engine disabled`;
      render();
      return;
    }
    const sig = analysisSignature();
    if (activeSettingsKey === sig && (searchInFlight || analysisSettled)) return;
    cancel();
    activePositionKey = fenKey(current);
    activeSettingsKey = sig;
    if (!current || !allowedPage(location.pathname)) {
      status = "Waiting for verified position";
      render();
      return;
    }
    const c = tracker.chess ?? new Chess(current);
    if (c.isGameOver()) {
      status = c.isCheckmate() ? "Checkmate" : c.isStalemate() ? "Stalemate" : c.isThreefoldRepetition() ? "Draw by repetition" : "Draw / game over";
      let terminalWhite = null;
      try {
        const winner = gameTerminalWinner(c);
        terminalWhite = winner === "draw" ? 0 : winner === "w" ? MATE_CP : winner === "b" ? -MATE_CP : null;
      } catch {
      }
      finalizePendingStats(terminalWhite, fenKey(current));
      render();
      return;
    }
    const bookOpening = openingBookMove(current);
    if (bookOpening) {
      settleOpeningBook(bookOpening);
      return;
    }
    beginEngineSearch();
  }
  // Legal move sequences (1-2 plies) that turn prevFen into nextFen; used to spot the move just played on the board.
  function movesBetween(prevFen, nextFen) {
    try {
      const prev = validFen(prevFen), next = validFen(nextFen);
      if (!prev || !next) return [];
      const target = next.split(" ")[0];
      const c = new Chess(prev);
      if (c.fen().split(" ")[0] === target) return [];
      let visited = 0;
      for (let depth2 = 1; depth2 <= 2; depth2++) {
        const matches = [];
        const search = (left, path) => {
          if (++visited > 5e3) return;
          if (!left) {
            if (c.fen().split(" ")[0] === target) matches.push(path);
            return;
          }
          for (const m of c.moves({ verbose: true })) {
            c.move(m);
            search(left - 1, path.concat({ uci: m.from + m.to + (m.promotion ?? ""), san: m.san, color: m.color }));
            c.undo();
          }
        };
        search(depth2, []);
        if (matches.length === 1) return matches[0];
        if (matches.length > 1) return [];
      }
    } catch {
    }
    return [];
  }
  function setPosition(fen) {
    const key = fenKey(fen);
    if (key === activePositionKey) {
      if (fen !== current) current = fen;
      if (status === "Waiting for board to settle") {
        status = analysisSettled ? "Analysis ready" : searchInFlight ? "Analyzing\u2026" : "Position synchronized";
        render();
      }
      return;
    }
    if (fen !== current) {
      if (promotionAdvice?.fen !== fen) promotionAdvice = null;
      current = fen;
    }
    cancel();
    activePositionKey = key;
    status = "Position synchronized";
    if (auto) analyze();
    else render();
  }
  chrome.runtime.onMessage.addListener((data, sender, reply) => {
    if (sender.id !== chrome.runtime.id) return;
    if (data?.type === "CV_STATUS" || data?.type === "CV_RESTORE") {
      if (data.type === "CV_RESTORE") {
        if (streamProof) setStreamProof(false);
        shadow.querySelector("main").hidden = false;
        const collapseBtn = el("collapse");
        if (collapseBtn) { collapseBtn.classList.remove("collapsed"); collapseBtn.setAttribute("aria-expanded", "true"); }
        dirty = true;
        tick();
      }
      const statusMove = heroMoveUci();
      const statusLine = heroLine();
      const bestNow = current && statusMove ? (legalPV(current, [statusMove])[0]?.san || "") : "";
      reply({
        version: chrome.runtime.getManifest().version,
        path: location.pathname,
        permitted: allowedPage(location.pathname),
        panelVisible: host.isConnected && !host.hidden,
        boardDetected: !!board,
        status,
        boardStatus,
        best: bestNow,
        turn: current ? `${current.split(" ")[1] === "w" ? "White" : "Black"} to move` : "",
        score: statusLine ? scoreLabel(statusLine, current ? current.split(" ")[1] : "w") : "",
        streamSafe: !!streamProof,
        variantSupported: !variantBlocked,
        variant: variantKey,
        engine: engineStatusSnapshot()
      });
      return;
    }
    if (sender.id !== chrome.runtime.id || data?.nonce !== nonce || data.type !== "CV_ENGINE") return;
    if (streamProof) return;
    const e = { data };
    if (e.data.backend) {
      engineBackend = String(e.data.backend);
      if (el("backend")) el("backend").textContent = `Stockfish \xB7 ${e.data.backend}`;
      host.dataset.engine = String(e.data.backend);
      renderEngineStatus();
    }
    if (e.data.restarting) {
      lines.clear();
      selectedMove = "";
      selectedLine = void 0;
      sacrifice = void 0;
      styleNote = "";
      analysisSettled = false;
      enginePhase = "starting";
      engineDepth = 0;
      engineTargetDepth = 0;
      engineSeldepth = 0;
      engineNps = 0;
      engineNodes = 0;
      engineTime = 0;
      engineHashfull = 0;
      collector = new MultiPV(current ? Math.min(3, new Chess(current).moves().length) : 3);
      source.dataset.square = "";
      dest.dataset.square = "";
      status = "Starting compatibility engine\u2026";
      draw();
      render();
      drawArrow();
    }
    if (e.data.error) {
      try { abortReviewPassWithError(String(e.data.error)); } catch {
      }
      cancel();
      engineFailed = true;
      enginePhase = "error";
      status = String(e.data.error);
      render();
      return;
    }
    // Post-game deep-review requests carry their own ids and are routed separately,
    // so they never touch the live analysis revision/lines/current state.
    if (routeReviewEngineData(e.data)) return;
    if (e.data.id !== revision || !current || !activePositionKey) return;
    const line = String(e.data.line ?? "");
    const info = parseInfo(line);
    if (info && info.rank <= 3 && !info.bound && legalPV(current, info.pv).length) {
      enginePhase = "searching";
      engineDepth = info.depth;
      if (info.seldepth !== void 0) engineSeldepth = info.seldepth;
      if (info.nps !== void 0) engineNps = info.nps;
      if (info.nodes !== void 0) engineNodes = info.nodes;
      if (info.time !== void 0) engineTime = info.time;
      if (info.hashfull !== void 0) engineHashfull = info.hashfull;
      renderEngineStatus();
      const complete = collector.push(info);
      if (!complete) return;
      lines = new Map(complete.map((line2) => [line2.rank, line2]));
      render();
      drawArrow();
    } else if (line.startsWith("bestmove")) {
      settleRecommendation(line.split(/\s+/)[1] ?? "", "Analysis ready");
    }
  });
  function settleRecommendation(uci, finalStatus) {
    if (!current) return;
    host.dataset.engineMove = uci;
    clearTimeout(searchWatchdog);
    searchWatchdog = 0;
    searchInFlight = false;
    enginePhase = "ready";
    const humanAuto = humanMode && autoMoveEnabled;
    const humanity = mode === "stealth" ? (humanAuto ? 75 : 70) : (humanAuto ? 62 : 0);
    const pick = chooseRecommendation(current, mode, uci, [...lines.values()], humanity, studyFocus);
    analysisSettled = !!pick;
    activePositionKey = fenKey(current);
    activeSettingsKey = analysisSignature();
    if (pick) {
      selectedMove = pick.move;
      selectedLine = pick.line;
      sacrifice = pick.sacrifice;
      styleNote = pick.note ?? "";
      host.dataset.moveSource = pick.source ?? "engine";
      source.dataset.square = pick.move.slice(0, 2);
      dest.dataset.square = pick.move.slice(2, 4);
      status = finalStatus || "Analysis ready";
      playSound("best");
      drawArrow();
      scheduleAutoMove();
    } else {
      engineFailed = true;
      enginePhase = "error";
      status = "No legal engine line";
    }
    finalizePendingStats(lineWhiteCp([...lines.values()].sort((a, b) => a.rank - b.rank)[0], current.split(" ")[1]), fenKey(current));
    draw();
    render();
    drawArrow();
  }
  window.addEventListener("message", (e) => {
    if (e.data?.nonce !== nonce) return;
    if (e.source === window && e.origin === location.origin && e.data.type === "CV_STATE") {
      bridgeFen = validFen(e.data.fen);
      if (!bridgeFen && typeof e.data.pgn === "string") try {
        const c = new Chess();
        c.loadPgn(e.data.pgn);
        bridgeFen = c.fen();
      } catch {
      }
      dirty = true;
    }
  });
  var resize = new ResizeObserver(() => {
    draw();
    drawArrow();
  });
  // ---- Session statistics (per game URL; player = bottom side of the board) ----
  var MATE_CP = 2000;
  var STATS_CPL_CAP = 1000;
  function sanitizeSessionStats(raw) {
    if (!raw || typeof raw !== "object" || raw.key !== sessionStorageKey()) return null;
    const moves = Math.max(0, Math.floor(Number(raw.moves) || 0));
    const clamp = (v, max) => Math.max(0, Math.min(max, Number(v) || 0));
    return {
      key: raw.key,
      moves,
      accSum: clamp(raw.accSum, moves * 100),
      cplSum: clamp(raw.cplSum, moves * STATS_CPL_CAP),
      mistakes: Math.floor(clamp(raw.mistakes, moves)),
      blunders: Math.floor(clamp(raw.blunders, moves)),
      result: ["w", "d", "l"].includes(raw.result) ? raw.result : ""
    };
  }
  function saveSessionStats() {
    if (!sessionLoaded) return;
    try {
      Promise.resolve(chrome.storage.local.set({ sessionStats: { ...sessionStats } })).catch(() => {});
    } catch {
    }
  }
  function resetSessionStats(persist = true) {
    sessionStats = freshSessionStats();
    pendingStatsMove = null;
    sessionTouched = true;
    renderSession();
    if (persist) {
      try {
        Promise.resolve(chrome.storage.local.set({ sessionStats: { ...sessionStats } })).catch(() => {});
      } catch {
      }
    }
  }
  function renderSession() {
    const moves = sessionStats.moves;
    setTranslatedText(_elReal("sess-acc"), moves ? (sessionStats.accSum / moves).toFixed(1) + "%" : "\u2014");
    setTranslatedText(_elReal("sess-cpl"), moves ? String(Math.round(sessionStats.cplSum / moves)) : "\u2014");
    setTranslatedText(_elReal("sess-mis"), String(sessionStats.mistakes));
    setTranslatedText(_elReal("sess-bl"), String(sessionStats.blunders));
    const r = sessionStats.result;
    setTranslatedText(_elReal("sess-wdl"), `${r === "w" ? 1 : 0} / ${r === "d" ? 1 : 0} / ${r === "l" ? 1 : 0}`);
    const wdl = _elReal("sess-wdl");
    if (wdl && wdl.dataset.result !== (r || "")) wdl.dataset.result = r || "";
    let movesText = "";
    if (moves) {
      if (lang === "ru") {
        const m10 = moves % 10, m100 = moves % 100;
        const word = m10 === 1 && m100 !== 11 ? "ход" : m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14) ? "хода" : "ходов";
        movesText = `${moves} ${word}`;
      } else {
        movesText = `${moves} ${moves === 1 ? "move" : "moves"}`;
      }
    }
    setTranslatedText(_elReal("session-right"), movesText);
  }
  // ---- Game history / local review library ----
  var HISTORY_STORAGE_KEY = "gameHistory";
  var HISTORY_LIMIT = 100;
  var gameHistory = [];
  var historyLoaded = false;
  var reviewGame = null;
  var pendingReviewMove = null;
  var historyOpenId = null;

  function histEsc(value) {
    return String(value ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
  function reviewIdentity() {
    try {
      const site = hostIsLichess() ? "lichess" : hostIsChessCom() ? "chesscom" : "";
      if (!site) return null;
      let m = null;
      if (site === "lichess") {
        m = location.pathname.match(/\/game\/([A-Za-z0-9]+)/) || location.pathname.match(/^\/([A-Za-z0-9]{8,12})(?:\/|$)/);
      } else {
        m = location.pathname.match(/\/game\/(?:(live|daily|computer)\/)?(\d+)/);
        if (m) m = [m[0], m[2]];
      }
      if (!m || !m[1]) return null;
      const gameId = m[1];
      return { site, gameId, id: site + ":" + gameId, url: location.href.split("#")[0] };
    } catch {
      return null;
    }
  }
  function newReviewGame(id) {
    return {
      schema: 1, id: id.id, site: id.site, gameId: id.gameId, url: id.url,
      startedAt: new Date().toISOString(), endedAt: "", playerColor: flipped ? "b" : "w",
      result: "", opening: "", moves: [], summary: null, pgn: "",
      // Per-move classification counts (for auto-review summary)
      classificationCounts: { brilliant: 0, great: 0, best: 0, book: 0, inaccuracy: 0, mistake: 0, blunder: 0, checkmate: 0 }
    };
  }
  function resetReviewForPath() {
    pendingReviewMove = null;
    const id = reviewIdentity();
    reviewGame = id ? newReviewGame(id) : null;
  }
  function reviewOpeningName() {
    try {
      return openingPref && openingPref !== "auto" && OPENINGS[openingPref] ? OPENINGS[openingPref].name : "Auto / free play";
    } catch {
      return "";
    }
  }
  function recordReviewMove(move, prevFen, afterFen, settled) {
    if (!reviewGame || !move || !move.uci || !prevFen) return;
    try {
      const side = prevFen.split(" ")[1];
      const ranked = settled ? [...lines.values()].sort((a, b) => a.rank - b.rank) : [];
      const beforeWhite = settled ? lineWhiteCp(ranked[0], side) : null;
      let classification = "";
      try {
        const item = moveItems().find((it) => it.move === move.uci && it.line);
        if (item) classification = classifyMoveBadge(item, ranked[0], ranked[1]) || "";
      } catch {
      }
      // Update classification counts
      if (classification && reviewGame.classificationCounts) {
        reviewGame.classificationCounts[classification] = (reviewGame.classificationCounts[classification] || 0) + 1;
      }
      const rec = {
        ply: reviewGame.moves.length + 1,
        color: move.color,
        uci: move.uci,
        san: move.san || move.uci,
        from: move.uci.slice(0, 2),
        to: move.uci.slice(2, 4),
        promotion: move.uci[4] || "",
        beforeKey: fenKey(prevFen),
        afterKey: fenKey(afterFen),
        fenBefore: prevFen || "",
        fenAfter: afterFen || "",
        evalBefore: beforeWhite,
        evalAfter: null,
        cpl: null,
        accuracy: null,
        classification,
        bestUci: ranked[0]?.pv?.[0] || selectedMove || ""
      };
      reviewGame.moves.push(rec);
      pendingReviewMove = { index: reviewGame.moves.length - 1, afterKey: rec.afterKey, color: move.color, beforeWhite };
    } catch {
    }
  }
  function finalizeReviewMove(afterWhite, positionKey) {
    const p = pendingReviewMove;
    if (!p) return;
    pendingReviewMove = null;
    const rec = reviewGame?.moves?.[p.index];
    if (!rec || rec.afterKey !== positionKey) return;
    if (afterWhite === null || afterWhite === void 0) {
      if (!rec.classification) rec.classification = "book";
      return;
    }
    rec.evalAfter = afterWhite;
    if (p.beforeWhite === null || p.beforeWhite === void 0) return;
    const sign = p.color === "w" ? 1 : -1;
    const beforeCp = p.beforeWhite * sign;
    const afterCp = afterWhite * sign;
    const loss = Math.max(0, Math.min(STATS_CPL_CAP, beforeCp - afterCp));
    const diff = Math.max(0, cpToWinPercent(beforeCp) - cpToWinPercent(afterCp));
    const accuracy = Math.min(100, Math.max(0, 103.1668 * Math.exp(-0.04354 * diff) - 3.1669));
    rec.cpl = Math.round(loss * 10) / 10;
    rec.accuracy = Math.round(accuracy * 10) / 10;
    if (!rec.classification) {
      rec.classification = loss > 300 ? "blunder" : loss > 100 ? "mistake" : loss > 50 ? "inaccuracy" : loss <= 15 ? "best" : "good";
    }
  }
  var REVIEW_CLASS_KEYS = ["brilliant", "great", "best", "excellent", "good", "book", "inaccuracy", "mistake", "blunder", "checkmate"];
  function emptyReviewCounts() {
    const c = {};
    for (const k of REVIEW_CLASS_KEYS) c[k] = 0;
    return c;
  }
  function reviewSideStats(moves, color) {
    const sideMoves = (moves || []).filter((m) => !color || m.color === color);
    const rated = sideMoves.filter((m) => Number.isFinite(m.accuracy));
    const cplRated = sideMoves.filter((m) => Number.isFinite(m.cpl));
    const avg = (arr) => arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : null;
    const counts = emptyReviewCounts();
    for (const m of sideMoves) {
      if (m.classification && Object.prototype.hasOwnProperty.call(counts, m.classification)) counts[m.classification]++;
    }
    // CPL-based fallback for records whose badge classification is missing.
    const blunderFallback = sideMoves.filter((m) => m.classification !== "blunder" && Number.isFinite(m.cpl) && m.cpl > 300).length;
    const mistakeFallback = sideMoves.filter((m) => m.classification !== "mistake" && Number.isFinite(m.cpl) && m.cpl > 100 && m.cpl <= 300).length;
    const inaccuracyFallback = sideMoves.filter((m) => m.classification !== "inaccuracy" && Number.isFinite(m.cpl) && m.cpl > 50 && m.cpl <= 100).length;
    return {
      moves: sideMoves.length,
      accuracy: avg(rated.map((m) => m.accuracy)),
      cpl: avg(cplRated.map((m) => m.cpl)),
      counts,
      blunderFallback,
      mistakeFallback,
      inaccuracyFallback
    };
  }
  function reviewSummary(game) {
    const player = game.playerColor || "w";
    const opponent = player === "w" ? "b" : "w";
    const ps = reviewSideStats(game.moves, player);
    const os = reviewSideStats(game.moves, opponent);
    const pc = ps.counts;
    return {
      playerMoves: ps.moves,
      opponentMoves: os.moves,
      accuracy: ps.accuracy,
      cpl: ps.cpl,
      opponentAccuracy: os.accuracy,
      opponentCpl: os.cpl,
      counts: pc,
      opponentCounts: os.counts,
      brilliant: pc.brilliant,
      great: pc.great,
      best: pc.best,
      excellent: pc.excellent,
      good: pc.good,
      book: pc.book,
      inaccuracy: pc.inaccuracy + ps.inaccuracyFallback,
      mistakes: pc.mistake + ps.mistakeFallback,
      blunders: pc.blunder + ps.blunderFallback,
      checkmate: pc.checkmate,
      totalMoves: game.moves?.length || 0
    };
  }
  // Summary for display: recompute from moves, but keep stored summary fields as fallback
  // for imported/legacy records that carry aggregate stats without per-move values.
  function historySummary(game) {
    const fresh = reviewSummary(game);
    const stored = game.summary || {};
    for (const k of ["accuracy", "cpl", "opponentAccuracy", "opponentCpl"]) {
      if (!Number.isFinite(fresh[k]) && Number.isFinite(stored[k])) fresh[k] = stored[k];
    }
    if ((!fresh.playerMoves || fresh.playerMoves === 0) && Number.isFinite(stored.playerMoves)) fresh.playerMoves = stored.playerMoves;
    if ((!fresh.totalMoves || fresh.totalMoves === 0) && Number.isFinite(stored.totalMoves)) fresh.totalMoves = stored.totalMoves;
    if ((!fresh.mistakes) && Number.isFinite(stored.mistakes)) fresh.mistakes = stored.mistakes;
    if ((!fresh.blunders) && Number.isFinite(stored.blunders)) fresh.blunders = stored.blunders;
    return fresh;
  }
  function histOpeningInfo(g) {
    let name = g.opening || "";
    let eco = g.openingEco || "";
    if (!eco && name) {
      const m = name.match(/^(.+?)\s*\(([A-E]\d{2})\)\s*$/);
      if (m) { name = m[1]; eco = m[2]; }
    }
    if (!eco && name) {
      const found = Object.values(OPENINGS).find((o) => o.name === name);
      if (found) eco = found.eco;
    }
    if (!name) name = "Chess opening";
    return { name, eco };
  }
  function histOpeningLabel(g) {
    const info = histOpeningInfo(g);
    const name = lang === "ru" ? ruTranslate(info.name) : info.name;
    return info.eco ? `${name} (${info.eco})` : name;
  }
  function reviewPgnResult(game) {
    if (game.result === "d") return "1/2-1/2";
    if (game.result !== "w" && game.result !== "l") return "*";
    const playerWhite = game.playerColor !== "b";
    const playerWon = game.result === "w";
    return (playerWhite ? playerWon : !playerWon) ? "1-0" : "0-1";
  }
  function buildReviewPgn(game) {
    const date = (game.endedAt || game.startedAt || new Date().toISOString()).slice(0, 10).replace(/-/g, ".");
    const result = reviewPgnResult(game);
    const siteUrl = game.site === "lichess" ? "https://lichess.org" : "https://www.chess.com";
    const headers = [
      `[Event "PocketFish local game"]`,
      `[Site "${siteUrl}"]`,
      `[Date "${date}"]`,
      `[White "${game.playerColor === "b" ? "Opponent" : "Player"}"]`,
      `[Black "${game.playerColor === "b" ? "Player" : "Opponent"}"]`,
      `[Result "${result}"]`
    ];
    let body = "";
    let no = 1;
    for (const m of game.moves || []) {
      if (m.color === "w") body += `${no}. ${m.san} `;
      else { body += `${m.san} `; no++; }
    }
    if (result !== "*") body += result;
    return headers.join("\n") + "\n\n" + body.trim() + "\n";
  }
  function persistGameHistory() {
    try {
      Promise.resolve(chrome.storage.local.set({ [HISTORY_STORAGE_KEY]: gameHistory.slice(0, HISTORY_LIMIT) })).catch(() => {});
    } catch {
    }
  }
  function sanNormalize(san) {
    return String(san || "").replace(/[+#!?]+$/g, "").replace(/\s+/g, "").trim();
  }
  function detectOpeningFromMoves(moves) {
    if (!moves || moves.length === 0) return { id: "", name: "Auto / free play", eco: "", bookPlies: 0, totalPlies: 0 };
    const played = moves.map((m) => sanNormalize(typeof m === "string" ? m : (m.san || m.uci)));
    let best = null;
    for (const [id, openInfo] of Object.entries(OPENINGS)) {
      for (const line of (openInfo.lines || [])) {
        let plies = 0;
        for (let i = 0; i < line.length && i < played.length; i++) {
          if (sanNormalize(line[i]) === played[i]) plies++;
          else break;
        }
        // Deepest prefix wins; on a tie keep the first (canonical/base) opening in OPENINGS order.
        if (plies >= 1 && (!best || plies > best.bookPlies)) {
          best = { id, name: openInfo.name, eco: openInfo.eco, bookPlies: plies, totalPlies: line.length };
        }
      }
    }
    if (best) return best;
    return { id: "", name: "Auto / free play", eco: "", bookPlies: 0, totalPlies: 0 };
  }

  function completeReviewGame(result) {
    if (!reviewGame || !reviewGame.id) return;
    if (reviewGame.completedResult === result) return;
    try {
      // Detect opening from the actual move list (not just the selected preference).
      const detected = detectOpeningFromMoves(reviewGame.moves || []);
      reviewGame.result = result || reviewGame.result || "a";
      reviewGame.endedAt = new Date().toISOString();
      reviewGame.playerColor = flipped ? "b" : "w";
      reviewGame.opening = detected.name;
      reviewGame.openingId = detected.id || "";
      reviewGame.openingEco = detected.eco || "";
      reviewGame.openingBookPlies = detected.bookPlies || 0;
      reviewGame.openingTotalPlies = detected.totalPlies || 0;
      // Rebuild aggregate classification counts from the recorded moves (source of truth).
      const counts = emptyReviewCounts();
      for (const m of reviewGame.moves || []) {
        if (m.classification && Object.prototype.hasOwnProperty.call(counts, m.classification)) counts[m.classification]++;
      }
      reviewGame.classificationCounts = counts;
      reviewGame.summary = reviewSummary(reviewGame);
      if (!reviewGame.pgn) reviewGame.pgn = buildReviewPgn(reviewGame);
      const record = JSON.parse(JSON.stringify(reviewGame));
      const idx = gameHistory.findIndex((g) => g.id === record.id);
      if (idx >= 0) {
        const old = gameHistory[idx];
        if ((old.moves?.length || 0) > (record.moves?.length || 0)) {
          old.result = record.result;
          old.endedAt = record.endedAt;
          old.url = record.url || old.url;
          old.playerColor = record.playerColor || old.playerColor;
          if (!old.pgn && record.pgn) old.pgn = record.pgn;
          // Preserve opening if old record had one
          if (!old.opening && record.opening) old.opening = record.opening;
        } else {
          gameHistory[idx] = record;
        }
      } else {
        gameHistory.unshift(record);
      }
      gameHistory.sort((a, b) => String(b.endedAt || b.startedAt || "").localeCompare(String(a.endedAt || a.startedAt || "")));
      if (gameHistory.length > HISTORY_LIMIT) gameHistory.length = HISTORY_LIMIT;
      persistGameHistory();
      reviewGame.completedResult = result;
      renderHistoryList();
      if (historyOpenId === record.id) renderHistoryDetail(record.id);
      // Automatic post-game deep review: opens the Games tab report and analyzes every ply.
      scheduleAutoReview(record.id);
    } catch {
    }
  }
  function formatHistDate(iso) {
    try {
      return new Date(iso).toLocaleString(lang === "ru" ? "ru-RU" : "en-GB", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" });
    } catch {
      return "";
    }
  }
  function histResultBadge(result) {
    const r = ["w", "d", "l"].includes(result) ? result : "a";
    const label = r === "w" ? "W" : r === "l" ? "L" : r === "d" ? "½" : "•";
    return `<span class="hist-result ${r}">${label}</span>`;
  }
  function renderHistoryList() {
    const list = _elReal("history-list");
    const empty = _elReal("history-empty");
    const count = _elReal("hist-count");
    if (!list) return;
    if (count) count.textContent = gameHistory.length ? String(gameHistory.length) : "";
    if (empty) empty.style.display = gameHistory.length ? "none" : "block";
    list.innerHTML = gameHistory.map((g) => {
      const s = historySummary(g);
      const acc = Number.isFinite(s.accuracy) ? Math.round(s.accuracy) + "%" : "—";
      const moves = s.totalMoves ?? g.moves?.length ?? 0;
      const oi = histOpeningInfo(g);
      const openingName = lang === "ru" ? ruTranslate(oi.name) : oi.name;
      const reviewBadge = g.review?.state === "running"
        ? `<span class="hist-card-review" title="Deep review in progress">${g.review.done ?? 0}/${g.review.total ?? moves}</span>`
        : "";
      return `<button class="hist-card" type="button" data-hist-id="${histEsc(g.id)}">
        <span class="hist-card-top">
          <span class="hist-site">${histEsc(g.site === "lichess" ? "Lichess" : "chess.com")}</span>
          <span class="hist-date">${histEsc(formatHistDate(g.endedAt || g.startedAt))}</span>
          ${reviewBadge}
          ${histResultBadge(g.result)}
        </span>
        <span class="hist-card-mid"><span class="hist-opening-row"><span class="hist-opening">${histEsc(openingName)}</span>${oi.eco ? `<span class="hist-eco">${histEsc(oi.eco)}</span>` : ""}</span></span>
        <span class="hist-meta"><span><b>${moves}</b> moves</span><span><b>${acc}</b> acc</span><span><b>${s.brilliant ?? 0}</b> brilliant</span><span><b>${s.blunders ?? 0}</b> blunders</span><span><b>${s.mistakes ?? 0}</b> mistakes</span></span>
      </button>`;
    }).join("");
    if (lang === "ru") applyLanguageRu(list);
  }
  function histBadgeHtml(classification) {
    const kind = BADGE_STYLES[classification] ? classification : "";
    if (!kind) return `<span class="hist-badge"></span>`;
    if (kind === "book") return `<span class="hist-badge book" role="img" aria-label="${histEsc(tr(BADGE_STYLES.book.label))}" title="${histEsc(tr(BADGE_STYLES.book.label))}">${BOOK_SVG}</span>`;
    const info = BADGE_STYLES[kind];
    const label = tr(info.label);
    return `<span class="hist-badge ${kind}" role="img" aria-label="${histEsc(label)}" title="${histEsc(label)}">${histEsc(info.glyph)}</span>`;
  }
  function histMoveCell(move) {
    if (!move) return `<div class="hist-move-cell"></div>`;
    const acc = Number.isFinite(move.accuracy) ? `<span class="hist-cpl">${Math.round(move.accuracy)}%</span>` : "";
    const kind = BADGE_STYLES[move.classification] ? move.classification : "";
    const cellTitle = kind ? tr(BADGE_STYLES[kind].label) : "";
    return `<div class="hist-move-cell"${cellTitle ? ` title="${histEsc(cellTitle)}"` : ""}>${histBadgeHtml(move.classification)}<span class="hist-san">${histEsc(move.san)}</span>${acc}</div>`;
  }
  function histEvalGraph(moves) {
    const pts = (moves || []).map((m, i) => {
      const cp = Number.isFinite(m.evalAfter) ? Math.max(-1000, Math.min(1000, m.evalAfter)) : 0;
      const x = moves.length <= 1 ? 14 : 14 + (i / (moves.length - 1)) * 252;
      const y = 38 - (cp / 1000) * 30;
      return [x, y];
    });
    const line = pts.map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" ");
    return `<svg class="hist-graph" viewBox="0 0 280 76" preserveAspectRatio="none" aria-label="Evaluation graph">
      <line x1="10" y1="38" x2="270" y2="38" stroke="#334453" stroke-width="1" stroke-dasharray="3 4"/>
      <path d="${line}" fill="none" stroke="#ff7a59" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`;
  }
  var HIST_QUALITY_CHIPS = [
    ["brilliant", "Brilliants", "Brilliant move"],
    ["great", "Great moves", "Great move"],
    ["best", "Best moves", "Best move"],
    ["excellent", "Excellent moves", "Excellent move"],
    ["good", "Good moves", "Good move"],
    ["book", "Book moves", "Book move"],
    ["inaccuracy", "Inaccuracies", "Inaccuracy"],
    ["mistake", "Mistakes", "Mistake"],
    ["blunder", "Blunders", "Blunder"],
    ["checkmate", "Checkmates", "Checkmate"]
  ];
  function histAccuracyValue(v) {
    return Number.isFinite(v) ? Math.round(v) + "%" : "—";
  }
  function histReviewBanner(g) {
    const rv = g.review;
    if (rv && rv.state === "running") {
      const total = Math.max(1, rv.total || (g.moves || []).length || 1);
      const done = Math.max(0, Math.min(total, rv.done || 0));
      const pct = Math.round((done / total) * 100);
      return `<div class="hist-review" role="status" aria-label="Review progress">
        <div class="hr-top"><span class="hr-label">Reviewing moves…</span><span class="hr-count">${done}/${total}</span></div>
        <div class="hr-bar"><i style="width:${pct}%"></i></div>
      </div>`;
    }
    if (rv && rv.state === "error") {
      const msg = rv.message ? tr(rv.message) : tr("Engine did not answer every position. You can retry.");
      return `<div class="hist-review error" role="status">
        <div class="hr-top"><span class="hr-label">Deep review incomplete</span><span class="hr-count">${rv.done || 0}/${rv.total || (g.moves || []).length}</span></div>
        <div class="hint" style="margin:2px 0 0">${histEsc(msg)}</div>
      </div>`;
    }
    if (rv && rv.state === "done") {
      const n = rv.analyzed || rv.total || (g.moves || []).length;
      return `<div class="hist-review done" role="status">
        <div class="hr-top"><span class="hr-label">Deep review complete</span><span class="hr-count">${n} ${lang === "ru" ? "" : "positions"}</span></div>
      </div>`;
    }
    return "";
  }
  function renderHistoryDetail(id) {
    const g = gameHistory.find((x) => x.id === id);
    const root = _elReal("history-detail");
    const listView = _elReal("history-list-view");
    const detailView = _elReal("history-detail-view");
    if (!g || !root || !listView || !detailView) return;
    historyOpenId = id;
    listView.hidden = true;
    detailView.hidden = false;
    const s = historySummary(g);
    const moves = g.moves || [];
    let rows = "";
    for (let i = 0; i < moves.length; i += 2) {
      rows += `<div class="hist-move-row"><div class="hist-move-no">${Math.floor(i / 2) + 1}.</div>${histMoveCell(moves[i])}${histMoveCell(moves[i + 1])}</div>`;
    }
    const stat = (label, value) => `<div class="hist-stat"><span>${label}</span><b>${value}</b></div>`;
    const chips = HIST_QUALITY_CHIPS.map(([key, label, titleKey]) => {
      const count = s.counts && Number.isFinite(s.counts[key]) ? s.counts[key] : (s[key] ?? 0);
      const title = tr(titleKey);
      return `<span class="hq-chip ${count ? "" : "zero"}" title="${histEsc(title)}" aria-label="${histEsc(title)}"><span class="hq-dot ${key}"></span><b>${count}</b> ${label}</span>`;
    }).join("");
    const running = g.review?.state === "running";
    root.innerHTML = `
      <div class="hist-detail-head">
        <div><div class="hist-detail-title">${histEsc(g.site === "lichess" ? "Lichess game" : "chess.com game")}</div>
        <div class="hist-detail-sub">${histEsc(formatHistDate(g.endedAt || g.startedAt))} · ${histEsc(histOpeningLabel(g))}</div></div>
        ${histResultBadge(g.result)}
      </div>
      ${histReviewBanner(g)}
      <div class="hist-acc-hero">
        <div class="hah-cell"><span>Your accuracy</span><b>${histAccuracyValue(s.accuracy)}</b></div>
        <div class="hah-cell opp"><span>Opponent accuracy</span><b>${histAccuracyValue(s.opponentAccuracy)}</b></div>
      </div>
      <div class="hist-quality" role="group" aria-label="Move quality counts">${chips}</div>
      <div class="hist-summary">
        ${stat("Avg CPL", Number.isFinite(s.cpl) ? Math.round(s.cpl) : "—")}
        ${stat("Opp CPL", Number.isFinite(s.opponentCpl) ? Math.round(s.opponentCpl) : "—")}
        ${stat("Moves", s.totalMoves ?? moves.length)}
        ${stat("Your moves", s.playerMoves ?? 0)}
        ${stat("Mistakes", s.mistakes ?? 0)}
        ${stat("Blunders", s.blunders ?? 0)}
      </div>
      ${histEvalGraph(moves)}
      <div class="hist-moves">${rows || `<div class="hist-empty">No move list stored for this game.</div>`}</div>
      <div class="hist-detail-actions">
        <button class="hist-reanalyze" id="hist-reanalyze" type="button"${running ? " disabled" : ""} aria-label="Re-analyze game with the engine">↻ <span>${running ? "Reviewing moves…" : "Re-analyze game"}</span></button>
        <a class="hist-open" href="${histEsc(g.url || "#")}" target="_blank" rel="noopener">Open original game ↗</a>
      </div>`;
    if (lang === "ru") applyLanguageRu(root);
  }
  function closeHistoryDetail() {
    historyOpenId = null;
    const listView = _elReal("history-list-view");
    const detailView = _elReal("history-detail-view");
    if (listView) listView.hidden = false;
    if (detailView) detailView.hidden = true;
    renderHistoryList();
  }
  function renderHistory() {
    if (historyOpenId && gameHistory.some((g) => g.id === historyOpenId)) {
      renderHistoryList();
      renderHistoryDetail(historyOpenId);
    } else closeHistoryDetail();
  }
  try {
    _elReal("hist-back")?.addEventListener("click", closeHistoryDetail);
    _elReal("history-list")?.addEventListener("click", (e) => {
      const card = e.target?.closest?.("[data-hist-id]");
      if (card) renderHistoryDetail(card.dataset.histId);
    });
    _elReal("history-detail")?.addEventListener("click", (e) => {
      const btn = e.target?.closest?.("#hist-reanalyze");
      if (btn && historyOpenId && !btn.disabled) {
        startGameReview(historyOpenId, { force: true, openDetail: true }).catch(() => {});
      }
    });
    _elReal("hist-export")?.addEventListener("click", () => {
      try {
        const blob = new Blob([JSON.stringify(gameHistory, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "pocketfish-game-history.json";
        document.documentElement.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1500);
      } catch {
      }
    });
    _elReal("hist-import-btn")?.addEventListener("click", () => _elReal("hist-import")?.click());
    _elReal("hist-import")?.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const data = JSON.parse(await file.text());
        const arr = Array.isArray(data) ? data : Array.isArray(data.games) ? data.games : [];
        const byId = new Map(gameHistory.map((g) => [g.id, g]));
        for (const g of arr) if (g && g.id && Array.isArray(g.moves)) byId.set(g.id, g);
        gameHistory = [...byId.values()].sort((a, b) => String(b.endedAt || b.startedAt || "").localeCompare(String(a.endedAt || a.startedAt || ""))).slice(0, HISTORY_LIMIT);
        persistGameHistory();
        renderHistory();
      } catch {
      } finally {
        e.target.value = "";
      }
    });
    _elReal("hist-clear")?.addEventListener("click", () => {
      if (!gameHistory.length) return;
      if (window.confirm(tr("Clear all locally saved PocketFish games?"))) {
        cancelReviewPass();
        gameHistory = [];
        historyOpenId = null;
        persistGameHistory();
        closeHistoryDetail();
      }
    });
  } catch {
  }
  try {
    chrome.storage.local.get([HISTORY_STORAGE_KEY]).then((s) => {
      const arr = s && Array.isArray(s[HISTORY_STORAGE_KEY]) ? s[HISTORY_STORAGE_KEY] : [];
      gameHistory = arr.filter((g) => g && g.id && Array.isArray(g.moves)).slice(0, HISTORY_LIMIT);
      historyLoaded = true;
      renderHistoryList();
    }).catch(() => { historyLoaded = true; });
  } catch {
    historyLoaded = true;
  }

  // ---- Post-game automatic deep review (sequential engine pass over every ply) ----
  var REVIEW_ID_BASE = 720000000;
  var REVIEW_POSITION_TIMEOUT = 9000;
  var reviewSeq = 0;
  var reviewPass = null; // { gameId, cancelled, total, done }
  var reviewWaiters = new Map(); // engine request id -> waiter
  var autoReviewTimer = 0;

  function reviewRenderTick(gameId) {
    try {
      renderHistoryList();
      if (historyOpenId === gameId) renderHistoryDetail(gameId);
    } catch {
    }
  }
  function cancelReviewPass() {
    if (reviewPass) reviewPass.cancelled = true;
    for (const [id, w] of reviewWaiters) {
      clearTimeout(w.timer);
      try { w.resolve({ id, ok: false, cancelled: true, lines: [], rank1: null, rank2: null, best: "" }); } catch {
      }
    }
    reviewWaiters.clear();
    reviewPass = null;
  }
  function abortReviewPassWithError(message) {
    const pass = reviewPass;
    if (!pass) return;
    const g = gameHistory.find((x) => x.id === pass.gameId);
    cancelReviewPass();
    if (g && g.review && g.review.state === "running") {
      g.review.state = "error";
      g.review.message = message || "Engine error";
      g.review.finishedAt = new Date().toISOString();
      try { persistGameHistory(); } catch {
      }
      reviewRenderTick(g.id);
    }
  }
  // Engine listener hook: returns true when the message belongs to a review request.
  function routeReviewEngineData(data) {
    const id = Number(data && data.id);
    if (!Number.isInteger(id) || !reviewWaiters.has(id)) return false;
    const w = reviewWaiters.get(id);
    const line = String(data.line ?? "");
    if (line.startsWith("info ")) {
      try {
        const info = parseInfo(line);
        if (info && info.rank >= 1 && info.rank <= 3 && !info.bound) {
          const prev = w.lines.get(info.rank);
          if (!prev || info.depth >= prev.depth) w.lines.set(info.rank, info);
        }
      } catch {
      }
    } else if (line.startsWith("bestmove")) {
      const token = (line.split(/\s+/)[1] || "").toLowerCase();
      finishReviewWaiter(id, /^[a-h][1-8][a-h][1-8][qrbn]?$/.test(token) ? token : "");
    }
    return true;
  }
  function finishReviewWaiter(id, bestUci) {
    const w = reviewWaiters.get(id);
    if (!w) return;
    const ranked = [...w.lines.values()].sort((a, b) => (a.rank - b.rank) || (b.depth - a.depth));
    w.resolve({
      id,
      ok: true,
      best: bestUci || ranked[0]?.pv?.[0] || "",
      lines: ranked,
      rank1: ranked[0] || null,
      rank2: ranked[1] || null
    });
  }
  function reviewAnalyzeFen(fen) {
    return new Promise((resolve) => {
      reviewSeq += 1;
      const id = REVIEW_ID_BASE + reviewSeq;
      let settled = false;
      const finish = (result) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        if (reviewWaiters.get(id) === waiter) reviewWaiters.delete(id);
        resolve(result);
      };
      const timer = setTimeout(() => {
        finish({ id, ok: false, timeout: true, best: "", lines: [], rank1: null, rank2: null });
      }, REVIEW_POSITION_TIMEOUT);
      const waiter = {
        timer,
        fen,
        lines: new Map(),
        resolve: finish
      };
      reviewWaiters.set(id, waiter);
      try {
        command({ id, fen, depth: 12, mode: "review" }, {
          silent: true,
          onError: () => finish({ id, ok: false, error: "send failed", best: "", lines: [], rank1: null, rank2: null })
        });
      } catch (err) {
        finish({ id, ok: false, error: String(err), best: "", lines: [], rank1: null, rank2: null });
      }
    });
  }
  function reviewTerminalWhiteCp(fen) {
    try {
      const c = new Chess(fen);
      if (!c.isGameOver()) return null;
      const winner = gameTerminalWinner(c);
      if (winner === "w") return MATE_CP;
      if (winner === "b") return -MATE_CP;
      return 0;
    } catch {
      return null;
    }
  }
  // Rebuild every position of the game. New records carry the exact full FENs seen live;
  // legacy records are replayed from the starting position via UCI/SAN.
  function reconstructReviewPositions(g) {
    const moves = g.moves || [];
    if (moves.length && moves.every((m) => m && m.fenBefore && m.fenAfter)) {
      return moves.map((m) => ({ move: m, before: m.fenBefore, after: m.fenAfter }));
    }
    const out = [];
    try {
      const c = new Chess();
      for (const m of moves) {
        const before = c.fen();
        let made = null;
        try {
          if (m.uci && /^[a-h][1-8][a-h][1-8][qrbn]?$/.test(m.uci)) {
            made = c.move({ from: m.uci.slice(0, 2), to: m.uci.slice(2, 4), promotion: m.uci[4] || undefined });
          }
        } catch {
          made = null;
        }
        if (!made && m.san) {
          try {
            made = c.move(m.san);
          } catch {
            made = null;
          }
        }
        if (!made) break;
        out.push({ move: m, before, after: c.fen() });
      }
    } catch {
    }
    return out;
  }
  function classifyReviewMove(move, fen, beforeEval, loss) {
    const uci = String(move.uci || "").toLowerCase();
    if (uci) {
      try {
        if (moveIsCheckmate(fen, uci)) return "checkmate";
      } catch {
      }
    }
    const bestLine = beforeEval && beforeEval.rank1;
    const bestUci = String((beforeEval && (beforeEval.best || bestLine?.pv?.[0])) || "").toLowerCase();
    const isBest = !!(bestUci && uci && bestUci === uci);
    if (isBest && bestLine) {
      try {
        if (sacrificeCandidate(fen, bestLine, bestLine)) return "brilliant";
      } catch {
      }
      const bestScore = lineScoreValue(bestLine);
      const secondScore = lineScoreValue(beforeEval.rank2);
      if (beforeEval.rank2 && bestScore !== null && secondScore !== null && bestScore - secondScore >= 150) return "great";
      return "best";
    }
    if (loss > 300) return "blunder";
    if (loss > 100) return "mistake";
    if (loss > 50) return "inaccuracy";
    if (loss <= 15) return "best";
    if (loss <= 30) return "excellent";
    return "good";
  }
  async function startGameReview(gameId, opts) {
    opts = opts || {};
    const g = gameHistory.find((x) => x.id === gameId);
    if (!g || !Array.isArray(g.moves) || !g.moves.length) return;
    if (reviewPass && reviewPass.gameId === gameId && !opts.force) return;
    if (reviewPass) cancelReviewPass();
    try {
      if (opts.openDetail !== false) {
        showTab("games");
        renderHistoryDetail(gameId);
      }
    } catch {
    }
    // Re-detect the opening from the actual moves (also upgrades legacy records).
    try {
      const det = detectOpeningFromMoves(g.moves);
      if (det && det.bookPlies > 0) {
        g.opening = det.name;
        g.openingId = det.id || "";
        g.openingEco = det.eco || "";
        g.openingBookPlies = det.bookPlies;
        g.openingTotalPlies = det.totalPlies;
      }
    } catch {
    }
    const positions = reconstructReviewPositions(g);
    const total = g.moves.length;
    g.review = { state: "running", done: 0, total, analyzed: 0, failed: 0, startedAt: new Date().toISOString(), depth: 12 };
    reviewPass = { gameId, cancelled: false, running: true, total, done: 0 };
    reviewRenderTick(gameId);

    if (!positions.length) {
      g.review.state = "error";
      g.review.message = "Could not replay the move list.";
      g.review.finishedAt = new Date().toISOString();
      reviewPass = null;
      persistGameHistory();
      reviewRenderTick(gameId);
      return;
    }

    // Analyze every unique position (before each ply + the final position), sequentially.
    const unique = [];
    const seenFen = new Set();
    for (const p of positions) {
      for (const f of [p.before, p.after]) {
        if (f && !seenFen.has(f)) {
          seenFen.add(f);
          unique.push(f);
        }
      }
    }
    const evalByFen = new Map();
    let analyzed = 0;
    let failed = 0;
    for (const fen of unique) {
      if (!reviewPass || reviewPass.cancelled || reviewPass.gameId !== gameId) return;
      let data;
      const terminal = reviewTerminalWhiteCp(fen);
      if (terminal !== null) {
        data = { whiteCp: terminal, rank1: null, rank2: null, best: "", terminal: true };
      } else {
        const r = await reviewAnalyzeFen(fen);
        if (!reviewPass || reviewPass.cancelled || reviewPass.gameId !== gameId) return;
        const turn = fen.split(" ")[1];
        const whiteCp = r.rank1 ? lineWhiteCp(r.rank1, turn) : null;
        data = { whiteCp, rank1: r.rank1, rank2: r.rank2, best: r.best || "", failed: !r.rank1 || whiteCp === null };
        if (data.failed) failed++;
      }
      evalByFen.set(fen, data);
      analyzed++;
      let done = 0;
      for (const p of positions) if (evalByFen.has(p.before) && evalByFen.has(p.after)) done++;
      reviewPass.done = done;
      g.review.done = done;
      g.review.analyzed = analyzed;
      g.review.failed = failed;
      if (analyzed % 3 === 0 || done === total) persistGameHistory();
      reviewRenderTick(gameId);
    }

    // Recompute every move's evaluation, CPL, accuracy and classification.
    for (const p of positions) {
      const before = evalByFen.get(p.before);
      const after = evalByFen.get(p.after);
      if (!before || !after) continue;
      const m = p.move;
      const mover = m.color || p.before.split(" ")[1];
      const sign = mover === "w" ? 1 : -1;
      const beforeCp = Number.isFinite(before.whiteCp) ? before.whiteCp * sign : null;
      const afterCp = Number.isFinite(after.whiteCp) ? after.whiteCp * sign : null;
      if (beforeCp === null || afterCp === null) continue;
      const loss = Math.max(0, Math.min(STATS_CPL_CAP, beforeCp - afterCp));
      const winDiff = Math.max(0, cpToWinPercent(beforeCp) - cpToWinPercent(afterCp));
      const accuracy = Math.min(100, Math.max(0, 103.1668 * Math.exp(-0.04354 * winDiff) - 3.1669));
      m.evalBefore = Math.round(before.whiteCp * 10) / 10;
      m.evalAfter = Math.round(after.whiteCp * 10) / 10;
      m.cpl = Math.round(loss * 10) / 10;
      m.accuracy = Math.round(accuracy * 10) / 10;
      if (before.best) m.bestUci = before.best;
      let cls = classifyReviewMove(m, p.before, before, loss);
      const plyIndex = (Number(m.ply) || positions.indexOf(p) + 1) - 1;
      if (g.openingBookPlies && plyIndex >= 0 && plyIndex < g.openingBookPlies && (cls === "best" || cls === "excellent" || cls === "good")) cls = "book";
      m.classification = cls;
    }

    const counts = emptyReviewCounts();
    for (const m of g.moves) {
      if (m.classification && Object.prototype.hasOwnProperty.call(counts, m.classification)) counts[m.classification]++;
    }
    g.classificationCounts = counts;
    g.summary = reviewSummary(g);
    g.review = {
      state: failed ? "error" : "done",
      done: total,
      total,
      analyzed: unique.length,
      failed,
      message: failed ? "Some positions could not be analyzed." : "",
      finishedAt: new Date().toISOString(),
      depth: 12
    };
    reviewPass = null;
    persistGameHistory();
    reviewRenderTick(gameId);
  }
  function scheduleAutoReview(gameId) {
    clearTimeout(autoReviewTimer);
    autoReviewTimer = setTimeout(() => {
      try {
        if (streamProof) return;
        const g = gameHistory.find((x) => x.id === gameId);
        if (!g) return;
        showTab("games");
        renderHistoryDetail(gameId);
        if (g.review && g.review.state === "done") return;
        startGameReview(gameId, { openDetail: false }).catch(() => {});
      } catch {
      }
    }, 1100);
  }

  function lineWhiteCp(line, turn) {
    if (!line) return null;
    const sign = turn === "w" ? 1 : -1;
    if (line.mate !== void 0) {
      const m = Math.max(1, Math.abs(Number(line.mate) || 1));
      const mag = MATE_CP - Math.min(20, m) * 20;
      return (line.mate * sign > 0 ? 1 : -1) * mag;
    }
    if (line.cp !== void 0) return Number(line.cp) * sign;
    return null;
  }
  function cpToWinPercent(cp) {
    return 50 + 50 * (2 / (1 + Math.exp(-0.00368208 * cp)) - 1);
  }
  function gameTerminalWinner(c) {
    if (!c) return "";
    try {
      if (c.isCheckmate()) return c.turn() === "w" ? "b" : "w";
      if (c.isStalemate() || c.isInsufficientMaterial() || c.isThreefoldRepetition() || (typeof c.isDrawByFiftyMoves === "function" && c.isDrawByFiftyMoves()) || c.isDraw()) return "draw";
    } catch {
    }
    return "";
  }
  function readDomResult(player) {
    const selectors = [
      '[class*="game-result"]', '[class*="result-title"]', '[class*="game-over"]', '[class*="gameover"]',
      '[data-cy*="result"]', '[data-testid*="result"]', ".board-result", ".game-review-buttons",
      ".game__status", ".status", ".result", '[class*="result-modal"]', '[class*="result-row"]'
    ];
    let nodes;
    try {
      nodes = document.querySelectorAll(selectors.join(","));
    } catch {
      return "";
    }
    for (const el2 of nodes) {
      if (host.contains(el2)) continue;
      let visible = false;
      try { visible = el2.getClientRects().length > 0; } catch {}
      if (!visible) continue;
      let clickable = null;
      try { clickable = el2.closest("button, a, [role='button'], nav, aside"); } catch {}
      if (clickable) {
        let modal = null;
        try { modal = el2.closest("[class*='game-over'], [class*='gameover'], [class*='result-modal'], dialog"); } catch {}
        if (!modal) continue;
      }
      const text = (el2.textContent || "").replace(/\s+/g, " ").trim().toLowerCase();
      if (!text || text.length > 240) continue;
      let r = "";
      if (/\bwhite\s+(?:won|wins)\b/.test(text) || /\b1\s*[-\u2013]\s*0\b/.test(text)) r = "w";
      else if (/\bblack\s+(?:won|wins)\b/.test(text) || /\b0\s*[-\u2013]\s*1\b/.test(text)) r = "b";
      else if (/\bwhite\s+(?:resigned|forfeited|timed out|ran out of time)\b/.test(text)) r = "b";
      else if (/\bblack\s+(?:resigned|forfeited|timed out|ran out of time)\b/.test(text)) r = "w";
      else if (/\byou\s+(?:won|win)\b/.test(text)) r = player;
      else if (/\byou\s+(?:lost|lose|resigned|forfeited|timed out|ran out of time)\b/.test(text)) r = player === "w" ? "b" : "w";
      else if (/\b(?:draw|drawn|stalemate|repetition|insufficient material)\b/.test(text) || /\b1\/2\b/.test(text) || /\u00bd\s*[-\u2013]\s*\u00bd/.test(text)) r = "draw";
      if (r) return r;
    }
    return "";
  }
  function detectGameResult() {
    if (sessionStats.result) return sessionStats.result;
    const player = flipped ? "b" : "w";
    let winner = "";
    try { winner = gameTerminalWinner(tracker.chess); } catch {}
    if (!winner) winner = readDomResult(player);
    if (!winner) return "";
    return winner === "draw" ? "d" : winner === player ? "w" : "l";
  }
  function updateSessionResult() {
    const r = detectGameResult();
    if (!r) return;
    if (!sessionStats.result) {
      sessionStats.result = r;
      sessionTouched = true;
      saveSessionStats();
      renderSession();
    }
    completeReviewGame(r);
  }
  function finalizePendingStats(afterWhite, positionKey) {
    finalizeReviewMove(afterWhite, positionKey);
    const p = pendingStatsMove;
    if (!p) return;
    if (!positionKey || p.afterKey !== positionKey) {
      pendingStatsMove = null;
      return;
    }
    pendingStatsMove = null;
    if (afterWhite === null || afterWhite === void 0) return;
    const sign = p.color === "w" ? 1 : -1;
    const beforeCp = p.beforeWhite * sign;
    const afterCp = afterWhite * sign;
    const loss = Math.max(0, Math.min(STATS_CPL_CAP, beforeCp - afterCp));
    const diff = Math.max(0, cpToWinPercent(beforeCp) - cpToWinPercent(afterCp));
    const accuracy = Math.min(100, Math.max(0, 103.1668 * Math.exp(-0.04354 * diff) - 3.1669));
    sessionStats.moves += 1;
    sessionStats.accSum += accuracy;
    sessionStats.cplSum += loss;
    if (loss > 300) sessionStats.blunders += 1;
    else if (loss > 100) sessionStats.mistakes += 1;
    sessionTouched = true;
    saveSessionStats();
    renderSession();
  }
  // Load persisted session stats once (same game URL only).
  try {
    if (chrome.runtime?.id) {
      chrome.storage.local.get(["sessionStats"]).then((s) => {
        const loaded = sanitizeSessionStats(s && s.sessionStats);
        if (!sessionTouched && loaded && sessionStats.moves === 0 && !sessionStats.result) {
          sessionStats = loaded;
          renderSession();
        }
        sessionLoaded = true;
        if (sessionTouched) saveSessionStats();
      }).catch(() => {
        sessionLoaded = true;
      });
    } else {
      sessionLoaded = true;
    }
  } catch {
    sessionLoaded = true;
  }
  function tick() {
    if (streamProof) {
      overlay.style.display = "none";
      arrowCanvas.style.display = "none";
      return;
    }
    const mount = document.fullscreenElement ?? document.documentElement;
    if (host.parentElement !== mount) mount.append(host);
    if (overlay.parentElement !== mount) mount.append(overlay);
    if (arrowCanvas.parentElement !== mount) mount.append(arrowCanvas);
    const permitted = allowedPage(location.pathname);
    host.hidden = !permitted;
    if (lastPath !== location.pathname) {
      lastPath = location.pathname;
      tracker.reset();
      promotionAdvice = null;
      promotionInProgress = false;
      promotionPrevFen = "";
      soundPrevFen = "";
      unreadableSince = 0;
      maxClockSeen = 0;
      resetAutoPick();
      if (sessionStats.key !== sessionStorageKey() || sessionStats.moves || sessionStats.result) resetSessionStats(true);
      pendingStatsMove = null;
      clearTimeout(autoReviewTimer);
      cancelReviewPass();
      resetReviewForPath();
      sessionStartChecked = false;
      current = "";
      bridgeFen = null;
      candidate = "";
      variantBlocked = false;
      variantBlockedAck = false;
      variantKey = "";
      lastLichessFenRead = 0;
      cancel();
      dirty = true;
    }
    if (!permitted) {
      overlay.style.display = "none";
      arrowCanvas.style.display = "none";
      return;
    }
    variantKey = hostIsLichess() ? lichessVariantKey() : "";
    const nextVariantBlocked = hostIsLichess() && !lichessVariantAllowed(variantKey);
    if (nextVariantBlocked !== variantBlocked) {
      variantBlocked = nextVariantBlocked;
      variantBlockedAck = false;
      dirty = true;
    }
    if (variantBlocked) {
      overlay.style.display = "none";
      arrowCanvas.style.display = "none";
      if (!variantBlockedAck) {
        variantBlockedAck = true;
        current = "";
        candidate = "";
        bridgeFen = null;
        lines.clear();
        selectedMove = "";
        selectedLine = void 0;
        analysisSettled = false;
        searchInFlight = false;
        revision++;
        clearTimeout(searchWatchdog);
        command({ stop: true });
        enginePhase = "idle";
        engineDepth = 0;
        engineTargetDepth = 0;
        renderEngineStatus();
      }
      status = "Standard chess only";
      boardStatus = `Unsupported Lichess variant${variantKey ? ": " + variantKey : ""} · engine disabled`;
      render();
      return;
    }
    if (document.hidden) return;
    updateDragSpeedLabel();
    const next = findBoard();
    if (next !== board) {
      resize.disconnect();
      board = next;
      tracker.reset();
      promotionAdvice = null;
      promotionInProgress = false;
      promotionPrevFen = "";
      unreadableSince = 0;
      resetAutoPick();
      current = "";
      bridgeFen = null;
      candidate = "";
      cancel();
      if (board) resize.observe(board);
      dirty = true;
    }
    if (!board) {
      boardStatus = "No supported board found";
      status = "Waiting";
      render();
      return;
    }
    const now = performance.now();
    if (now - lastRead > 500) {
      lastRead = now;
      // The chess.com MAIN-world bridge answers CV_READ; Lichess has no bridge, so
      // the message is harmless there and FEN seeding uses its embedded JSON instead.
      window.postMessage({ type: "CV_READ", nonce }, location.origin);
      dirty = true;
    }
    if (!dirty) {
      draw();
      drawArrow();
      return;
    }
    dirty = false;
    prepareVision(board, () => {
      dirty = true;
    });
    const state = readBoard(board);
    if (hostIsLichess() && now - lastLichessFenRead > 400) {
      lastLichessFenRead = now;
      const lichessFen = findLichessFen(state.placement);
      if (lichessFen) bridgeFen = lichessFen;
    }
    flipped = state.flipped;
    if (flipped !== lastFlipped) {
      lastFlipped = flipped;
      const perColor = flipped ? blackOpening : whiteOpening;
      if (autoCollapseColor) {
        whiteCollapsed = flipped;
        blackCollapsed = !flipped;
      }
      const changedOpening = perColor !== openingPref;
      openingPref = openingId(perColor);
      applyColorSpeedToGlobal();
      syncControls();
      renderOpeningHint();
      dirty = true;
      if (auto && current && (changedOpening || openingPref === "auto")) {
        // The other colour may use a different (or its own auto-picked) opening: recompute.
        if (!changedOpening) cancel();
        analyze();
      }
    }
    draw();
    drawArrow();
    // Never re-sync or cancel analysis while our auto-move drag is in flight (or settling):
    // chess.com blitz clock/animation churn used to bump revision and snap the piece back.
    if (dragInProgress || performance.now() < dragSuppressedUntil) {
      dirty = true;
      return;
    }
    promotionInProgress = promotionWaiting(state.placement, promotionAdvice);
    if (promotionInProgress) {
      if (current) promotionPrevFen = current;
      if (current || lines.size) {
        current = "";
        cancel();
      }
      boardStatus = "Pawn reached the last rank \xB7 promotion choice pending";
      status = "Choose promotion piece";
      render();
      return;
    }
    const signature = state.placement ?? "";
    if (signature !== candidate) {
      candidate = signature;
      stableSince = now;
      if (!analysisSettled) {
        activePositionKey = "";
        status = "Waiting for board to settle";
        render();
      }
      dirty = true;
      return;
    }
    if (now - stableSince < 220) {
      dirty = true;
      return;
    }
    if (!signature) {
      if (!unreadableSince) unreadableSince = now;
      // While the player is dragging a piece the board is unreadable on purpose: keep the
      // pre-move position and its analysis alive so a brilliant move can still be recognised
      // once the piece is dropped. Only give up on a board that stays unreadable for a while.
      if (!state.dragging && now - unreadableSince > 1200 && current) {
        current = "";
        cancel();
      }
      boardStatus = `Unreadable or moving pieces · ${state.pieceCount || 0} parsed`;
      status = "Waiting for stable board";
      render();
      return;
    }
    unreadableSince = 0;
    let fen = null;
    let fromManual = false;
    if (manualPending && manualPending.split(" ")[0] === signature) {
      tracker.accept(manualPending);
      fen = manualPending;
      manualPending = null;
      fromManual = true;
    } else if (bridgeFen && bridgeFen.split(" ")[0] === signature) {
      const tracked = tracker.sync(signature);
      if (tracked === bridgeFen) fen = tracked;
      else if (tracker.accept(bridgeFen)) fen = bridgeFen;
    } else fen = tracker.sync(signature);
    boardStatus = `Board detected \xB7 ${flipped ? "Black" : "White"} at bottom \xB7 ${bridgeFen ? "game data" : "legal DOM tracking"}`;
    if (!fen) {
      if (current) {
        current = "";
        cancel();
      }
      status = "Position uncertain \u2014 supply full FEN";
      render();
      return;
    }
    const changed = fenKey(fen) !== activePositionKey;
    const soundPrev = soundPrevFen;
    // Back at the initial position after a game: it is a new game, so Auto openings are picked fresh
    // and the per-game session statistics start over.
    if (isStartPosition(fen) && soundPrev && !isStartPosition(soundPrev)) {
      resetAutoPick();
      resetSessionStats(true);
    }
    // A freshly loaded page that already sits at the initial position belongs to a new game too.
    if (!isStartPosition(fen)) sessionStartChecked = true;
    else if (sessionLoaded && !sessionStartChecked) {
      sessionStartChecked = true;
      if (sessionStats.key === sessionStorageKey() && (sessionStats.moves || sessionStats.result)) resetSessionStats(true);
    }
    const playedMoves = !fromManual && soundPrev && fenKey(soundPrev) !== fenKey(fen) ? movesBetween(soundPrev, fen) : [];
    soundPrevFen = fen;
    const prevFen = current || promotionPrevFen;
    promotionPrevFen = "";
    let playedBrilliant = false;
    if (playedMoves.length && prevFen && fenKey(prevFen) === fenKey(soundPrev) && analysisSettled) {
      try {
        const played = moveItems().find((item) => item.move === playedMoves[0].uci && item.line);
        if (played) {
          const ranked = [...lines.values()].sort((a, b) => a.rank - b.rank);
          playedBrilliant = classifyMoveBadge(played, ranked[0], ranked[1]) === "brilliant";
        }
      } catch {
      }
    }
    // Session stats: remember the player's move and its prior evaluation until the engine
    // settles the resulting position (moves without a prior settled evaluation are skipped).
    if (playedMoves.length) {
      pendingStatsMove = null;
      if (playedMoves.length === 1 && prevFen && fenKey(prevFen) === fenKey(soundPrev) && analysisSettled) {
        try {
          const playerColor = flipped ? "b" : "w";
          const side = prevFen.split(" ")[1];
          const ranked = [...lines.values()].sort((a, b) => a.rank - b.rank);
          const beforeWhite = lineWhiteCp(ranked[0], side);
          if (side === playerColor && beforeWhite !== null) {
            pendingStatsMove = { afterKey: fenKey(fen), color: playerColor, beforeWhite };
          }
        } catch {
        }
      }
    }
    if (playedMoves.length === 1 && prevFen && fenKey(prevFen) === fenKey(soundPrev)) {
      recordReviewMove(playedMoves[0], soundPrev, fen, analysisSettled);
    }
    setPosition(fen);
    updateSessionResult();
    if (!changed && status === "Waiting for board to settle" && !engineFailed) {
      if (auto) analyze();
      else {
        status = "Position synchronized";
        render();
      }
    }
    render();
  }
  var observer = new MutationObserver((records) => {
    if (records.some((r) => !host.contains(r.target) && !overlay.contains(r.target) && !arrowCanvas.contains(r.target))) dirty = true;
  });
  observer.observe(document.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ["class", "style", "data-square", "data-piece", "fen", "data-fen", "orientation"] });
  setInterval(tick, 100);
  window.addEventListener("scroll", () => {
    draw();
    drawArrow();
  }, true);
  window.addEventListener("resize", () => {
    if (panelPos && !streamProof) applyPanelPos(panelPos);
    draw();
    drawArrow();
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      cancel();
      status = "Paused while tab is hidden";
      render();
    } else {
      dirty = true;
      current = "";
      cancel();
      status = "Resynchronizing";
      render();
    }
  });
  el("depth").addEventListener("change", () => {
    depth = Math.max(1, Math.min(40, Number(el("depth").value) || 16));
    el("depth").value = String(depth);
    save();
    if (auto) analyze();
  });
  el("mode").addEventListener("change", () => selectMode(el("mode").value));
  var modeGridEl = _elReal("mode-grid");
  if (modeGridEl) modeGridEl.addEventListener("click", (e) => {
    const card = e.target && e.target.closest ? e.target.closest("[data-set-mode]") : null;
    if (card) selectMode(card.dataset.setMode);
  });
  el("error-rate").addEventListener("input", (e) => setModeErrorRate(e.target.value, true));
  _elReal("error-rate-down")?.addEventListener("click", () => setModeErrorRate(effectiveModeErrorRate(mode) - 1, true));
  _elReal("error-rate-up")?.addEventListener("click", () => setModeErrorRate(effectiveModeErrorRate(mode) + 1, true));
  var focusGridEl = _elReal("focus-grid");
  if (focusGridEl) focusGridEl.addEventListener("click", (e) => {
    const card = e.target && e.target.closest ? e.target.closest("[data-set-focus]") : null;
    if (card) selectFocus(card.dataset.setFocus);
  });
  function applyColorSpeedToGlobal() {
    const v = flipped ? blackSpeed : whiteSpeed;
    if (v === "auto") dragSpeedMode = "auto";
    else {
      dragSpeedMode = "manual";
      dragSpeed = Math.max(1, Math.min(10, Number(v) || 6));
    }
    const slider = el("drag-speed");
    const modeSelect = el("drag-speed-mode");
    if (modeSelect) modeSelect.value = dragSpeedMode;
    if (slider) { slider.value = String(dragSpeed); slider.disabled = dragSpeedMode !== "manual"; }
  }
  function applyOpeningChange(id, source) {
    const clean = openingId(id);
    if (source === "w") {
      whiteOpening = clean;
      if (!flipped) openingPref = clean;
      if (clean === "auto") resetAutoPick("w");
    } else if (source === "b") {
      blackOpening = clean;
      if (flipped) openingPref = clean;
      if (clean === "auto") resetAutoPick("b");
    } else {
      if (clean !== "auto") {
        if (openingSide(clean) === "b") blackOpening = clean;
        else whiteOpening = clean;
      } else if (flipped) blackOpening = "auto";
      else whiteOpening = "auto";
      if (clean === "auto") resetAutoPick(flipped ? "b" : "w");
      openingPref = effectiveOpening();
    }
    syncControls();
    save();
    if (auto) analyze();
    else {
      cancel();
      status = openingPref === "auto" ? "Opening preference: Auto" : `Opening preference: ${OPENINGS[openingPref].name}`;
      render();
    }
  }
  el("opening").addEventListener("change", () => applyOpeningChange(el("opening").value, "master"));
  el("opening-white").addEventListener("change", () => applyOpeningChange(el("opening-white").value, "w"));
  el("opening-black").addEventListener("change", () => applyOpeningChange(el("opening-black").value, "b"));
  el("opening-toggle-w").addEventListener("click", () => { whiteCollapsed = !whiteCollapsed; renderOpeningColumns(); save(); });
  el("opening-toggle-b").addEventListener("click", () => { blackCollapsed = !blackCollapsed; renderOpeningColumns(); save(); });
  el("auto-collapse-color").addEventListener("change", () => {
    autoCollapseColor = el("auto-collapse-color").checked;
    if (autoCollapseColor) { whiteCollapsed = flipped; blackCollapsed = !flipped; }
    renderOpeningColumns();
    save();
  });
  // per-color speed controls removed

  el("humanmove").addEventListener("change", () => {
    humanMode = el("humanmove").checked;
    save();
    render();
  });
  (el("profile")||{addEventListener:()=>{}}).addEventListener("change", () => {
    const name = (el("profile")||{}).value;
    activeProfile = name;
    const profile = profiles.find((p) => p.name === name);
    if (profile) applyProfile(profile);
    else { save(); renderProfiles(); render(); }
  });
  (el("profile-save")||{addEventListener:()=>{}}).addEventListener("click", () => {
    const input = el("profile-name");
    let name = input.value.trim().slice(0, 28);
    let existing = false;
    if (!name) {
      if (activeProfile && profiles.some((p) => p.name === activeProfile)) { name = activeProfile; existing = true; }
      else name = uniqueProfileName("Profile");
    } else existing = profiles.some((p) => p.name === name);
    const entry = { name, ...profileSnapshot() };
    if (existing) profiles = profiles.map((p) => p.name === name ? entry : p);
    else profiles = [...profiles, entry].slice(-30);
    activeProfile = name;
    input.value = "";
    save();
    renderProfiles();
    render();
    status = `Profile "${name}" saved`;
    setTranslatedText(el("status"), status);
  });
  (el("profile-delete")||{addEventListener:()=>{}}).addEventListener("click", () => {
    const name = (el("profile")||{}).value || activeProfile;
    if (!name) return;
    profiles = profiles.filter((p) => p.name !== name);
    if (activeProfile === name) activeProfile = "";
    save();
    renderProfiles();
    render();
    status = `Profile "${name}" deleted`;
    setTranslatedText(el("status"), status);
  });
  renderThemeGrid();
  var themeGridEl = el("theme-grid");
  if (themeGridEl) themeGridEl.addEventListener("click", (e) => {
    const card = e.target && e.target.closest ? e.target.closest("[data-set-theme]") : null;
    if (card) setTheme(card.dataset.setTheme);
  });
  shadow.querySelectorAll("[data-theme-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = btn.dataset.themeFilter;
      if (!["all", "dark", "light"].includes(next) || next === themeFilter) return;
      themeFilter = next;
      applyThemeFilter();
    });
  });
  var TABS = ["play", "games", "board", "style", "about"];
  function showTab(name) {
    const next = TABS.includes(name) ? name : "play";
    shadow.querySelectorAll(".tab-btn").forEach((btn) => {
      const on = btn.dataset.tab === next;
      btn.classList.toggle("active", on);
      btn.setAttribute("aria-selected", on ? "true" : "false");
      btn.tabIndex = on ? 0 : -1;
    });
    shadow.querySelectorAll(".tab-panel").forEach((panel) => { panel.hidden = panel.dataset.panel !== next; });
    if (next === "games") renderHistory();
  }
  shadow.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => showTab(btn.dataset.tab));
    btn.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft" && e.key !== "Home" && e.key !== "End") return;
      e.preventDefault();
      const idx = TABS.indexOf(btn.dataset.tab);
      const next = e.key === "Home" ? 0 : e.key === "End" ? TABS.length - 1 : (idx + (e.key === "ArrowRight" ? 1 : -1) + TABS.length) % TABS.length;
      const target = shadow.querySelector('.tab-btn[data-tab="' + TABS[next] + '"]');
      if (target) { showTab(TABS[next]); target.focus(); }
    });
  });
  var aboutLogo = shadow.querySelector(".about-logo");
  var avatarSvg = shadow.querySelector(".avatar svg");
  if (aboutLogo && avatarSvg) aboutLogo.appendChild(avatarSvg.cloneNode(true));
  var streamEyeBtn = el("stream-eye");
  if (streamEyeBtn) streamEyeBtn.addEventListener("click", () => setStreamProof(true));
  el("accent-color").addEventListener("input", () => {
    setCustomAccent(el("accent-color").value);
  });
  el("accent-reset").addEventListener("click", () => {
    setCustomAccent("");
  });
  el("arrow-style").addEventListener("change", () => {
    arrowStyle = arrowStyleId(el("arrow-style").value);
    save();
    syncArrowControls();
    drawArrow();
  });
  el("arrow-alts").addEventListener("change", () => {
    showAlternatives = el("arrow-alts").checked;
    save();
    syncArrowControls();
    drawArrow();
  });
  el("arrow-reply").addEventListener("change", () => {
    showReply = el("arrow-reply").checked;
    save();
    syncArrowControls();
    drawArrow();
  });
  _elReal("session-reset").addEventListener("click", () => resetSessionStats(true));
  var arrowCountEl = _elReal("arrow-count");
  if (arrowCountEl) arrowCountEl.addEventListener("click", (e) => {
    const btn = e.target && e.target.closest ? e.target.closest("[data-arrow-count]") : null;
    if (!btn || btn.disabled) return;
    arrowCount = arrowCountId(btn.dataset.arrowCount);
    save();
    syncArrowControls();
    drawArrow();
  });
  el("drag-speed-mode").addEventListener("change", () => {
    dragSpeedMode = el("drag-speed-mode").value === "manual" ? "manual" : "auto";
    if (flipped) blackSpeed = dragSpeedMode === "auto" ? "auto" : String(dragSpeed);
    else whiteSpeed = dragSpeedMode === "auto" ? "auto" : String(dragSpeed);
    save();
    renderSpeedColumnOptions();
    render();
  });
  el("drag-speed").addEventListener("input", () => {
    dragSpeed = Math.max(1, Math.min(10, Number(el("drag-speed").value) || 6));
    dragSpeedMode = "manual";
    if (flipped) blackSpeed = String(dragSpeed); else whiteSpeed = String(dragSpeed);
    const modeSelect = el("drag-speed-mode");
    if (modeSelect) modeSelect.value = "manual";
    save();
    renderSpeedColumnOptions();
    render();
  });
  var panelHeader = shadow.querySelector("header");
  var panelDrag = null;
  panelHeader.addEventListener("pointerdown", (e) => {
    if (e.button !== 0 || e.target.closest("button,a")) return;
    const rect = host.getBoundingClientRect();
    panelDrag = { dx: e.clientX - rect.left, dy: e.clientY - rect.top, sx: e.clientX, sy: e.clientY, moved: false };
    try {
      panelHeader.setPointerCapture(e.pointerId);
    } catch {
    }
    panelHeader.classList.add("dragging");
  });
  panelHeader.addEventListener("pointermove", (e) => {
    if (!panelDrag) return;
    if (!panelDrag.moved && Math.abs(e.clientX - panelDrag.sx) + Math.abs(e.clientY - panelDrag.sy) < 4) return;
    panelDrag.moved = true;
    applyPanelPos({ left: e.clientX - panelDrag.dx, top: e.clientY - panelDrag.dy });
  });
  function endPanelDrag(e) {
    if (!panelDrag) return;
    const moved = panelDrag.moved;
    panelDrag = null;
    panelHeader.classList.remove("dragging");
    try {
      panelHeader.releasePointerCapture(e.pointerId);
    } catch {
    }
    if (moved) save();
  }
  panelHeader.addEventListener("pointerup", endPanelDrag);
  panelHeader.addEventListener("pointercancel", endPanelDrag);
  panelHeader.addEventListener("dblclick", (e) => {
    if (e.target.closest("button,a")) return;
    panelPos = null;
    host.style.removeProperty("left");
    host.style.removeProperty("right");
    host.style.removeProperty("top");
    host.style.right = "14px";
    host.style.top = "70px";
    save();
  });
  el("study-focus").addEventListener("change", () => selectFocus(el("study-focus").value));
  el("auto").addEventListener("change", () => {
    auto = el("auto").checked;
    save();
    if (auto) analyze();
    else {
      cancel();
      status = "Automatic analysis off";
      render();
    }
  });
  el("overlay").addEventListener("change", () => {
    overlayEnabled = el("overlay").checked;
    save();
    draw();
    drawArrow();
  });
  el("btn-analyze2").addEventListener("click", analyze);
  el("collapse").addEventListener("click", () => {
    const main = shadow.querySelector("main");
    main.hidden = !main.hidden;
    const btn = el("collapse");
    btn.classList.toggle("collapsed", main.hidden);
    btn.setAttribute("aria-expanded", main.hidden ? "false" : "true");
  });
  var _load=el("load"); if(_load) _load.addEventListener("click", () => {
    const fen = validFen(((el("fen")||{}).value||"").trim());
    if (!fen) {
      setTranslatedText(el("error"), "Invalid FEN or impossible check state.");
      return;
    }
    if (!board || readBoard(board).placement !== fen.split(" ")[0]) {
      setTranslatedText(el("error"), "FEN pieces do not match the visible board.");
      return;
    }
    el("error").textContent = "";
    manualPending = fen;
    current = "";
    candidate = "";
    dirty = true;
  });
  el("btn-sound").addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    save();
    render();
  });
  const langSeg = el("lang-seg");
  if (langSeg && langSeg.addEventListener) langSeg.addEventListener("click", (e) => {
    const b = e.target && e.target.closest ? e.target.closest("[data-lang]") : null;
    if (b) setLang(b.dataset.lang);
  });
  el("btn-arrow").addEventListener("click", () => {
    showArrow = !showArrow;
    save();
    drawArrow();
    render();
  });
  el("btn-automove").addEventListener("click", () => {
    autoMoveEnabled = !autoMoveEnabled;
    save();
    render();
    if (autoMoveEnabled && selectedMove && analysisSettled) scheduleAutoMove();
  });
  function setStreamProof(on) {
    const next = !!on;
    if (next === streamProof) {
      render();
      return;
    }
    streamProof = next;
    if (streamProof) {
      // Stream Safe: stop the engine search, clear recommendation state, silence sounds and
      // remove the panel, square highlights and arrows from the page DOM entirely.
      cancel();
      status = "Stream Safe active";
      host.remove();
      overlay.remove();
      arrowCanvas.remove();
    } else {
      dirty = true;
      tick();
      setTheme(theme, false);
      if (panelPos) applyPanelPos(panelPos);
      if (auto && current && allowedPage(location.pathname)) {
        analyze();
      } else {
        status = auto ? "Stream Safe off \xB7 waiting for position" : "Stream Safe off";
        draw();
        drawArrow();
        render();
      }
    }
    save();
    render();
  }
  el("btn-stream").addEventListener("click", () => {
    setStreamProof(!streamProof);
  });
  function profileSnapshot() {
    return { theme, customAccent, depth, mode, studyFocus, soundEnabled, soundVolume, autoMoveEnabled, showArrow, arrowStyle, arrowCount: arrowCountId(arrowCount), arrowAlternatives: showAlternatives, showReply, dragSpeedMode, dragSpeed, auto, overlayEnabled, humanMove: humanMode, opening: openingPref, whiteOpening, blackOpening, whiteCollapsed, blackCollapsed, autoCollapseColor, whiteSpeed, blackSpeed };
  }
  function uniqueProfileName(base) {
    for (let i = profiles.length + 1; i < 999; i++) if (!profiles.some((p) => p.name === `${base} ${i}`)) return `${base} ${i}`;
    return `${base} ${Date.now() % 1e4}`;
  }
  function renderProfiles() { const sel = _elReal("profile"); if (!sel || typeof sel.replaceChildren !== "function") return;
    sel.replaceChildren(new Option(lang === "ru" ? "\u2014 \u043d\u0435\u0442 \u2014" : "\u2014 none \u2014", ""));
    for (const p of profiles) sel.append(new Option(p.name, p.name));
    const active = activeProfile && profiles.some((p) => p.name === activeProfile) ? activeProfile : "";
    sel.value = active;
    const del = el("profile-delete");
    if (del) del.hidden = !active;
    const input = el("profile-name");
    if (input) input.placeholder = active ? tr(`Update "${active}" or name a new profile`) : tr("Profile name");
  }
  function renderProfileHint() {
    const hint = el("profile-hint");
    if (!hint) return;
    if (activeProfile && profiles.some((p) => p.name === activeProfile)) setTranslatedText(hint, `Active profile: ${activeProfile}. Change settings as you like, then press Save to update it.`);
    else if (profiles.length) setTranslatedText(hint, "Pick a profile to apply it, or save the current settings as a new one.");
    else setTranslatedText(hint, "Save theme, accent, mode, focus, depth, opening and sound as a reusable profile.");
  }
  function renderOpeningOptions() {
    const sel = el("opening");
    if (!sel) return;
    const suggested = (OPENING_SUGGESTIONS[mode] ?? []).filter((id) => Object.hasOwn(OPENINGS, id));
    const esc = (value) => String(value).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
    const ids = Object.keys(OPENINGS);
    const isGambit = (id) => /gambit/i.test(id + " " + OPENINGS[id].name);
    const opt = (id) => `<option value="${id}">${esc(OPENINGS[id].name)} (${esc(OPENINGS[id].eco)})</option>`;
    let html = '<option value="auto">Auto \xB7 suggested for mode</option>';
    const gambits = ids.filter(isGambit);
    if (gambits.length) html += `<optgroup label="Gambits">${gambits.map(opt).join("")}</optgroup>`;
    if (suggested.length) html += `<optgroup label="Suggested \xB7 ${esc(MODES[mode].label)}">${suggested.map((id) => `<option value="${id}">${esc(OPENINGS[id].name)}</option>`).join("")}</optgroup>`;
    html += `<optgroup label="All openings">${ids.map(opt).join("")}</optgroup>`;
    sel.innerHTML = html;
    if (lang === "ru") applyLanguageRu(sel);
    sel.value = openingId(openingPref);
    renderOpeningColumnOptions();
  }
  function renderOpeningColumnOptions() {
    const esc = (value) => String(value).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
    const ids = Object.keys(OPENINGS);
    const opt = (id) => `<option value="${id}">${esc(OPENINGS[id].name)} (${esc(OPENINGS[id].eco)})</option>`;
    for (const side of ["w", "b"]) {
      const sel = el(side === "w" ? "opening-white" : "opening-black");
      if (!sel) continue;
      const sideIds = ids.filter((id) => openingSide(id) === side);
      const gambits = sideIds.filter((id) => /gambit/i.test(id + " " + OPENINGS[id].name));
      const others = sideIds.filter((id) => !/gambit/i.test(id + " " + OPENINGS[id].name));
      let html = `<option value="auto">Auto \xB7 ${side === "w" ? "White" : "Black"}</option>`;
      if (gambits.length) html += `<optgroup label="${side === "w" ? "White gambits" : "Black countergambits"}">${gambits.map(opt).join("")}</optgroup>`;
      if (others.length) html += `<optgroup label="${side === "w" ? "White openings" : "Black defences"}">${others.map(opt).join("")}</optgroup>`;
      sel.innerHTML = html;
      if (lang === "ru") applyLanguageRu(sel);
      sel.value = openingId(side === "w" ? whiteOpening : blackOpening);
    }
    renderOpeningColumns();
  }
    function renderSpeedColumnOptions() { /* removed */ }
  function renderOpeningColumns() {
    if (whiteCollapsed && blackCollapsed) blackCollapsed = !flipped;
    const colW = el("col-w"), colB = el("col-b"), grid = el("opening-grid");
    if (colW) colW.classList.toggle("collapsed", whiteCollapsed);
    if (colB) colB.classList.toggle("collapsed", blackCollapsed);
    if (grid) grid.classList.toggle("one-col", whiteCollapsed || blackCollapsed);
    const btnW = el("opening-toggle-w"), btnB = el("opening-toggle-b");
    if (btnW) { btnW.querySelector("span").textContent = whiteCollapsed ? "\u25B8" : "\u25BE"; btnW.classList.toggle("active", !flipped); }
    if (btnB) { btnB.querySelector("span").textContent = blackCollapsed ? "\u25B8" : "\u25BE"; btnB.classList.toggle("active", flipped); }
    const ac = el("auto-collapse-color");
    if (ac) ac.checked = autoCollapseColor;
  }
  function renderOpeningHint() {
    const hint = el("opening-hint");
    if (!hint) return;
    const side = flipped ? "b" : "w";
    const raw = effectiveOpening();
    const suggested = openingListForMode(side);
    const activeOp = resolvedOpening(current);
    if (activeOp !== "auto" && Object.hasOwn(OPENINGS, activeOp)) {
      const op = OPENINGS[activeOp];
      const ob = current ? openingBookMove(current) : null;
      const prefix = raw === "auto" ? "Auto \xB7 " : "";
      const src = `${prefix}${op.name} (${op.eco}) \xB7 ${op.desc} ${current ? (ob ? `\xB7 Book move: ${ob.san}` : "\xB7 Out of book \u2014 mode takes over.") : ""}`.trim();
      const ru = `${raw === "auto" ? "Авто \xB7 " : ""}${ruTranslate(op.name)} (${op.eco}) \xB7 ${ruTranslate(op.desc)}${current ? (ob ? ` \xB7 Ход из книги: ${ob.san}` : " \xB7 Вне книги \u2014 решает режим.") : ""}`.trim();
      setTranslatedText(hint, src, lang === "ru" ? ru : void 0);
    } else {
      const waiting = side === "b" ? " Black defence will be picked after White's first move." : "";
      const src = `Auto \xB7 suggested for ${MODES[mode].label}: ${suggested.map((id) => OPENINGS[id].name).join(", ") || "free play"}.${waiting}`;
      const ru = `Авто \xB7 рекомендуется для режима ${ruTranslate(MODES[mode].label)}: ${suggested.map((id) => ruTranslate(OPENINGS[id].name)).join(", ") || "свободная игра"}.${side === "b" ? " Защиту чёрных выберем после первого хода белых." : ""}`;
      setTranslatedText(hint, src, lang === "ru" ? ru : void 0);
    }
  }
  function syncControls() {
    syncModePicker();
    syncFocusPicker();
    renderOpeningOptions();
    renderSpeedColumnOptions();
    openingPref = effectiveOpening();
    el("opening").value = openingId(openingPref);
    el("opening-white").value = openingId(whiteOpening);
    el("opening-black").value = openingId(blackOpening);
    renderOpeningColumns();
    setTheme(theme, false);
    setCustomAccent(customAccent, false);
    el("auto").checked = auto;
    el("overlay").checked = overlayEnabled;
    syncArrowControls();
    el("drag-speed-mode").value = dragSpeedMode === "manual" ? "manual" : "auto";
    el("drag-speed").value = String(dragSpeed);
    el("drag-speed").disabled = dragSpeedMode !== "manual";
    el("depth").value = String(depth);
    el("humanmove").checked = humanMode;
    renderProfiles();
  }
  function applyProfile(profile) {
    depth = Math.max(1, Math.min(40, Number(profile.depth) || 16));
    mode = modeId(profile.mode);
    studyFocus = focusId(profile.studyFocus);
    const preset = MODES[mode] || MODES.expert;
    theme = themeId(profile.theme ?? preset.theme);
    customAccent = normalizeAccent(profile.customAccent);
    soundEnabled = profile.soundEnabled !== void 0 ? profile.soundEnabled !== false : preset.sound.enabled !== false;
    soundVolume = profile.soundVolume !== void 0 ? volumeId(profile.soundVolume) : volumeId(preset.sound.volume);
    autoMoveEnabled = !!profile.autoMoveEnabled;
    showArrow = profile.showArrow !== false;
    arrowStyle = arrowStyleId(profile.arrowStyle);
    arrowCount = arrowCountId(profile.arrowCount);
    showAlternatives = profile.arrowAlternatives !== false;
    showReply = profile.showReply !== false;
    dragSpeedMode = profile.dragSpeedMode === "manual" ? "manual" : "auto";
    dragSpeed = Math.max(1, Math.min(10, Number(profile.dragSpeed) || 6));
    auto = profile.auto !== false;
    overlayEnabled = profile.overlayEnabled !== false;
    humanMode = profile.humanMove !== false;
    openingPref = openingId(profile.opening);
    whiteOpening = openingId(profile.whiteOpening ?? (openingSide(openingPref) === "w" ? openingPref : "auto"));
    blackOpening = openingId(profile.blackOpening ?? (openingSide(openingPref) === "b" ? openingPref : "auto"));
    resetAutoPick();
    whiteCollapsed = !!profile.whiteCollapsed;
    blackCollapsed = !!profile.blackCollapsed;
    autoCollapseColor = profile.autoCollapseColor !== false;
    whiteSpeed = typeof profile.whiteSpeed === "string" ? profile.whiteSpeed : "9";
    blackSpeed = typeof profile.blackSpeed === "string" ? profile.blackSpeed : "4";
    syncControls();
    applyColorSpeedToGlobal();
    save();
    dirty = true;
    if (auto && current) analyze();
    else {
      cancel();
      status = `Profile "${profile.name}" applied`;
      render();
    }
  }
  function save() {
    chrome.storage.local.set({ auto, overlayEnabled, depth, mode, studyFocus, modeErrors: modeErrorOverrides, soundEnabled, soundVolume, autoMoveEnabled, humanMove: humanMode, opening: openingPref, whiteOpening, blackOpening, whiteCollapsed, blackCollapsed, autoCollapseColor, whiteSpeed, blackSpeed, showArrow, arrowStyle, arrowCount: arrowCountId(arrowCount), arrowAlternatives: showAlternatives, showReply, dragSpeedMode, dragSpeed, streamProof, theme, customAccent, panelPos, profiles, activeProfile });
  }
  // load privacy settings on startup
  try {
    if (chrome.runtime?.id) {
      chrome.storage.local.get([
        'qc-my-username','qc-select-mine','qc-custom-mine',
        'qc-spoof-name','qc-title-select','qc-select-opp'
      ], function(d) {
        if (!d) return;
        if (shadow.getElementById('qc-my-username') && d['qc-my-username']) shadow.getElementById('qc-my-username').value = d['qc-my-username'];
        if (shadow.getElementById('qc-select-mine') && d['qc-select-mine']) shadow.getElementById('qc-select-mine').value = d['qc-select-mine'];
        if (shadow.getElementById('qc-custom-mine') && d['qc-custom-mine']) shadow.getElementById('qc-custom-mine').value = d['qc-custom-mine'];
        if (shadow.getElementById('qc-spoof-name')  && d['qc-spoof-name'])  shadow.getElementById('qc-spoof-name').value  = d['qc-spoof-name'];
        if (shadow.getElementById('qc-title-select')&& d['qc-title-select'])shadow.getElementById('qc-title-select').value= d['qc-title-select'];
        if (shadow.getElementById('qc-select-opp')  && d['qc-select-opp'])  shadow.getElementById('qc-select-opp').value  = d['qc-select-opp'];
        if (shadow.getElementById('qc-spoof-elo')    && d['qc-spoof-elo'])    shadow.getElementById('qc-spoof-elo').value    = d['qc-spoof-elo'];
        var wrap = shadow.getElementById('qc-custom-mine-wrap');
        var ms = shadow.getElementById('qc-select-mine');
        if (wrap && ms) wrap.style.display = ms.value === 'replace' ? 'flex' : 'none';
      });
    }
  } catch(e) {}
  // wire privacy listeners
  ['qc-select-mine','qc-select-opp','qc-title-select'].forEach(function(id) {
    var el3 = shadow.getElementById(id); if (el3) el3.addEventListener('change', qcSavePrivacy);
  });
  ['qc-my-username','qc-custom-mine','qc-spoof-name','qc-spoof-elo'].forEach(function(id) {
    var el3 = shadow.getElementById(id); if (el3) el3.addEventListener('input', qcSavePrivacy);
  });

  chrome.storage.local.get(["auto", "overlayEnabled", "depth", "mode", "studyFocus", "modeErrors", "soundEnabled", "soundVolume", "autoMoveEnabled", "humanMove", "opening", "whiteOpening", "blackOpening", "whiteCollapsed", "blackCollapsed", "autoCollapseColor", "whiteSpeed", "blackSpeed", "showArrow", "arrowStyle", "arrowCount", "arrowAlternatives", "showReply", "dragSpeedMode", "dragSpeed", "streamProof", "theme", "customAccent", "panelPos", "profiles", "activeProfile"]).then((s) => {
    auto = s.auto !== false;
    overlayEnabled = s.overlayEnabled !== false;
    depth = Math.max(1, Math.min(40, Number(s.depth) || 16));
    mode = modeId(s.mode);
    studyFocus = focusId(s.studyFocus);
    if (s.modeErrors && typeof s.modeErrors === "object") {
      modeErrorOverrides = {};
      for (const [id, value] of Object.entries(s.modeErrors)) {
        if (MODES[id]) modeErrorOverrides[id] = clampErrorRate(value);
      }
    }
    // Saved theme/sound win over the mode preset on load; the preset only fills in missing keys.
    soundEnabled = s.soundEnabled !== void 0 ? s.soundEnabled !== false : true;
    soundVolume = s.soundVolume !== void 0 ? volumeId(s.soundVolume) : 1;
    autoMoveEnabled = !!s.autoMoveEnabled;
    humanMode = s.humanMove !== false;
    openingPref = openingId(s.opening);
    whiteOpening = openingId(s.whiteOpening ?? (openingSide(openingPref) === "w" ? openingPref : "auto"));
    blackOpening = openingId(s.blackOpening ?? (openingSide(openingPref) === "b" ? openingPref : "auto"));
    resetAutoPick();
    whiteCollapsed = !!s.whiteCollapsed;
    blackCollapsed = s.blackCollapsed !== void 0 ? !!s.blackCollapsed : true;
    autoCollapseColor = s.autoCollapseColor !== false;
    whiteSpeed = typeof s.whiteSpeed === "string" ? s.whiteSpeed : "9";
    blackSpeed = typeof s.blackSpeed === "string" ? s.blackSpeed : "4";
    profiles = sanitizeProfiles(s.profiles);
    activeProfile = typeof s.activeProfile === "string" && profiles.some((p) => p.name === s.activeProfile) ? s.activeProfile : "";
    showArrow = s.showArrow !== false;
    arrowStyle = arrowStyleId(s.arrowStyle);
    arrowCount = arrowCountId(s.arrowCount);
    showAlternatives = s.arrowAlternatives !== false;
    showReply = s.showReply !== false;
    dragSpeedMode = s.dragSpeedMode === "manual" ? "manual" : "auto";
    dragSpeed = Math.max(1, Math.min(10, Number(s.dragSpeed) || 6));
    theme = themeId(s.theme);
    customAccent = normalizeAccent(s.customAccent);
    if (s.panelPos && Number.isFinite(Number(s.panelPos.left)) && Number.isFinite(Number(s.panelPos.top))) applyPanelPos(s.panelPos);
    // restore stream-proof state across page loads
    if (s.streamProof) setStreamProof(true);
    applyColorSpeedToGlobal();
    syncControls();
    dirty = true;
    render();
  });
  // Keep the panel in sync when the popup (or another tab) changes the theme or accent.
  if (chrome.storage && chrome.storage.onChanged) chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== "local") return;
    if (changes.theme && changes.theme.newValue !== void 0) {
      const nextTheme = themeId(changes.theme.newValue);
      if (nextTheme !== theme) {
        theme = nextTheme;
        host.dataset.theme = nextTheme;
        syncThemePicker();
        applyOverlayTheme();
        syncAccentPicker();
        drawArrow();
      }
    }
    if (changes.customAccent && changes.customAccent.newValue !== void 0) {
      const nextAccent = normalizeAccent(changes.customAccent.newValue);
      if (nextAccent !== customAccent) setCustomAccent(nextAccent, false);
    }
  });
  window.addEventListener("keydown", (e) => {
    // Work out the real focus target (shadow DOM aware; events fired at window have no composed path)
    const path = typeof e.composedPath === "function" ? e.composedPath() : [];
    const target = path[0] || e.target;
    const typing = !!target && (target.tagName === "TEXTAREA" || target.isContentEditable === true || (target.tagName === "INPUT" && !["range", "color", "checkbox", "radio", "button"].includes(target.type)));
    // Shift+S toggles Stream Safe in ANY keyboard layout (e.code = physical S key) and in the capture phase,
    // so chess.com cannot swallow it. While Stream Safe is ON it always works, even from a focused chat box,
    // so the panel can never get "stuck" hidden. While OFF, typing a capital S in a text field is left alone.
    if (e.shiftKey && !e.ctrlKey && !e.altKey && !e.metaKey && (e.code === "KeyS" || e.key === "S" || e.key === "s" || e.key === "Ы" || e.key === "ы")) {
      if (!typing || streamProof) {
        if (!e.repeat) setStreamProof(!streamProof);
        e.preventDefault();
        e.stopPropagation();
        return;
      }
    }
    // other shortcuts: ignore while typing in inputs, but keep them working after sliders/pickers/checkboxes
    if (typing) return;
    if (e.code === "KeyA" || e.key === "a" || e.key === "A" || e.key === "ф" || e.key === "Ф") {
      analyze();
      e.preventDefault();
      e.stopPropagation();
      return;
    }
    if (e.code === "Space" || e.key === " ") {
      // Category headers use Space/Enter to toggle collapse; let their own handler run.
      if (target && target.closest && target.closest(".group-label")) return;
      auto = !auto;
      el("auto").checked = auto;
      save();
      if (auto) analyze();
      e.preventDefault();
      e.stopPropagation();
    }
  }, true);

  // ---- Collapsible categories (Play / Board / Style / About group labels) ----
  var collapsedCats = {};
  var CAT_I18N = {
    "Mode": "cat_mode", "Focus": "cat_focus", "Opening": "cat_opening", "Engine": "cat_engine",
    "Board overlays": "cat_overlays", "Cursor & moves": "cat_cursor", "Stream": "cat_stream",
    "Theme": "cat_theme", "Accent": "cat_accent", "Shortcuts": "cat_shortcuts",
    "Legend": "cat_legend", "Credits": "cat_credits", "Session": "cat_session"
  };
  function catKeyFor(title) {
    return "cat-" + String(title).toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  }
  function applyCollapsedCats() {
    shadow.querySelectorAll(".group-label[data-cat-init]").forEach((label) => {
      const collapsed = !!(collapsedCats && collapsedCats[label.dataset.cat]);
      label.classList.toggle("collapsed", collapsed);
      label.setAttribute("aria-expanded", collapsed ? "false" : "true");
      (label._catBody || []).forEach((node) => node.classList.toggle("cat-hidden", collapsed));
    });
  }
  function initCategoryCollapse() {
    shadow.querySelectorAll(".tab-panel .group-label").forEach((label) => {
      if (label.dataset.catInit) return;
      label.dataset.catInit = "1";
      const right = label.querySelector(".gl-right");
      let title = "";
      label.childNodes.forEach((n) => { if (n.nodeType === 3) title += n.textContent; });
      title = title.replace(/\s+/g, " ").trim();
      const key = catKeyFor(title);
      label.dataset.cat = key;
      label.replaceChildren();
      const titleSpan = document.createElement("span");
      titleSpan.className = "gl-title";
      titleSpan.textContent = title;
      if (CAT_I18N[title]) titleSpan.dataset.i18n = CAT_I18N[title];
      label.appendChild(titleSpan);
      if (right) label.appendChild(right);
      const chev = document.createElement("i");
      chev.className = "gl-chev";
      chev.setAttribute("aria-hidden", "true");
      chev.textContent = "\u25BE";
      label.appendChild(chev);
      label.setAttribute("role", "button");
      label.setAttribute("tabindex", "0");
      label.setAttribute("aria-expanded", "true");
      const body = [];
      let node = label.nextElementSibling;
      while (node && !node.classList.contains("group-label")) { body.push(node); node = node.nextElementSibling; }
      label._catBody = body;
      label.addEventListener("click", () => {
        const collapsed = !label.classList.contains("collapsed");
        collapsedCats[key] = collapsed;
        if (!collapsed) delete collapsedCats[key];
        applyCollapsedCats();
        try { chrome.storage.local.set({ collapsedCats }); } catch (e) {}
      });
      label.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " " || e.code === "Space") { e.preventDefault(); e.stopPropagation(); label.click(); }
      });
    });
    applyCollapsedCats();
  }
  initCategoryCollapse();
  try {
    chrome.storage.local.get(["collapsedCats"]).then((s) => {
      if (s && s.collapsedCats && typeof s.collapsedCats === "object") { collapsedCats = s.collapsedCats; applyCollapsedCats(); }
    }).catch(() => {});
  } catch (e) {}

  // ---- Interface language (EN default, optional RU; instant, persisted) ----
  var lang = "en";
  var I18N_RU = {
    "Play": "Игра", "Board": "Доска", "Style": "Стиль", "About": "О нас",
    "Auto-Move": "Авто-ход", "Sound": "Звук", "Arrow": "Стрелка", "Analyze": "Анализ",
    "Mode": "Режим", "Focus": "Фокус", "Opening": "Дебют", "Engine": "Движок", "Session": "Сессия",
    "Mistake rate": "Процент ошибок", "Fewer mistakes": "Меньше ошибок", "More mistakes": "Больше ошибок",
    "Chance for this mode to choose a weaker move after the opening. 0% keeps the engine best.": "Вероятность выбрать более слабый ход после дебюта. 0% — всегда лучший ход движка.",
    "Accuracy": "Точность", "Avg CPL": "Средний CPL", "Mistakes": "Ошибки", "Blunders": "Зевки",
    "W / D / L": "В / Н / П", "Games": "Игры", "Game history": "История партий",
    "Export": "Экспорт", "Import": "Импорт", "Clear": "Очистить",
    "Back to games": "Назад к партиям", "← Back to games": "← Назад к партиям",
    "Moves": "Ходы", "Your moves": "Ваши ходы", "Open game": "Открыть партию",
    "No completed games yet.": "Завершённых партий пока нет.",
    "Finish a chess.com or Lichess game and PocketFish will save a local review.": "Заверши партию на chess.com или Lichess, и PocketFish сохранит локальный разбор.",
    "Completed games from this browser only. No account, no upload.": "Завершённые партии хранятся только в этом браузере. Без аккаунта и отправки на сервер.",
    "No move list stored for this game.": "Для этой партии список ходов не сохранён.",
    "Chess opening": "Шахматный дебют", "Chess game": "Шахматная партия",
    "Lichess game": "Партия Lichess", "chess.com game": "Партия chess.com",
    "Only your moves with an engine evaluation before and after are counted.": "Учитываются только ваши ходы с оценкой движка до и после хода.",
    "Predicted reply": "Предсказанный ответ", "Reply": "Ответ",
    "Dashed theme-colored prediction: on your turn it previews the opponent's reply from PV[1]; on the opponent's turn it shows their single predicted move. Not counted in the 1/2/3 arrows.": "Пунктирный прогноз в цвете темы: в ваш ход показывает ожидаемый ответ противника из PV[1], а в ход противника — один предсказанный ход противника. Не входит в лимит 1/2/3 стрелок.",
    "Idle": "Ожидание", "Starting": "Запуск", "Searching": "Поиск", "Ready": "Готов", "Error": "Ошибка",
    "Standard chess only": "Только стандартные шахматы",
    "PocketFish supports standard chess on Lichess for now. This variant is not analyzed and the engine stays off.": "PocketFish пока поддерживает только стандартные шахматы на Lichess. Этот вариант не анализируется, движок остаётся выключенным.",
    "Unsupported Lichess variant": "Неподдерживаемый вариант Lichess",
    "engine disabled": "движок отключён",
    "Opponent prediction · not a move instruction": "Прогноз хода противника · это не инструкция для вашего хода",
    "Opponent's turn — the dashed theme-colored arrow is a prediction of their move. Your move hints return on your turn.": "Ход противника — пунктирная стрелка в цвете темы показывает прогноз его хода. Подсказки для вашего хода вернутся в ваш ход.",
    "Waiting for opponent prediction.": "Ожидание прогноза хода противника.",
    "State": "Состояние", "Speed": "Скорость", "Hash": "Хеш", "not started yet": "ещё не запущен",
    "depth": "глубина", "target depth": "целевая глубина", "nodes": "узлов", "sec": "с",
    "Board overlays": "Подсветка доски", "Cursor & moves": "Курсор и ходы", "Stream": "Стрим",
    "Theme": "Тема", "Accent": "Акцент", "Sound": "Звук", "Language": "Язык",
    "Shortcuts": "Горячие клавиши", "Legend": "Легенда", "Credits": "Авторы",
    "Mode ": "Режим", "Focus ": "Фокус", "Theme ": "Тема",
    "Each mode sets engine strength, move style, opening pool and sound preset. Your theme and accent stay unchanged.": "Каждый режим задаёт силу движка, стиль ходов, пул дебютов и звуковой пресет. Тема и акцент не меняются.",
    "Focus shapes move choices among the best lines and the coaching plans in Continuation.": "Фокус определяет выбор хода среди лучших линий и планы в блоке «Продолжение».",
    "Preferred opening": "Предпочтительный дебют",
    "Auto-collapse other colour": "Сворачивать другой цвет",
    "White": "Белые", "Black": "Чёрные",
    "Depth": "Глубина", "Auto-analyze": "Авто-анализ", "Human auto-move": "Человечный авто-ход",
    "Natural timing, curved mouse path, hover and human-like move choices while Auto-Move is active": "Естественный тайминг, кривая траектория мыши, наведение и человечный выбор ходов при активном Авто-ходе",
    "Continuation": "Продолжение",
    "Highlights": "Подсветка", "Show alternatives": "Показывать альтернативы", "Arrows": "Стрелки",
    "Arrow style": "Стиль стрелок", "Move": "Ход", "Alt 2": "Альт 2", "Alt 3": "Альт 3", "Destination": "Цель",
    "Drag speed": "Скорость перетаскивания", "Auto": "Авто", "Manual": "Вручную",
    "Stream Safe": "Безопасный стрим",
    "Instantly removes the panel, square highlights, and arrows from the page. Bring everything back with Shift+S or Show panel in the popup.": "Мгновенно убирает панель, подсветку клеток и стрелки со страницы. Вернуть всё можно через Shift+S или кнопку Show panel в popup.",
    "Hide panel now": "Скрыть панель",
    "Custom accent": "Свой акцент", "Reset": "Сбросить",
    "Overrides the accent color for the panel, arrow, and source highlight. Reset returns to the theme accent.": "Переопределяет акцентный цвет панели, стрелки и подсветки источника. Сброс возвращает акцент темы.",
    "Meme voice clips": "Мемные голосовые клапы",
    "Spoken meme clips for brilliant moves and checkmates": "Голосовые мем-клапы для блестящих ходов и матов",
    "Interface language": "Язык интерфейса",
    "Chess vision assistant for chess.com and Lichess": "Шахматный ассистент для chess.com и Lichess",
    "Analyze now": "Анализировать сейчас", "Auto-analyze on / off": "Авто-анализ вкл / выкл",
    "Move panel / reset position": "Переместить панель / сбросить позицию",
    "drag header · double-click": "тяните заголовок · двойной клик",
    "Built and coded by": "Создал и написал код", "Designed by": "Дизайн —", "Heavily inspired by": "Под сильным вдохновением от",
    "Searching for board": "Поиск доски", "Waiting for verified position": "Ожидание проверенной позиции",
    "Analyzing…": "Анализ…", "Analysis ready": "Анализ готов",
    "Analysis ready (time limit)": "Анализ готов (лимит времени)",
    "Opening book move ready": "Ход из дебютной книги готов",
    "Checkmate": "Мат", "Stalemate": "Пат", "Draw by repetition": "Ничья по троекратному повторению",
    "Draw / game over": "Ничья / партия окончена",
    "Choose the promotion piece shown below.": "Выберите фигуру превращения, показанную ниже.",
    "Waiting for a move recommendation.": "Ожидание рекомендации хода.",
    "Position synchronized": "Позиция синхронизирована", "Mode updated": "Режим обновлён",
    "White to move": "Белые ходят", "Black to move": "Чёрные ходят",
    "Weak & forgiving": "Слабый и прощающий", "Relaxed learner": "Спокойное обучение",
    "Practical & human": "Практичный и человечный", "Fast replies": "Быстрые ответы",
    "Wild & varied": "Хаос и разнообразие", "Sharp lines": "Острые линии",
    "Aggressive sacrifices": "Агрессивные жертвы", "Traps & sacrifices": "Ловушки и жертвы",
    "Solid & safe": "Надёжный и безопасный", "Human-like & quiet": "Похож на человека, тихий",
    "Deep conversion": "Глубокая реализация", "Full strength": "Полная сила",
    "Deep calculation": "Глубокий расчёт", "Maximum power": "Максимальная мощность",
    "Beginner strength · loose, forgiving moves": "Начальный уровень · свободные, прощающие ходы",
    "Gentle guidance · occasional weaker move · easy pace": "Мягкие подсказки · иногда более слабый ход · лёгкий темп",
    "Club strength · practical forcing moves · human touch": "Клубный уровень · практичные форсированные ходы · человеческий почерк",
    "Quick practical moves for bullet and blitz": "Быстрые практичные ходы для пули и блица",
    "Maximum variety · unpredictable human-like choices": "Максимум разнообразия · непредсказуемые человечные решения",
    "Sharp tactical calculation · checks, captures and threats": "Острый тактический расчёт · шахи, взятия и угрозы",
    "Aggressive forcing play · sound sacrifices and attacks": "Агрессивная форсированная игра · корректные жертвы и атаки",
    "Traps, sound sacrifices and gambit weapons": "Ловушки, корректные жертвы и гамбитное оружие",
    "Solid low-risk choices · keeps the position tight": "Надёжные решения с низким риском · держит позицию плотной",
    "Human-like play · anti-detection · varied moves": "Человечная игра · анти-детект · разнообразные ходы",
    "Precise deep calculation for endgame conversion": "Точный глубокий расчёт для реализации эндшпиля",
    "Full NNUE model · deep, precise best-move play": "Полная NNUE-модель · глубокая точная игра лучшими ходами",
    "Master-level depth and long calculation for critical positions": "Мастерская глубина и длинный расчёт для критических позиций",
    "Maximum engine power · full NNUE · depth 40 · 30s · 128MB hash": "Максимальная мощность движка · полная NNUE · глубина 40 · 30 с · хеш 128 МБ",
    "Even priorities": "Сбалансированные приоритеты", "Checks, captures, threats": "Шахи, взятия, угрозы",
    "Forcing lines & replies": "Форсированные линии и ответы", "Castle, shield, loose pieces": "Рокировка, защита, слабые фигуры",
    "Tempo, activity, attack": "Темп, активность, атака", "Simplify, activate the king": "Упрощение, активный король",
    "Centre, development, castle": "Центр, развитие, рокировка"
  };
  var I18N_RU_SUBS = [
    [/^Suggested · (.+)$/, function (m, mode) { return "Рекомендуемые · " + (I18N_RU[mode] || mode); }],
    [/^Rating (\d+[–-]\d+)$/, "Рейтинг $1"],
    [/^(\d+(?:\.\d+)?) kN\/s$/, "$1 тыс. узл./с"],
    [/^Skill (\d+) · d(\d+) · (\d+(?:\.\d+)?)s$/, "Сила $1 · d$2 · $3 с"],
    [/^Update "(.+)" or name a new profile$/, "Обновить «$1» или сохранить новый профиль"],
    [/^(.+) \(([A-E]\d{2})\)$/, function (m, name, eco) { return Object.prototype.hasOwnProperty.call(I18N_RU, name) ? I18N_RU[name] + " (" + eco + ")" : m; }],
    [/Skill (\d+)\/20/g, "Сила $1/20"],
    [/\bSkill\b/g, "Скилл"],
    [/depth ≤/g, "глубина ≤"],
    [/(\d+(?:\.\d+)?)s ·/g, "$1 с ·"],
    [/(\d+)MB hash/g, "$1 МБ хеш"],
    [/Balanced focus/g, "Сбалансированный фокус"],
    [/Tactics focus/g, "Тактический фокус"],
    [/Calculation focus/g, "Фокус расчёта"],
    [/King Safety focus/g, "Фокус безопасности короля"],
    [/Initiative focus/g, "Фокус инициативы"],
    [/Endgame focus/g, "Фокус эндшпиля"],
    [/Openings focus/g, "Фокус дебютов"],
    [/^Profile "(.+)" saved$/, 'Профиль "$1" сохранён'],
    [/^Profile "(.+)" applied$/, 'Профиль "$1" применён'],
    [/^Profile "(.+)" deleted$/, 'Профиль "$1" удалён']
  ];
  // Additional RU entries and pattern rules for dynamic / composed strings.
  Object.assign(I18N_RU, {
    // Mode labels, focus labels and coaching notes
    "Rookie": "Новичок", "Casual": "Любитель", "Club": "Клубный", "Blitz": "Блиц",
    "Chaos": "Хаос", "Tactician": "Тактик", "Berserker": "Берсерк", "Gambiteer": "Гамбитчик",
    "Defender": "Защитник", "Stealth": "Стелс", "Endgame": "Эндшпиль", "Expert": "Эксперт",
    "Master": "Мастер", "Ultra": "Ультра",
    "Balanced": "Сбалансированный", "Tactics": "Тактика", "Calculation": "Расчёт",
    "King Safety": "Безопасность короля", "Initiative": "Инициатива", "Openings": "Дебюты",
    "Develop pieces, secure your king, and calculate forcing replies.": "Развивайте фигуры, защитите короля и считайте форсированные ответы.",
    "Study tactics: compare checks, captures, and threats before quiet moves.": "Тактика: сравнивайте шахи, взятия и угрозы до тихих ходов.",
    "Study calculation: examine the opponent’s forcing replies before committing.": "Расчёт: проверяйте форсированные ответы соперника до решения.",
    "Study safety: check king exposure and loose pieces before opening the position.": "Безопасность: проверяйте открытость короля и незащищённые фигуры до вскрытия позиции.",
    "Study initiative: develop with tempo and coordinate active pieces.": "Инициатива: развивайтесь с темпом и согласуйте активные фигуры.",
    "Study conversion: improve pieces, simplify favorable positions, and activate the endgame king.": "Реализация: улучшайте фигуры, упрощайте выгодные позиции и активизируйте короля в эндшпиле.",
    "Study openings: claim the centre, develop with purpose, and castle early.": "Дебют: занимайте центр, развивайтесь с целью и рано рокируйтесь.",
    // Theme names and option labels
    "Coral": "Коралл", "Deep Ocean": "Глубокий океан", "Midnight": "Полночь", "Emerald": "Изумруд",
    "Violet": "Фиалка", "Ember": "Уголёк", "Mono": "Моно", "Aurora": "Аврора", "Frost": "Иней", "Paper": "Бумага",
    "Ruby": "Рубин", "Sage": "Шалфей",
    "Sakura": "Сакура", "Lavender": "Лаванда", "Sand": "Песок", "Onyx": "Оникс",
    "Synthwave": "Синтвейв", "Olive": "Олива", "Cobalt": "Кобальт", "Dusk": "Сумерки",
    "Classic": "Классика", "Thin": "Тонкая", "Bold": "Жирная", "Dashed": "Пунктир", "Neon": "Неон",
    "All": "Все", "Dark": "Тёмные", "Light": "Светлые", "Theme type": "Тип темы",
    "Gambits": "Гамбиты", "All openings": "Все дебюты",
    // Statuses and dynamic phrases
    "Waiting": "Ожидание", "Waiting for board to settle": "Ожидание стабилизации доски",
    "Waiting for stable board": "Ожидание стабильной доски", "Choose promotion piece": "Выберите фигуру превращения",
    "No supported board found": "Поддерживаемая доска не найдена",
    "Pawn reached the last rank · promotion choice pending": "Пешка достигла последней горизонтали · ожидание превращения",
    "Position uncertain — supply full FEN": "Позиция неоднозначна — укажите полный FEN",
    "Starting compatibility engine…": "Запуск движка совместимости…", "No legal engine line": "Нет легальной линии движка",
    "Paused while tab is hidden": "Пауза: вкладка скрыта", "Resynchronizing": "Ресинхронизация",
    "Automatic analysis off": "Авто-анализ выключен", "Stream Safe active": "Безопасный стрим включён",
    "Stream Safe is on": "Безопасный стрим включён",
    // Coaching
    "Choose a legal recommendation to see move instructions.": "Выберите рекомендованный ход, чтобы увидеть подсказку.",
    "No scored engine continuation is attached to this move.": "Для этого хода нет оценённого продолжения движка.",
    // Game history
    "Open original game ↗": "Открыть оригинальную партию ↗",
    "Evaluation graph": "График оценки",
    "moves": "ходов", "acc": "точн.", "blunders": "зевков", "mistakes": "ошибок",
    "Clear all locally saved PocketFish games?": "Удалить все локально сохранённые партии PocketFish?",
    "No move list stored for this game.": "Для этой партии список ходов не сохранён.",
    // Post-game deep review
    "brilliant": "брил.",
    "Your accuracy": "Ваша точность",
    "Opponent accuracy": "Точность соперника",
    "Opp accuracy": "Точность соперника",
    "Opp CPL": "Средний CPL соперника",
    "Move quality counts": "Количество ходов по качеству",
    "Brilliants": "Бриллианты",
    "Great moves": "Отличные ходы",
    "Best moves": "Лучшие ходы",
    "Excellent moves": "Превосходные ходы",
    "Good moves": "Хорошие ходы",
    "Book moves": "Книжные ходы",
    "Inaccuracies": "Неточности",
    "Checkmates": "Маты",
    "Brilliant move": "Бриллиантовый ход",
    "Great move": "Отличный ход",
    "Best move": "Лучший ход",
    "Excellent move": "Превосходный ход",
    "Good move": "Хороший ход",
    "Book move": "Книжный ход",
    "Inaccuracy": "Неточность",
    "Mistake": "Ошибка",
    "Blunder": "Зевок",
    "Review progress": "Прогресс разбора",
    "Reviewing moves…": "Разбираем ходы…",
    "Deep review in progress": "Идёт глубокий разбор",
    "Deep review complete": "Глубокий разбор завершён",
    "Deep review incomplete": "Разбор выполнен не полностью",
    "Re-analyze game": "Разобрать заново",
    "Re-analyze game with the engine": "Запустить глубокий разбор партии движком",
    "Engine did not answer every position. You can retry.": "Движок ответил не на все позиции. Можно повторить.",
    "Could not replay the move list.": "Не удалось воспроизвести список ходов.",
    "Some positions could not be analyzed.": "Часть позиций не удалось разобрать.",
    // Settings, labels and accessibility
    "Profile": "Профиль", "Profile name": "Название профиля", "Save": "Сохранить",
    "Settings profile": "Профиль настроек", "Delete selected profile": "Удалить выбранный профиль",
    "Save current settings as a profile": "Сохранить текущие настройки как профиль",
    "Playing mode": "Режим игры", "Study focus": "Фокус обучения", "Search depth": "Глубина поиска",
    "Preferred opening": "Предпочитаемый дебют", "White openings": "Дебюты белых", "Black openings": "Дебюты чёрных",
    "Collapse / expand White openings": "Свернуть / развернуть дебюты белых",
    "Collapse / expand Black openings": "Свернуть / развернуть дебюты чёрных",
    "Number of arrows": "Количество стрелок", "Panel sections": "Разделы панели",
    "Mistake rate for selected mode": "Процент ошибок для выбранного режима",
    "Custom accent color": "Свой акцентный цвет", "Use theme accent": "Использовать акцент темы",
    "Show up to two alternative engine moves as extra arrows": "Показывать до двух альтернативных ходов движка дополнительными стрелками",
    "Maximum number of arrows: main move plus alternatives": "Максимум стрелок: основной ход плюс альтернативы",
    "Auto picks drag speed from the time control and speeds up under time pressure": "Авто выбирает скорость перетаскивания по контролю времени и ускоряет при нехватке времени",
    "Drag speed mode": "Режим скорости перетаскивания", "Manual drag speed": "Ручная скорость перетаскивания",
    "Automatically collapse the column for the colour you are not playing": "Автоматически сворачивать колонку цвета, за который вы не играете",
    "Invalid FEN or impossible check state.": "Неверный FEN или невозможная позиция шаха.",
    "FEN pieces do not match the visible board.": "Фигуры FEN не совпадают с видимой доской.",
    // Mode cards, opening pickers, profile placeholders and stream statuses
    "Auto · suggested for mode": "Авто · рекомендуется для режима",
    "Auto · White": "Авто · белые", "Auto · Black": "Авто · чёрные",
    "White gambits": "Гамбиты белых", "Black countergambits": "Контргамбиты чёрных",
    "White defences": "Защиты белых", "Black defences": "Защиты чёрных",
    "Recommended player rating range": "Рекомендуемый диапазон рейтинга",
    "Stream Safe off": "Безопасный стрим выключен",
    "Stream Safe off · waiting for position": "Безопасный стрим выключен · ожидание позиции",
    "Collapse panel": "Свернуть панель",
    "Drag to move. Double-click to reset position.": "Перетащите, чтобы переместить. Двойной клик — сбросить позицию.",
    "Engine idle": "Движок простаивает",
    "Hide panel (Stream Safe)": "Скрыть панель (Безопасный стрим)",
    "Stream Safe (Shift+S)": "Безопасный стрим (Shift+S)",
    "playing as": "вы играете за",
    "0 kN/s": "0 тыс. узл./с",
    "seldepth": "сельдепт",
    // Opening names
    "Italian Game": "Итальянская партия",
    "Ruy Lopez": "Испанская партия",
    "Scotch Game": "Шотландская партия",
    "Vienna Game": "Венская партия",
    "King's Gambit": "Королевский гамбит",
    "London System": "Лондонская система",
    "Queen's Gambit": "Ферзевый гамбит",
    "Catalan Opening": "Каталонское начало",
    "English Opening": "Английское начало",
    "Reti Opening": "Дебют Рети",
    "Sicilian Defence": "Сицилианская защита",
    "French Defence": "Французская защита",
    "Caro-Kann Defence": "Защита Каро — Канн",
    "Scandinavian Defence": "Скандинавская защита",
    "Petrov Defence": "Защита Петрова",
    "Philidor Defence": "Защита Филидора",
    "Pirc Defence": "Защита Пирца",
    "Modern Defence": "Современная защита",
    "Alekhine Defence": "Защита Алехина",
    "King's Indian Defence": "Староиндийская защита",
    "Nimzo-Indian Defence": "Защита Нимцовича",
    "Slav Defence": "Славянская защита",
    "Bird Opening": "Дебют Берда",
    "Trompowsky Attack": "Атака Тромповского",
    "Alien Gambit (👽)": "Гамбит пришельца (👽)",
    "Evans Gambit": "Гамбит Эванса",
    "Falkbeer Countergambit": "Контргамбит Фалькбеера",
    "Muzio Gambit": "Гамбит Муцио",
    "Bishop's Gambit": "Гамбит слона",
    "Vienna Gambit": "Венский гамбит",
    "Smith-Morra Gambit": "Гамбит Смита — Морры",
    "Albin Countergambit": "Контргамбит Альбина",
    "Budapest Gambit": "Будапештский гамбит",
    "Blackmar-Diemer Gambit": "Гамбит Блэкмара — Димера",
    "Stafford Gambit": "Гамбит Стаффорда",
    "Halloween Gambit": "Хэллоуинский гамбит",
    "From's Gambit": "Гамбит Фрома",
    "Englund Gambit": "Гамбит Энглунда",
    "Latvian Gambit": "Латвийский гамбит",
    "Benko (Volga) Gambit": "Гамбит Бенко (Волжский)",
    "Schliemann Defense": "Защита Шлимана",
    "Grünfeld Defence": "Защита Грюнфельда",
    "Benoni Defence": "Защита Бенони",
    "Dutch Defence": "Голландская защита",
    "Queen's Indian Defence": "Новоиндийская защита",
    "Bogo-Indian Defence": "Защита Боголюбова",
    "King's Indian Attack": "Староиндийская атака",
    "Four Knights Game": "Дебют четырёх коней",
    "Jobava London System": "Лондонская система Джобавы",
    "Colle System": "Система Колле",
    "Torre Attack": "Атака Торре",
    "Panov-Botvinnik Attack": "Атака Панова — Ботвинника",
    "Sicilian Najdorf": "Сицилианская защита, вариант Найдорфа",
    "Sicilian Dragon": "Сицилианская защита, вариант Дракона",
    "Sicilian Sveshnikov": "Сицилианская защита, вариант Свешникова",
    "Sicilian Rossolimo": "Сицилианская защита, вариант Россолимо",
    "French Winawer": "Французская защита, вариант Винавера",
    // Opening descriptions
    "Classical development with Bc4 and quick castling.": "Классическое развитие с Bc4 и быстрой рокировкой.",
    "Pressure on the knight c6 with Bb5 and a strong centre.": "Давление на коня c6 с помощью Bb5 и сильный центр.",
    "Open the centre at once with d4 and active piece play.": "Сразу вскрывайте центр ходом d4 и ведите активную игру фигурами.",
    "Flexible 2.Nc3 aiming for f4 and a kingside attack.": "Гибкое 2.Nc3 с целью f4 и атаки на королевском фланге.",
    "Romantic gambit: offer the f-pawn for rapid development.": "Романтический гамбит: жертвуйте пешку f ради быстрого развития.",
    "Solid setup with Bf4, e3 and a smooth kingside plan.": "Надёжная расстановка с Bf4, e3 и плавным планом на королевском фланге.",
    "Challenge d5 with c4 and fight for the centre.": "Бросайте вызов d5 ходом c4 и боритесь за центр.",
    "Queen's Gambit with a kingside fianchetto and long bishop.": "Ферзевый гамбит с фианкетто на королевском фланге и длинным слоном.",
    "Flank opening with c4 and a flexible kingside fianchetto.": "Фланговое начало с c4 и гибким фианкетто на королевском фланге.",
    "Hypermodern Nf3 and c4, striking from the wings.": "Гипермодернные Nf3 и c4 с ударом с флангов.",
    "Asymmetrical reply to 1.e4 - counterattack on the queenside.": "Асимметричный ответ на 1.e4 — контригра на ферзевом фланге.",
    "Solid e6/d5 chain and counterplay against e4.": "Надёжная цепь e6/d5 и контригра против e4.",
    "Sturdy c6/d5 structure with a healthy light-squared bishop.": "Крепкая структура c6/d5 и активный белопольный слон.",
    "Immediate 1...d5 - simple development and an active queen.": "Немедленное 1...d5 — простое развитие и активный ферзь.",
    "Symmetrical 1...e5 2...Nf6 - solid and drawish.": "Симметричное 1...e5 2...Nf6 — надёжно и с ничейным уклоном.",
    "Compact 1...e5 2...d6 setup with a solid centre.": "Компактная расстановка 1...e5 2...d6 с надёжным центром.",
    "Hypermodern 1...d6/2...Nf6/3...g6, let White overextend.": "Гипермодернное 1...d6/2...Nf6/3...g6: дайте белым растянуть позицию.",
    "Immediate 1...g6 fianchetto with a flexible piece setup.": "Немедленное фианкетто 1...g6 и гибкая расстановка фигур.",
    "Provoke White's pawns with 1...Nf6 and attack from afar.": "Провоцируйте пешки белых ходом 1...Nf6 и атакуйте издалека.",
    "Fianchetto, ...d6 and a fierce kingside counterattack.": "Фианкетто, ...d6 и яростная контратака на королевском фланге.",
    "Pin the knight with ...Bb4 and fight for e4.": "Связывайте коня ходом ...Bb4 и боритесь за e4.",
    "Solid ...d5/...c6 with the light-squared bishop outside the chain.": "Надёжное ...d5/...c6 с белопольным слоном вне пешечной цепи.",
    "Offbeat 1.f4 with a kingside bind and attacking chances.": "Нестандартное 1.f4 с давлением на королевском фланге и шансами на атаку.",
    "2.Bg5 - an early bishop sortie against 1...Nf6.": "2.Bg5 — ранний выпад слона против 1...Nf6.",
    "The signature 1.e4 c6 2.d4 d5 3.Nc3 dxe4 4.Nxe4 Nf6 5.Ng5! and 6.Nxf7!! sac on f7 - also works vs the French (Bonjour variation).": "Фирменное 1.e4 c6 2.d4 d5 3.Nc3 dxe4 4.Nxe4 Nf6 5.Ng5! и 6.Nxf7!! — жертва на f7; работает и против французской защиты (вариант Bonjour).",
    "Sacrifice a b-pawn with 4.b4 to build a huge centre and rapid development.": "Жертвуйте пешку b ходом 4.b4 ради мощного центра и быстрого развития.",
    "Black answers the King's Gambit with 2...d5, striking back in the centre.": "Чёрные отвечают на королевский гамбит ходом 2...d5, контратакуя в центре.",
    "All-out King's Gambit attack: throw the knight away with 6.O-O and hunt the king.": "Бескомпромиссная атака в королевском гамбите: отдайте коня ходом 6.O-O и охотьтесь за королём.",
    "King's Gambit with 4.Bc4 and the sharp 4...Qh4+ 5.Kf1.": "Королевский гамбит с 4.Bc4 и острым 4...Qh4+ 5.Kf1.",
    "2.Nc3 followed by 3.f4 - a safe cousin of the King's Gambit.": "2.Nc3 с последующим 3.f4 — безопасный родственник королевского гамбита.",
    "Against the Sicilian: 2.d4 cxd4 3.c3, opening lines for rapid development.": "Против сицилианской защиты: 2.d4 cxd4 3.c3 — вскрываем линии для быстрого развития.",
    "Black meets the Queen's Gambit with 2...e5! and a d4 wedge.": "Чёрные встречают ферзевый гамбит ходом 2...e5! и клином на d4.",
    "1.d4 Nf6 2.c4 e5! - offer a pawn to drag the queen's pawn away.": "1.d4 Nf6 2.c4 e5! — жертвуйте пешку, чтобы отвлечь ферзевую пешку.",
    "1.d4 d5 2.e4! dxe4 3.Nc3 Nf6 4.f3 - true gambit for an open attack.": "1.d4 d5 2.e4! dxe4 3.Nc3 Nf6 4.f3 — настоящий гамбит ради открытой атаки.",
    "1.e4 e5 2.Nf3 Nc6 3.Bc4 Nf6 4.Ng5 d5! - a sharp club-level trap weapon.": "1.e4 e5 2.Nf3 Nc6 3.Bc4 Nf6 4.Ng5 d5! — острое клубное ловушечное оружие.",
    "1.e4 e5 2.Nf3 Nc6 3.Nc3 Nf6 4.Nxe5?! - a wild piece sacrifice for the initiative.": "1.e4 e5 2.Nf3 Nc6 3.Nc3 Nf6 4.Nxe5?! — безумная жертва фигуры ради инициативы.",
    "Against 1.f4 Black answers 1...e5! offering a pawn for rapid development.": "На 1.f4 чёрные отвечают 1...e5!, предлагая пешку ради быстрого развития.",
    "1.d4 e5!? - an ambitious pawn sac against the Queen's Pawn Game.": "1.d4 e5!? — амбициозная жертва пешки против ферзевой пешки.",
    "1.e4 e5 2.Nf3 f5!? - a sharp, risky counterattack against the king.": "1.e4 e5 2.Nf3 f5!? — острая и рискованная контратака против короля.",
    "1.d4 Nf6 2.c4 c5 3.d5 b5! - trade a wing pawn for queenside counterplay.": "1.d4 Nf6 2.c4 c5 3.d5 b5! — отдайте фланговую пешку ради контригры на ферзевом фланге.",
    "Ruy Lopez with 3...f5! - the sharpest way to meet the Spanish.": "Испанская партия с 3...f5! — самый острый способ встретить испанку.",
    "Let White build a centre with 2...g6 3...d5, then undermine it with ...Nxd5 and ...c5.": "Позвольте белым построить центр ходами 2...g6 3...d5, а затем подорвите его ...Nxd5 и ...c5.",
    "Asymmetrical ...c5 against 1.d4, accepting space for active counterplay.": "Асимметричное ...c5 против 1.d4: уступаем пространство ради активной контригры.",
    "1...f5 - fight for e4 and launch a kingside attack.": "1...f5 — боритесь за e4 и начинайте атаку на королевском фланге.",
    "Solid ...b6 and ...Bb7, pressuring e4 from the flank.": "Надёжные ...b6 и ...Bb7 с давлением на e4 с фланга.",
    "1.d4 Nf6 2.c4 e6 3.Nf3 Bb4+ - check before committing the bishop.": "1.d4 Nf6 2.c4 e6 3.Nf3 Bb4+ — шах до определения слона.",
    "1.g3/Nf3/Bg2 with e4 and Nf3 - a universal kingside setup for White.": "1.g3/Nf3/Bg2 с e4 и Nf3 — универсальная расстановка белых на королевском фланге.",
    "Symmetrical 1.e4 e5 2.Nf3 Nc6 3.Nc3 Nf6 - classical, solid development.": "Симметричное 1.e4 e5 2.Nf3 Nc6 3.Nc3 Nf6 — классическое надёжное развитие.",
    "1.d4 d5 2.Nc3 Nf6 3.Bf4 - aggressive London with the knight developed first.": "1.d4 d5 2.Nc3 Nf6 3.Bf4 — агрессивная лондонская система с ранним развитием коня.",
    "Solid d4/e3/Bd3 pyramid with a planned e4 break.": "Надёжная пирамида d4/e3/Bd3 с запланированным прорывом e4.",
    "1.d4 Nf6 2.Nf3 e6 3.Bg5 - pin the knight and build around d4.": "1.d4 Nf6 2.Nf3 e6 3.Bg5 — связывайте коня и стройте игру вокруг d4.",
    "Meet the Caro-Kann with an early c4 and an isolated queen's pawn.": "Встречайте защиту Каро — Канн ранним c4 и изолированной ферзевой пешкой.",
    "5...a6 - the most popular Sicilian, reserving ...b5 and ...e5.": "5...a6 — самая популярная сицилианка, оставляющая ...b5 и ...e5.",
    "Fianchetto the dark bishop on g7 and counterattack on the queenside.": "Фианкеттируйте тёмного слона на g7 и контратакуйте на ферзевом фланге.",
    "4...Nc6 5...e5 - a sharp, modern fight over the d5 square.": "4...Nc6 5...e5 — острая современная борьба за поле d5.",
    "3.Bb5 - early pressure on c6 without d4.": "3.Bb5 — раннее давление на c6 без d4.",
    "3...Bb4! - pin the knight and fight for e4 with ...c5 and ...Ne7.": "3...Bb4! — связывайте коня и боритесь за e4 ходами ...c5 и ...Ne7."
  });
  var RU_PIECES = { pawn: "пешка", knight: "конь", bishop: "слон", rook: "ладья", queen: "ферзь", king: "король" };
  var RU_PIECE_INSTR = { pawn: "пешкой", knight: "конём", bishop: "слоном", rook: "ладьёй", queen: "ферзём", king: "королём" };
  var RU_PIECE_ACC = { pawn: "пешку", knight: "коня", bishop: "слона", rook: "ладью", queen: "ферзя", king: "короля" };
  I18N_RU_SUBS.push(
    // Coach actions: move, castle, promotion, en passant, material, sacrifice note
    [/^Move the (pawn|knight|bishop|rook|queen|king) from ([a-h][1-8]) to ([a-h][1-8])(?:, capturing the (pawn|knight|bishop|rook|queen|king))?\.$/, function (m, piece, from, to, cap) {
      return "Сходите " + RU_PIECE_INSTR[piece] + " с " + from + " на " + to + (cap ? ", взяв " + RU_PIECE_ACC[cap] : "") + ".";
    }],
    [/^Castle (queenside|kingside): king ([a-h][1-8]) → ([a-h][1-8]); rook ([a-h][1-8]) → ([a-h][1-8])\.$/, function (m, side, kf, kt, rf, rt) {
      return "Рокировка " + (side === "queenside" ? "в длинную сторону" : "в короткую сторону") + ": король " + kf + " → " + kt + "; ладья " + rf + " → " + rt + ".";
    }],
    [/^Promote to (pawn|knight|bishop|rook|queen)\. After ([a-h][1-8]) → ([a-h][1-8]), choose (pawn|knight|bishop|rook|queen) in the promotion picker\.$/, function (m, p1, from, to, p2) {
      return "Превращение: " + RU_PIECE_ACC[p1] + ". После " + from + " → " + to + " выберите " + RU_PIECE_ACC[p2] + " в меню превращения.";
    }],
    [/^En passant: move the pawn ([a-h][1-8]) → ([a-h][1-8]); the pawn on ([a-h][1-8]) is captured\.$/, "Взятие на проходе: пешка $1 → $2; пешка на $3 взята."],
    [/^Material balance for (White|Black): ([+-]?\d+(?:\.\d+)?) pawns$/, function (m, side, val) { return "Материал за " + (side === "White" ? "белых" : "чёрных") + ": " + val; }],
    [/^!! Sound sacrifice candidate: (\S+) invests a ([a-z]+)\. Near-best at depth (\d+)\.$/, function (m, san, piece, depth) {
      return "!! Кандидат на жертву: " + san + " отдаёт фигуру (" + (RU_PIECES[piece] || piece) + "). Почти лучший ход на глубине " + depth + ".";
    }],
    // Recommendation style notes
    [/^Opening preference: Auto$/, "Предпочтительный дебют: Авто"],
    [/^Opening preference: (.+)$/, function (m, name) { return "Предпочтительный дебют: " + (I18N_RU[name] || name); }],
    [/^Opening book · (.+?) \(([A-E]\d{2})\) · (.+)$/, function (m, name, eco, san) { return "Дебютная книга · " + (I18N_RU[name] || name) + " (" + eco + ") · " + san; }],
    [/^Opening book · /, "Дебютная книга · "],
    [/^\uD83D\uDC7D Alien Gambit · /, "\uD83D\uDC7D Гамбит пришельца · "],
    [/^Human-like choice · depth (\d+)/, "Человечный выбор · глубина $1"],
    [/^Sound sacrifice · /, "Корректная жертва · "],
    [/^Learned gambit preferences · position not in the recorded repertoire$/, "Изученные гамбитные предпочтения · позиция вне записанного репертуара"],
    [/^Practical play · forcing and active · /, "Практичная игра · форсированно и активно · "],
    [/^Focus · (Balanced|Tactics|Calculation|King Safety|Initiative|Endgame|Openings) · /, function (m, label) { return "Фокус · " + (I18N_RU[label] || label) + " · "; }],
    [/^Mode mistake · (\d+)% error rate · line (\d+)$/, "Ошибка режима · $1% ошибок · линия $2"],
    [/^Mode mistake · (\d+)% error rate$/, "Ошибка режима · $1% ошибок"],
    // Coaching plans (dynamic sentences with SAN / squares)
    [/^Your king is in check: address the check before pursuing another plan\.$/, "Ваш король под шахом: сначала отразите шах, потом стройте другой план."],
    [/^Calculate threats to the (.+); these pieces are attacked and not directly defended\.$/, "Посчитайте угрозы для: $1; эти фигуры атакованы и не защищены напрямую."],
    [/^Tactics: start with forcing checks such as (.+)\.$/, "Тактика: начните с форсирующих шахов, например $1."],
    [/^Tactics: compare captures such as (.+)\.$/, "Тактика: сравните взятия, например $1."],
    [/^Tactics: no immediate checks or captures are available, so improve the worst-placed piece while watching for tactics\.$/, "Тактика: немедленных шахов и взятий нет, поэтому улучшите худшую фигуру, следя за тактикой."],
    [/^The recommended (\S+) is a forcing move: calculate the opponent's best reply before playing it\.$/, "Рекомендованный $1 — форсирующий ход: посчитайте лучший ответ соперника до игры."],
    [/^Calculation: after (\S+), the engine expects (\S+); check the opponent's forcing replies before committing\.$/, "Расчёт: после $1 движок ожидает $2; проверьте форсированные ответы соперника до решения."],
    [/^Calculation: list the opponent's checks, captures and threats before committing to a plan\.$/, "Расчёт: перечислите шахи, взятия и угрозы соперника перед выбором плана."],
    [/^Continuation to verify: (.+)\.$/, "Продолжение для проверки: $1."],
    [/^Forcing candidates to calculate first: (.+)\.$/, "Форсирующие кандидаты для расчёта: $1."],
    [/^King safety: castle kingside soon; it tucks the king away and connects the rooks\.$/, "Безопасность короля: скорее рокируйтесь в короткую сторону — король спрячется, а ладьи соединятся."],
    [/^King safety: queenside castling is legal; compare its safety with the current engine line\.$/, "Безопасность короля: рокировка в длинную сторону легальна; сравните её надёжность с текущей линией движка."],
    [/^King safety: clear the pieces between the king and rook so you can castle\.$/, "Безопасность короля: освободите путь между королём и ладьёй для рокировки."],
    [/^King safety: defend the loose (.+) before opening lines near your king\.$/, "Безопасность короля: защитите незащищённые фигуры ($1), прежде чем открывать линии у короля."],
    [/^King safety: avoid unnecessary pawn moves in front of your king and keep an escape square\.$/, "Безопасность короля: избегайте лишних ходов пешками перед королём и сохраняйте клетку для отхода."],
    [/^Initiative: gain tempo with a check such as (\S+)\.$/, "Инициатива: выиграйте темп шахом, например $1."],
    [/^Initiative: develop with tempo: (.+)\.$/, "Инициатива: развивайтесь с темпом: $1."],
    [/^Initiative: fight for d4, e4, d5 and e5 to give your pieces active squares\.$/, "Инициатива: боритесь за d4, e4, d5 и e5, чтобы дать фигурам активные поля."],
    [/^Initiative: coordinate active pieces against the enemy king and look for threats that force a reply\.$/, "Инициатива: согласуйте активные фигуры против короля соперника и ищите угрозы, требующие ответа."],
    [/^Endgame: activate your king toward the centre and push passed pawns\.$/, "Эндшпиль: активизируйте короля к центру и двигайте проходные пешки."],
    [/^You have extra material: simplify into a winning endgame after checking tactics\.$/, "У вас лишний материал: после проверки тактики упрощайте в выигранный эндшпиль."],
    [/^Endgame: passed (?:pawn|pawns) on (.+): support the advance\.$/, "Эндшпиль: проходные пешки на $1: поддерживайте продвижение."],
    [/^Endgame: improve piece activity and create a passed pawn before trading\.$/, "Эндшпиль: повышайте активность фигур и создайте проходную пешку до разменов."],
    [/^Openings: develop the remaining home-square pieces: (.+)\.$/, "Дебюты: развивайте оставшиеся фигуры на своих полях: $1."],
    [/^Openings: castle early to safeguard the king and connect the rooks\.$/, "Дебюты: рокируйтесь пораньше, чтобы защитить короля и соединить ладьи."],
    [/^Openings: claim the centre with pawns and pieces on d4, e4, d5 and e5\.$/, "Дебюты: занимайте центр пешками и фигурами на d4, e4, d5 и e5."],
    [/^Openings: finish development before starting an attack, and avoid moving the same piece twice\.$/, "Дебюты: завершите развитие до атаки и не ходите одной фигурой дважды."],
    [/^Develop the remaining home-square pieces: (.+)\.$/, "Развивайте оставшиеся фигуры на своих полях: $1."],
    [/^Queenside castling is legal in this position; compare its king safety with the current engine line\.$/, "Рокировка в длинную сторону легальна; сравните её безопасность короля с текущей линией движка."],
    [/^Kingside castling is legal in this position; consider completing king safety\.$/, "Рокировка в короткую сторону легальна; подумайте о завершении безопасности короля."],
    [/^Increase piece and pawn influence over d4, e4, d5 and e5\.$/, "Усильте влияние фигур и пешек на d4, e4, d5 и e5."],
    [/^You have extra material: look for safe simplifications after checking tactics\.$/, "У вас лишний материал: после проверки тактики ищите безопасные упрощения."],
    [/^Look for king activity and passed-pawn plans, while respecting checks and pawn promotion races\.$/, "Ищите активность короля и игру с проходными пешками, учитывая шахи и гонку превращений."],
    [/^Improve your least active piece and check the opponent’s forcing replies\.$/, "Улучшите самую пассивную фигуру и проверьте форсированные ответы соперника."],
    // Piece names in square lists ("knight on f3 and bishop on c4")
    [/\b(pawn|knight|bishop|rook|queen|king)(?= on [a-h][1-8])/g, function (m, piece) { return RU_PIECES[piece] || piece; }],
    // Board status composites
    [/^Unsupported Lichess variant(?:: (.+))? · engine disabled$/, function (m, variant) { return "Неподдерживаемый вариант Lichess" + (variant ? ": " + variant : "") + " · движок отключён"; }],
    [/^Board detected · (White|Black) at bottom · (game data|legal DOM tracking)$/, function (m, side, source) { return "Доска найдена · " + (side === "White" ? "белые" : "чёрные") + " снизу · " + (source === "game data" ? "данные партии" : "отслеживание DOM"); }],
    [/^Unreadable or moving pieces · (\d+) parsed$/, "Нечитаемая доска или движутся фигуры · распознано $1"],
    [/^Mate ([+-]?\d+)$/, "Мат $1"],
    [/^Auto · L(\d+)$/, "Авто · ур. $1"],
    // Profile hint sentences
    [/^Active profile: (.+)\. Change settings as you like, then press Save to update it\.$/, "Активный профиль: $1. Меняйте настройки и нажимайте «Сохранить», чтобы обновить его."],
    [/^Pick a profile to apply it, or save the current settings as a new one\.$/, "Выберите профиль, чтобы применить его, или сохраните текущие настройки как новый."],
    [/^Save theme, accent, mode, focus, depth, opening and sound as a reusable profile\.$/, "Сохраните тему, акцент, режим, фокус, глубину, дебют и звук как переиспользуемый профиль."]
  );
  function tr(input) {
    return lang === "ru" ? ruTranslate(input) : String(input == null ? "" : input);
  }
  function ruTranslate(input) {
    var s = String(input == null ? "" : input);
    var key = s.replace(/\s+/g, " ").trim();
    if (!key) return s;
    if (Object.prototype.hasOwnProperty.call(I18N_RU, key)) return I18N_RU[key];
    var out = s;
    for (var i = 0; i < I18N_RU_SUBS.length; i++) {
      var re = I18N_RU_SUBS[i][0], rep = I18N_RU_SUBS[i][1];
      out = out.replace(re, rep);
    }
    return out;
  }
  // Translate a text node in place. _ruSrcFull = last full English source seen on this node,
  // _ruOut = last value produced by us (ignores self-mutations and restores English cleanly).
  // No "already translated" poisoning: later EN -> RU switches always re-translate.
  function i18nTranslateTextNode(n) {
    var raw = n.nodeValue;
    if (!raw || !raw.trim()) return;
    if (n._ruOut != null && n._ruOut === raw) return;
    var lead = (raw.match(/^\s*/) || [""])[0];
    var trail = (raw.match(/\s*$/) || [""])[0];
    var core = raw.trim();
    var nv = ruTranslate(core);
    if (nv !== core) {
      var out = lead + nv + trail;
      n._ruSrcFull = raw;
      n._ruOut = out;
      if (n.nodeValue !== out) n.nodeValue = out;
    } else {
      n._ruSrcFull = raw;
      n._ruOut = null;
    }
  }
  function i18nTranslateAttrs(el) {
    if (!el || el.nodeType !== 1 || !el.getAttribute) return;
    ["title", "placeholder", "aria-label", "label"].forEach((a) => {
      var val = el.getAttribute(a);
      if (val == null || val === "") return;
      if (!el._ruOrig) el._ruOrig = {};
      if (!el._ruTrans) el._ruTrans = {};
      if (el._ruTrans[a] != null && el._ruTrans[a] === val) return;
      var nv = ruTranslate(val);
      if (nv !== val) {
        el._ruOrig[a] = val;
        el._ruTrans[a] = nv;
        if (el.getAttribute(a) !== nv) el.setAttribute(a, nv);
      } else {
        el._ruTrans[a] = null;
      }
    });
  }
  function i18nWalk(root, fn) {
    if (!root) return;
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var nodes = []; var n;
    while ((n = w.nextNode())) nodes.push(n);
    nodes.forEach(fn);
  }
  function applyLanguageRu(root) {
    root = root || shadow;
    if (!root) return;
    i18nWalk(root, i18nTranslateTextNode);
    if (root.querySelectorAll) root.querySelectorAll("*").forEach(i18nTranslateAttrs);
  }
  function restoreLanguageEn(root) {
    root = root || shadow;
    if (!root) return;
    i18nWalk(root, (tn) => {
      if (tn._ruOut != null && tn.nodeValue === tn._ruOut && tn._ruSrcFull != null) tn.nodeValue = tn._ruSrcFull;
      tn._ruOut = null;
    });
    if (root.querySelectorAll) root.querySelectorAll("*").forEach((el) => {
      if (el._ruOrig && el._ruTrans) {
        Object.keys(el._ruTrans).forEach((a) => {
          if (el._ruTrans[a] != null && el.getAttribute(a) === el._ruTrans[a]) el.setAttribute(a, el._ruOrig[a]);
          el._ruTrans[a] = null;
        });
      }
    });
  }
  function syncLangSeg() {
    shadow.querySelectorAll("[data-lang]").forEach((b) => {
      const on = b.dataset.lang === lang;
      b.classList.toggle("active", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }
  function setLang(next, persist) {
    lang = next === "ru" ? "ru" : "en";
    syncLangSeg();
    if (lang === "ru") applyLanguageRu(shadow);
    else restoreLanguageEn(shadow);
    // Re-render every dynamic region synchronously in the new language so nothing waits
    // for the debounced observer and the panel never flashes English/Russian.
    try { renderEngineStatus(); } catch (e) {}
    try { renderSession(); } catch (e) {}
    try { render(); } catch (e) {}
    try { renderProfiles(); } catch (e) {}
    try { renderOpeningHint(); } catch (e) {}
    try { renderHistory(); } catch (e) {}
    if (persist !== false) { try { chrome.storage.local.set({ lang }); } catch (e) {} }
  }
  var i18nTimer = null;
  try {
    new MutationObserver((muts) => {
      if (lang !== "ru") return;
      if (i18nTimer) clearTimeout(i18nTimer);
      i18nTimer = setTimeout(() => {
        muts.forEach((m) => {
          if (m.type === "characterData" && m.target) i18nTranslateTextNode(m.target);
          else if (m.type === "childList") m.addedNodes.forEach((nd) => {
            if (nd.nodeType === 3) i18nTranslateTextNode(nd);
            else if (nd.nodeType === 1) { i18nTranslateAttrs(nd); applyLanguageRu(nd); }
          });
        });
      }, 50);
    }).observe(shadow, { childList: true, subtree: true, characterData: true });
  } catch (e) {}
  try {
    chrome.storage.local.get(["lang"]).then((s) => { if (s && (s.lang === "ru" || s.lang === "en")) setLang(s.lang, false); }).catch(() => {});
  } catch (e) {}

  tick();
})();
/*! Bundled license information:

chess.js/dist/esm/chess.js:
  (**
   * @license
   * Copyright (c) 2025, Jeff Hlywa (jhlywa@gmail.com)
   * All rights reserved.
   *
   * Redistribution and use in source and binary forms, with or without
   * modification, are permitted provided that the following conditions are met:
   *
   * 1. Redistributions of source code must retain the above copyright notice,
   *    this list of conditions and the following disclaimer.
   * 2. Redistributions in binary form must reproduce the above copyright notice,
   *    this list of conditions and the following disclaimer in the documentation
   *    and/or other materials provided with the distribution.
   *
   * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
   * AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
   * IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
   * ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT OWNER OR CONTRIBUTORS BE
   * LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR
   * CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF
   * SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS
   * INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN
   * CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE)
   * ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE
   * POSSIBILITY OF SUCH DAMAGE.
   *)
*/
//# sourceMappingURL=content.js.map
