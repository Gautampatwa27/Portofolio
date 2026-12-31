(async () => {
var __getOwnPropNames = Object.getOwnPropertyNames;
var __esm = (fn, res, err) => function __init() {
  if (err) throw err[0];
  try {
    return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
  } catch (e) {
    throw err = [e], e;
  }
};

// public/calc.js
function priceItem(item2, rate) {
  const net = item2.gross_mg - item2.stone_mg;
  const charged = net + pct(net, item2.wastage_bp);
  const metal = metalValue(charged, rate);
  let making2 = item2.making_value;
  if (item2.making_type === "per_gram") making2 = metalValue(net, item2.making_value);
  if (item2.making_type === "percent") making2 = pct(metal, item2.making_value);
  return {
    net_mg: net,
    charged_mg: charged,
    rate,
    metal,
    making: making2,
    stone: item2.stone_value,
    amount: metal + making2 + item2.stone_value
  };
}
function billTotals({ lines, discount = 0, oldGold = 0, advance = 0, gstBp, makingGstBp, interstate }) {
  const sum = (k) => lines.reduce((t, l) => t + l[k], 0);
  const making2 = sum("making");
  const goods = sum("metal") + sum("stone");
  const offMaking = Math.min(discount, making2);
  const taxGoods = goods - (discount - offMaking);
  const taxMaking = making2 - offMaking;
  const groups = gstBp === makingGstBp ? [{ bp: gstBp, taxable: taxGoods + taxMaking }] : [{ bp: gstBp, taxable: taxGoods }, { bp: makingGstBp, taxable: taxMaking }];
  let cgst = 0, sgst = 0, igst = 0;
  for (const g of groups) {
    if (interstate) igst += pct(g.taxable, g.bp);
    else {
      const half = Math.round(g.taxable * g.bp / 2e4);
      cgst += half;
      sgst += half;
    }
  }
  const taxable = taxGoods + taxMaking;
  const exact = taxable + cgst + sgst + igst;
  const total = Math.round(exact / 100) * 100;
  return {
    subtotal: goods + making2,
    discount,
    taxable,
    taxGoods,
    taxMaking,
    cgst,
    sgst,
    igst,
    roundOff: total - exact,
    total,
    oldGold,
    advance,
    payable: total - oldGold - advance
  };
}
function parseDecimal(value, places) {
  const s = String(value ?? "").replace(/,/g, "").trim();
  if (s === "") return 0;
  const m = /^(\d{1,10})(?:\.(\d*))?$|^\.(\d+)$/.exec(s);
  if (!m) return NaN;
  const frac = m[2] ?? m[3] ?? "";
  if (frac.length > places) return NaN;
  return Number(m[1] ?? 0) * 10 ** places + Number(frac.padEnd(places, "0") || 0);
}
function words(n) {
  if (n < 20) return ONES[n];
  if (n < 100) return `${TENS[Math.floor(n / 10)]} ${ONES[n % 10]}`.trim();
  for (const [size, name] of [[1e7, "Crore"], [1e5, "Lakh"], [1e3, "Thousand"], [100, "Hundred"]])
    if (n >= size) return `${words(Math.floor(n / size))} ${name} ${words(n % size)}`.trim();
}
var PURITIES, purity, pct, metalValue, oldGoldValue, ONES, TENS, rupeesInWords;
var init_calc = __esm({
  "public/calc.js"() {
    PURITIES = [
      { code: "24K", metal: "Gold", fineness: 995 },
      { code: "22K", metal: "Gold", fineness: 916 },
      { code: "20K", metal: "Gold", fineness: 833 },
      { code: "18K", metal: "Gold", fineness: 750 },
      { code: "14K", metal: "Gold", fineness: 585 },
      { code: "9K", metal: "Gold", fineness: 375 },
      { code: "S925", metal: "Silver", fineness: 925 }
    ];
    purity = (code) => PURITIES.find((p) => p.code === code);
    pct = (amount, bp) => Math.round(amount * bp / 1e4);
    metalValue = (mg, rate) => Math.round(mg * rate / 1e3);
    oldGoldValue = (g) => Math.round(metalValue(g.weight_mg - pct(g.weight_mg, g.deduction_bp), g.rate) / 100) * 100;
    ONES = [
      "",
      "One",
      "Two",
      "Three",
      "Four",
      "Five",
      "Six",
      "Seven",
      "Eight",
      "Nine",
      "Ten",
      "Eleven",
      "Twelve",
      "Thirteen",
      "Fourteen",
      "Fifteen",
      "Sixteen",
      "Seventeen",
      "Eighteen",
      "Nineteen"
    ];
    TENS = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];
    rupeesInWords = (paise) => `Rupees ${words(Math.round(paise / 100)) || "Zero"} Only`;
  }
});

// public/states.js
var STATES;
var init_states = __esm({
  "public/states.js"() {
    STATES = {
      "01": "Jammu and Kashmir",
      "02": "Himachal Pradesh",
      "03": "Punjab",
      "04": "Chandigarh",
      "05": "Uttarakhand",
      "06": "Haryana",
      "07": "Delhi",
      "08": "Rajasthan",
      "09": "Uttar Pradesh",
      "10": "Bihar",
      "11": "Sikkim",
      "12": "Arunachal Pradesh",
      "13": "Nagaland",
      "14": "Manipur",
      "15": "Mizoram",
      "16": "Tripura",
      "17": "Meghalaya",
      "18": "Assam",
      "19": "West Bengal",
      "20": "Jharkhand",
      "21": "Odisha",
      "22": "Chhattisgarh",
      "23": "Madhya Pradesh",
      "24": "Gujarat",
      "26": "Dadra and Nagar Haveli and Daman and Diu",
      "27": "Maharashtra",
      "29": "Karnataka",
      "30": "Goa",
      "31": "Lakshadweep",
      "32": "Kerala",
      "33": "Tamil Nadu",
      "34": "Puducherry",
      "35": "Andaman and Nicobar Islands",
      "36": "Telangana",
      "37": "Andhra Pradesh",
      "38": "Ladakh",
      "97": "Other Territory"
    };
  }
});

// public/barcode.js
function barcodeSvg(text2) {
  let x = 10, bars = "";
  for (const ch of `*${text2}*`) {
    [...CODES[ch]].forEach((w, i) => {
      const width = w === "1" ? 3 : 1;
      if (i % 2 === 0) bars += `<rect x="${x}" width="${width}" height="30"/>`;
      x += width;
    });
    x += 1;
  }
  return `<svg class="barcode" viewBox="0 0 ${x + 9} 30" preserveAspectRatio="none" shape-rendering="crispEdges" role="img" aria-label="Barcode">${bars}</svg>`;
}
var CODES;
var init_barcode = __esm({
  "public/barcode.js"() {
    CODES = {
      0: "000110100",
      1: "100100001",
      2: "001100001",
      3: "101100000",
      4: "000110001",
      5: "100110000",
      6: "001110000",
      7: "000100101",
      8: "100100100",
      9: "001100100",
      A: "100001001",
      B: "001001001",
      C: "101001000",
      D: "000011001",
      E: "100011000",
      F: "001011000",
      G: "000001101",
      H: "100001100",
      I: "001001100",
      J: "000011100",
      K: "100000011",
      L: "001000011",
      M: "101000010",
      N: "000010011",
      O: "100010010",
      P: "001010010",
      Q: "000000111",
      R: "100000110",
      S: "001000110",
      T: "000010110",
      U: "110000001",
      V: "011000001",
      W: "111000000",
      X: "010010001",
      Y: "110010000",
      Z: "011010000",
      "-": "010000101",
      "*": "010010100"
    };
  }
});

// public/ui.js
var Safe, raw, esc, html, $, rs, gm, plain, pc, day, stoneText, ct;
var init_ui = __esm({
  "public/ui.js"() {
    Safe = class {
      constructor(s) {
        this.s = s;
      }
      toString() {
        return this.s;
      }
    };
    raw = (s) => new Safe(s);
    esc = (v) => v instanceof Safe ? v.s : Array.isArray(v) ? v.map(esc).join("") : v === false || v == null ? "" : String(v).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
    html = (parts, ...values) => raw(parts.reduce((out, p, i) => out + p + (i < values.length ? esc(values[i]) : ""), ""));
    $ = (sel, el = document) => el.querySelector(sel);
    rs = (p) => (p < 0 ? "-" : "") + "\u20B9" + (Math.abs(p) / 100).toLocaleString("en-IN", { minimumFractionDigits: p % 100 ? 2 : 0, maximumFractionDigits: 2 });
    gm = (mg) => `${(mg / 1e3).toLocaleString("en-IN", { minimumFractionDigits: 3 })} g`;
    plain = (n, places) => n ? String(n / 10 ** places) : "";
    pc = (bp) => `${bp / 100}%`;
    day = (d) => d ? (/* @__PURE__ */ new Date(`${d}T00:00:00Z`)).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" }) : "";
    stoneText = (r) => [r.count > 0 && `${r.count} \xD7`, r.shape.toLowerCase(), r.type.toLowerCase(), r.carat > 0 && `${ct(r.carat)}`, r.quality && `(${r.quality})`].filter(Boolean).join(" ");
    ct = (n) => `${(n / 1e3).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 3 })} ct`;
  }
});

// public/qrcode.js
var qrcode, QRMode, QRErrorCorrectionLevel, QRMaskPattern, QRUtil, QRMath, qrPolynomial, QRRSBlock, qrBitBuffer, qrNumber, qrAlphaNum, qr8BitByte, qrKanji, byteArrayOutputStream, base64EncodeOutputStream, base64DecodeInputStream, gifImage, createDataURL, qrcode_default, stringToBytes;
var init_qrcode = __esm({
  "public/qrcode.js"() {
    qrcode = function(typeNumber, errorCorrectionLevel) {
      const PAD0 = 236;
      const PAD1 = 17;
      let _typeNumber = typeNumber;
      const _errorCorrectionLevel = QRErrorCorrectionLevel[errorCorrectionLevel];
      let _modules = null;
      let _moduleCount = 0;
      let _dataCache = null;
      const _dataList = [];
      const _this = {};
      const makeImpl = function(test, maskPattern) {
        _moduleCount = _typeNumber * 4 + 17;
        _modules = (function(moduleCount) {
          const modules = new Array(moduleCount);
          for (let row = 0; row < moduleCount; row += 1) {
            modules[row] = new Array(moduleCount);
            for (let col = 0; col < moduleCount; col += 1) {
              modules[row][col] = null;
            }
          }
          return modules;
        })(_moduleCount);
        setupPositionProbePattern(0, 0);
        setupPositionProbePattern(_moduleCount - 7, 0);
        setupPositionProbePattern(0, _moduleCount - 7);
        setupPositionAdjustPattern();
        setupTimingPattern();
        setupTypeInfo(test, maskPattern);
        if (_typeNumber >= 7) {
          setupTypeNumber(test);
        }
        if (_dataCache == null) {
          _dataCache = createData(_typeNumber, _errorCorrectionLevel, _dataList);
        }
        mapData(_dataCache, maskPattern);
      };
      const setupPositionProbePattern = function(row, col) {
        for (let r = -1; r <= 7; r += 1) {
          if (row + r <= -1 || _moduleCount <= row + r) continue;
          for (let c = -1; c <= 7; c += 1) {
            if (col + c <= -1 || _moduleCount <= col + c) continue;
            if (0 <= r && r <= 6 && (c == 0 || c == 6) || 0 <= c && c <= 6 && (r == 0 || r == 6) || 2 <= r && r <= 4 && 2 <= c && c <= 4) {
              _modules[row + r][col + c] = true;
            } else {
              _modules[row + r][col + c] = false;
            }
          }
        }
      };
      const getBestMaskPattern = function() {
        let minLostPoint = 0;
        let pattern2 = 0;
        for (let i = 0; i < 8; i += 1) {
          makeImpl(true, i);
          const lostPoint = QRUtil.getLostPoint(_this);
          if (i == 0 || minLostPoint > lostPoint) {
            minLostPoint = lostPoint;
            pattern2 = i;
          }
        }
        return pattern2;
      };
      const setupTimingPattern = function() {
        for (let r = 8; r < _moduleCount - 8; r += 1) {
          if (_modules[r][6] != null) {
            continue;
          }
          _modules[r][6] = r % 2 == 0;
        }
        for (let c = 8; c < _moduleCount - 8; c += 1) {
          if (_modules[6][c] != null) {
            continue;
          }
          _modules[6][c] = c % 2 == 0;
        }
      };
      const setupPositionAdjustPattern = function() {
        const pos = QRUtil.getPatternPosition(_typeNumber);
        for (let i = 0; i < pos.length; i += 1) {
          for (let j = 0; j < pos.length; j += 1) {
            const row = pos[i];
            const col = pos[j];
            if (_modules[row][col] != null) {
              continue;
            }
            for (let r = -2; r <= 2; r += 1) {
              for (let c = -2; c <= 2; c += 1) {
                if (r == -2 || r == 2 || c == -2 || c == 2 || r == 0 && c == 0) {
                  _modules[row + r][col + c] = true;
                } else {
                  _modules[row + r][col + c] = false;
                }
              }
            }
          }
        }
      };
      const setupTypeNumber = function(test) {
        const bits = QRUtil.getBCHTypeNumber(_typeNumber);
        for (let i = 0; i < 18; i += 1) {
          const mod = !test && (bits >> i & 1) == 1;
          _modules[Math.floor(i / 3)][i % 3 + _moduleCount - 8 - 3] = mod;
        }
        for (let i = 0; i < 18; i += 1) {
          const mod = !test && (bits >> i & 1) == 1;
          _modules[i % 3 + _moduleCount - 8 - 3][Math.floor(i / 3)] = mod;
        }
      };
      const setupTypeInfo = function(test, maskPattern) {
        const data = _errorCorrectionLevel << 3 | maskPattern;
        const bits = QRUtil.getBCHTypeInfo(data);
        for (let i = 0; i < 15; i += 1) {
          const mod = !test && (bits >> i & 1) == 1;
          if (i < 6) {
            _modules[i][8] = mod;
          } else if (i < 8) {
            _modules[i + 1][8] = mod;
          } else {
            _modules[_moduleCount - 15 + i][8] = mod;
          }
        }
        for (let i = 0; i < 15; i += 1) {
          const mod = !test && (bits >> i & 1) == 1;
          if (i < 8) {
            _modules[8][_moduleCount - i - 1] = mod;
          } else if (i < 9) {
            _modules[8][15 - i - 1 + 1] = mod;
          } else {
            _modules[8][15 - i - 1] = mod;
          }
        }
        _modules[_moduleCount - 8][8] = !test;
      };
      const mapData = function(data, maskPattern) {
        let inc = -1;
        let row = _moduleCount - 1;
        let bitIndex = 7;
        let byteIndex = 0;
        const maskFunc = QRUtil.getMaskFunction(maskPattern);
        for (let col = _moduleCount - 1; col > 0; col -= 2) {
          if (col == 6) col -= 1;
          while (true) {
            for (let c = 0; c < 2; c += 1) {
              if (_modules[row][col - c] == null) {
                let dark = false;
                if (byteIndex < data.length) {
                  dark = (data[byteIndex] >>> bitIndex & 1) == 1;
                }
                const mask = maskFunc(row, col - c);
                if (mask) {
                  dark = !dark;
                }
                _modules[row][col - c] = dark;
                bitIndex -= 1;
                if (bitIndex == -1) {
                  byteIndex += 1;
                  bitIndex = 7;
                }
              }
            }
            row += inc;
            if (row < 0 || _moduleCount <= row) {
              row -= inc;
              inc = -inc;
              break;
            }
          }
        }
      };
      const createBytes = function(buffer, rsBlocks) {
        let offset = 0;
        let maxDcCount = 0;
        let maxEcCount = 0;
        const dcdata = new Array(rsBlocks.length);
        const ecdata = new Array(rsBlocks.length);
        for (let r = 0; r < rsBlocks.length; r += 1) {
          const dcCount = rsBlocks[r].dataCount;
          const ecCount = rsBlocks[r].totalCount - dcCount;
          maxDcCount = Math.max(maxDcCount, dcCount);
          maxEcCount = Math.max(maxEcCount, ecCount);
          dcdata[r] = new Array(dcCount);
          for (let i = 0; i < dcdata[r].length; i += 1) {
            dcdata[r][i] = 255 & buffer.getBuffer()[i + offset];
          }
          offset += dcCount;
          const rsPoly = QRUtil.getErrorCorrectPolynomial(ecCount);
          const rawPoly = qrPolynomial(dcdata[r], rsPoly.getLength() - 1);
          const modPoly = rawPoly.mod(rsPoly);
          ecdata[r] = new Array(rsPoly.getLength() - 1);
          for (let i = 0; i < ecdata[r].length; i += 1) {
            const modIndex = i + modPoly.getLength() - ecdata[r].length;
            ecdata[r][i] = modIndex >= 0 ? modPoly.getAt(modIndex) : 0;
          }
        }
        let totalCodeCount = 0;
        for (let i = 0; i < rsBlocks.length; i += 1) {
          totalCodeCount += rsBlocks[i].totalCount;
        }
        const data = new Array(totalCodeCount);
        let index = 0;
        for (let i = 0; i < maxDcCount; i += 1) {
          for (let r = 0; r < rsBlocks.length; r += 1) {
            if (i < dcdata[r].length) {
              data[index] = dcdata[r][i];
              index += 1;
            }
          }
        }
        for (let i = 0; i < maxEcCount; i += 1) {
          for (let r = 0; r < rsBlocks.length; r += 1) {
            if (i < ecdata[r].length) {
              data[index] = ecdata[r][i];
              index += 1;
            }
          }
        }
        return data;
      };
      const createData = function(typeNumber2, errorCorrectionLevel2, dataList) {
        const rsBlocks = QRRSBlock.getRSBlocks(typeNumber2, errorCorrectionLevel2);
        const buffer = qrBitBuffer();
        for (let i = 0; i < dataList.length; i += 1) {
          const data = dataList[i];
          buffer.put(data.getMode(), 4);
          buffer.put(data.getLength(), QRUtil.getLengthInBits(data.getMode(), typeNumber2));
          data.write(buffer);
        }
        let totalDataCount = 0;
        for (let i = 0; i < rsBlocks.length; i += 1) {
          totalDataCount += rsBlocks[i].dataCount;
        }
        if (buffer.getLengthInBits() > totalDataCount * 8) {
          throw "code length overflow. (" + buffer.getLengthInBits() + ">" + totalDataCount * 8 + ")";
        }
        if (buffer.getLengthInBits() + 4 <= totalDataCount * 8) {
          buffer.put(0, 4);
        }
        while (buffer.getLengthInBits() % 8 != 0) {
          buffer.putBit(false);
        }
        while (true) {
          if (buffer.getLengthInBits() >= totalDataCount * 8) {
            break;
          }
          buffer.put(PAD0, 8);
          if (buffer.getLengthInBits() >= totalDataCount * 8) {
            break;
          }
          buffer.put(PAD1, 8);
        }
        return createBytes(buffer, rsBlocks);
      };
      _this.addData = function(data, mode) {
        mode = mode || "Byte";
        let newData = null;
        switch (mode) {
          case "Numeric":
            newData = qrNumber(data);
            break;
          case "Alphanumeric":
            newData = qrAlphaNum(data);
            break;
          case "Byte":
            newData = qr8BitByte(data);
            break;
          case "Kanji":
            newData = qrKanji(data);
            break;
          default:
            throw "mode:" + mode;
        }
        _dataList.push(newData);
        _dataCache = null;
      };
      _this.isDark = function(row, col) {
        if (row < 0 || _moduleCount <= row || col < 0 || _moduleCount <= col) {
          throw row + "," + col;
        }
        return _modules[row][col];
      };
      _this.getModuleCount = function() {
        return _moduleCount;
      };
      _this.make = function() {
        if (_typeNumber < 1) {
          let typeNumber2 = 1;
          for (; typeNumber2 < 40; typeNumber2++) {
            const rsBlocks = QRRSBlock.getRSBlocks(typeNumber2, _errorCorrectionLevel);
            const buffer = qrBitBuffer();
            for (let i = 0; i < _dataList.length; i++) {
              const data = _dataList[i];
              buffer.put(data.getMode(), 4);
              buffer.put(data.getLength(), QRUtil.getLengthInBits(data.getMode(), typeNumber2));
              data.write(buffer);
            }
            let totalDataCount = 0;
            for (let i = 0; i < rsBlocks.length; i++) {
              totalDataCount += rsBlocks[i].dataCount;
            }
            if (buffer.getLengthInBits() <= totalDataCount * 8) {
              break;
            }
          }
          _typeNumber = typeNumber2;
        }
        makeImpl(false, getBestMaskPattern());
      };
      _this.createTableTag = function(cellSize, margin) {
        cellSize = cellSize || 2;
        margin = typeof margin == "undefined" ? cellSize * 4 : margin;
        let qrHtml = "";
        qrHtml += '<table style="';
        qrHtml += " border-width: 0px; border-style: none;";
        qrHtml += " border-collapse: collapse;";
        qrHtml += " padding: 0px; margin: " + margin + "px;";
        qrHtml += '">';
        qrHtml += "<tbody>";
        for (let r = 0; r < _this.getModuleCount(); r += 1) {
          qrHtml += "<tr>";
          for (let c = 0; c < _this.getModuleCount(); c += 1) {
            qrHtml += '<td style="';
            qrHtml += " border-width: 0px; border-style: none;";
            qrHtml += " border-collapse: collapse;";
            qrHtml += " padding: 0px; margin: 0px;";
            qrHtml += " width: " + cellSize + "px;";
            qrHtml += " height: " + cellSize + "px;";
            qrHtml += " background-color: ";
            qrHtml += _this.isDark(r, c) ? "#000000" : "#ffffff";
            qrHtml += ";";
            qrHtml += '"/>';
          }
          qrHtml += "</tr>";
        }
        qrHtml += "</tbody>";
        qrHtml += "</table>";
        return qrHtml;
      };
      _this.createSvgTag = function(cellSize, margin, alt, title2) {
        let opts = {};
        if (typeof arguments[0] == "object") {
          opts = arguments[0];
          cellSize = opts.cellSize;
          margin = opts.margin;
          alt = opts.alt;
          title2 = opts.title;
        }
        cellSize = cellSize || 2;
        margin = typeof margin == "undefined" ? cellSize * 4 : margin;
        alt = typeof alt === "string" ? { text: alt } : alt || {};
        alt.text = alt.text || null;
        alt.id = alt.text ? alt.id || "qrcode-description" : null;
        title2 = typeof title2 === "string" ? { text: title2 } : title2 || {};
        title2.text = title2.text || null;
        title2.id = title2.text ? title2.id || "qrcode-title" : null;
        const size = _this.getModuleCount() * cellSize + margin * 2;
        let c, mc, r, mr, qrSvg = "", rect;
        rect = "l" + cellSize + ",0 0," + cellSize + " -" + cellSize + ",0 0,-" + cellSize + "z ";
        qrSvg += '<svg version="1.1" xmlns="http://www.w3.org/2000/svg"';
        qrSvg += !opts.scalable ? ' width="' + size + 'px" height="' + size + 'px"' : "";
        qrSvg += ' viewBox="0 0 ' + size + " " + size + '" ';
        qrSvg += ' preserveAspectRatio="xMinYMin meet"';
        qrSvg += title2.text || alt.text ? ' role="img" aria-labelledby="' + escapeXml([title2.id, alt.id].join(" ").trim()) + '"' : "";
        qrSvg += ">";
        qrSvg += title2.text ? '<title id="' + escapeXml(title2.id) + '">' + escapeXml(title2.text) + "</title>" : "";
        qrSvg += alt.text ? '<description id="' + escapeXml(alt.id) + '">' + escapeXml(alt.text) + "</description>" : "";
        qrSvg += '<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>';
        qrSvg += '<path d="';
        for (r = 0; r < _this.getModuleCount(); r += 1) {
          mr = r * cellSize + margin;
          for (c = 0; c < _this.getModuleCount(); c += 1) {
            if (_this.isDark(r, c)) {
              mc = c * cellSize + margin;
              qrSvg += "M" + mc + "," + mr + rect;
            }
          }
        }
        qrSvg += '" stroke="transparent" fill="black"/>';
        qrSvg += "</svg>";
        return qrSvg;
      };
      _this.createDataURL = function(cellSize, margin) {
        cellSize = cellSize || 2;
        margin = typeof margin == "undefined" ? cellSize * 4 : margin;
        const size = _this.getModuleCount() * cellSize + margin * 2;
        const min = margin;
        const max = size - margin;
        return createDataURL(size, size, function(x, y) {
          if (min <= x && x < max && min <= y && y < max) {
            const c = Math.floor((x - min) / cellSize);
            const r = Math.floor((y - min) / cellSize);
            return _this.isDark(r, c) ? 0 : 1;
          } else {
            return 1;
          }
        });
      };
      _this.createImgTag = function(cellSize, margin, alt) {
        cellSize = cellSize || 2;
        margin = typeof margin == "undefined" ? cellSize * 4 : margin;
        const size = _this.getModuleCount() * cellSize + margin * 2;
        let img = "";
        img += "<img";
        img += ' src="';
        img += _this.createDataURL(cellSize, margin);
        img += '"';
        img += ' width="';
        img += size;
        img += '"';
        img += ' height="';
        img += size;
        img += '"';
        if (alt) {
          img += ' alt="';
          img += escapeXml(alt);
          img += '"';
        }
        img += "/>";
        return img;
      };
      const escapeXml = function(s) {
        let escaped = "";
        for (let i = 0; i < s.length; i += 1) {
          const c = s.charAt(i);
          switch (c) {
            case "<":
              escaped += "&lt;";
              break;
            case ">":
              escaped += "&gt;";
              break;
            case "&":
              escaped += "&amp;";
              break;
            case '"':
              escaped += "&quot;";
              break;
            default:
              escaped += c;
              break;
          }
        }
        return escaped;
      };
      const _createHalfASCII = function(margin) {
        const cellSize = 1;
        margin = typeof margin == "undefined" ? cellSize * 2 : margin;
        const size = _this.getModuleCount() * cellSize + margin * 2;
        const min = margin;
        const max = size - margin;
        let y, x, r1, r2, p;
        const blocks = {
          "\u2588\u2588": "\u2588",
          "\u2588 ": "\u2580",
          " \u2588": "\u2584",
          "  ": " "
        };
        const blocksLastLineNoMargin = {
          "\u2588\u2588": "\u2580",
          "\u2588 ": "\u2580",
          " \u2588": " ",
          "  ": " "
        };
        let ascii = "";
        for (y = 0; y < size; y += 2) {
          r1 = Math.floor((y - min) / cellSize);
          r2 = Math.floor((y + 1 - min) / cellSize);
          for (x = 0; x < size; x += 1) {
            p = "\u2588";
            if (min <= x && x < max && min <= y && y < max && _this.isDark(r1, Math.floor((x - min) / cellSize))) {
              p = " ";
            }
            if (min <= x && x < max && min <= y + 1 && y + 1 < max && _this.isDark(r2, Math.floor((x - min) / cellSize))) {
              p += " ";
            } else {
              p += "\u2588";
            }
            ascii += margin < 1 && y + 1 >= max ? blocksLastLineNoMargin[p] : blocks[p];
          }
          ascii += "\n";
        }
        if (size % 2 && margin > 0) {
          return ascii.substring(0, ascii.length - size - 1) + Array(size + 1).join("\u2580");
        }
        return ascii.substring(0, ascii.length - 1);
      };
      _this.createASCII = function(cellSize, margin) {
        cellSize = cellSize || 1;
        if (cellSize < 2) {
          return _createHalfASCII(margin);
        }
        cellSize -= 1;
        margin = typeof margin == "undefined" ? cellSize * 2 : margin;
        const size = _this.getModuleCount() * cellSize + margin * 2;
        const min = margin;
        const max = size - margin;
        let y, x, r, p;
        const white = Array(cellSize + 1).join("\u2588\u2588");
        const black = Array(cellSize + 1).join("  ");
        let ascii = "";
        let line = "";
        for (y = 0; y < size; y += 1) {
          r = Math.floor((y - min) / cellSize);
          line = "";
          for (x = 0; x < size; x += 1) {
            p = 1;
            if (min <= x && x < max && min <= y && y < max && _this.isDark(r, Math.floor((x - min) / cellSize))) {
              p = 0;
            }
            line += p ? white : black;
          }
          for (r = 0; r < cellSize; r += 1) {
            ascii += line + "\n";
          }
        }
        return ascii.substring(0, ascii.length - 1);
      };
      _this.renderTo2dContext = function(context, cellSize) {
        cellSize = cellSize || 2;
        const length = _this.getModuleCount();
        for (let row = 0; row < length; row++) {
          for (let col = 0; col < length; col++) {
            context.fillStyle = _this.isDark(row, col) ? "black" : "white";
            context.fillRect(col * cellSize, row * cellSize, cellSize, cellSize);
          }
        }
      };
      return _this;
    };
    qrcode.stringToBytes = function(s) {
      const bytes = [];
      for (let i = 0; i < s.length; i += 1) {
        const c = s.charCodeAt(i);
        bytes.push(c & 255);
      }
      return bytes;
    };
    qrcode.createStringToBytes = function(unicodeData, numChars) {
      const unicodeMap = (function() {
        const bin = base64DecodeInputStream(unicodeData);
        const read = function() {
          const b = bin.read();
          if (b == -1) throw "eof";
          return b;
        };
        let count = 0;
        const unicodeMap2 = {};
        while (true) {
          const b0 = bin.read();
          if (b0 == -1) break;
          const b1 = read();
          const b2 = read();
          const b3 = read();
          const k = String.fromCharCode(b0 << 8 | b1);
          const v = b2 << 8 | b3;
          unicodeMap2[k] = v;
          count += 1;
        }
        if (count != numChars) {
          throw count + " != " + numChars;
        }
        return unicodeMap2;
      })();
      const unknownChar = "?".charCodeAt(0);
      return function(s) {
        const bytes = [];
        for (let i = 0; i < s.length; i += 1) {
          const c = s.charCodeAt(i);
          if (c < 128) {
            bytes.push(c);
          } else {
            const b = unicodeMap[s.charAt(i)];
            if (typeof b == "number") {
              if ((b & 255) == b) {
                bytes.push(b);
              } else {
                bytes.push(b >>> 8);
                bytes.push(b & 255);
              }
            } else {
              bytes.push(unknownChar);
            }
          }
        }
        return bytes;
      };
    };
    QRMode = {
      MODE_NUMBER: 1 << 0,
      MODE_ALPHA_NUM: 1 << 1,
      MODE_8BIT_BYTE: 1 << 2,
      MODE_KANJI: 1 << 3
    };
    QRErrorCorrectionLevel = {
      L: 1,
      M: 0,
      Q: 3,
      H: 2
    };
    QRMaskPattern = {
      PATTERN000: 0,
      PATTERN001: 1,
      PATTERN010: 2,
      PATTERN011: 3,
      PATTERN100: 4,
      PATTERN101: 5,
      PATTERN110: 6,
      PATTERN111: 7
    };
    QRUtil = (function() {
      const PATTERN_POSITION_TABLE = [
        [],
        [6, 18],
        [6, 22],
        [6, 26],
        [6, 30],
        [6, 34],
        [6, 22, 38],
        [6, 24, 42],
        [6, 26, 46],
        [6, 28, 50],
        [6, 30, 54],
        [6, 32, 58],
        [6, 34, 62],
        [6, 26, 46, 66],
        [6, 26, 48, 70],
        [6, 26, 50, 74],
        [6, 30, 54, 78],
        [6, 30, 56, 82],
        [6, 30, 58, 86],
        [6, 34, 62, 90],
        [6, 28, 50, 72, 94],
        [6, 26, 50, 74, 98],
        [6, 30, 54, 78, 102],
        [6, 28, 54, 80, 106],
        [6, 32, 58, 84, 110],
        [6, 30, 58, 86, 114],
        [6, 34, 62, 90, 118],
        [6, 26, 50, 74, 98, 122],
        [6, 30, 54, 78, 102, 126],
        [6, 26, 52, 78, 104, 130],
        [6, 30, 56, 82, 108, 134],
        [6, 34, 60, 86, 112, 138],
        [6, 30, 58, 86, 114, 142],
        [6, 34, 62, 90, 118, 146],
        [6, 30, 54, 78, 102, 126, 150],
        [6, 24, 50, 76, 102, 128, 154],
        [6, 28, 54, 80, 106, 132, 158],
        [6, 32, 58, 84, 110, 136, 162],
        [6, 26, 54, 82, 110, 138, 166],
        [6, 30, 58, 86, 114, 142, 170]
      ];
      const G15 = 1 << 10 | 1 << 8 | 1 << 5 | 1 << 4 | 1 << 2 | 1 << 1 | 1 << 0;
      const G18 = 1 << 12 | 1 << 11 | 1 << 10 | 1 << 9 | 1 << 8 | 1 << 5 | 1 << 2 | 1 << 0;
      const G15_MASK = 1 << 14 | 1 << 12 | 1 << 10 | 1 << 4 | 1 << 1;
      const _this = {};
      const getBCHDigit = function(data) {
        let digit = 0;
        while (data != 0) {
          digit += 1;
          data >>>= 1;
        }
        return digit;
      };
      _this.getBCHTypeInfo = function(data) {
        let d = data << 10;
        while (getBCHDigit(d) - getBCHDigit(G15) >= 0) {
          d ^= G15 << getBCHDigit(d) - getBCHDigit(G15);
        }
        return (data << 10 | d) ^ G15_MASK;
      };
      _this.getBCHTypeNumber = function(data) {
        let d = data << 12;
        while (getBCHDigit(d) - getBCHDigit(G18) >= 0) {
          d ^= G18 << getBCHDigit(d) - getBCHDigit(G18);
        }
        return data << 12 | d;
      };
      _this.getPatternPosition = function(typeNumber) {
        return PATTERN_POSITION_TABLE[typeNumber - 1];
      };
      _this.getMaskFunction = function(maskPattern) {
        switch (maskPattern) {
          case QRMaskPattern.PATTERN000:
            return function(i, j) {
              return (i + j) % 2 == 0;
            };
          case QRMaskPattern.PATTERN001:
            return function(i, j) {
              return i % 2 == 0;
            };
          case QRMaskPattern.PATTERN010:
            return function(i, j) {
              return j % 3 == 0;
            };
          case QRMaskPattern.PATTERN011:
            return function(i, j) {
              return (i + j) % 3 == 0;
            };
          case QRMaskPattern.PATTERN100:
            return function(i, j) {
              return (Math.floor(i / 2) + Math.floor(j / 3)) % 2 == 0;
            };
          case QRMaskPattern.PATTERN101:
            return function(i, j) {
              return i * j % 2 + i * j % 3 == 0;
            };
          case QRMaskPattern.PATTERN110:
            return function(i, j) {
              return (i * j % 2 + i * j % 3) % 2 == 0;
            };
          case QRMaskPattern.PATTERN111:
            return function(i, j) {
              return (i * j % 3 + (i + j) % 2) % 2 == 0;
            };
          default:
            throw "bad maskPattern:" + maskPattern;
        }
      };
      _this.getErrorCorrectPolynomial = function(errorCorrectLength) {
        let a = qrPolynomial([1], 0);
        for (let i = 0; i < errorCorrectLength; i += 1) {
          a = a.multiply(qrPolynomial([1, QRMath.gexp(i)], 0));
        }
        return a;
      };
      _this.getLengthInBits = function(mode, type) {
        if (1 <= type && type < 10) {
          switch (mode) {
            case QRMode.MODE_NUMBER:
              return 10;
            case QRMode.MODE_ALPHA_NUM:
              return 9;
            case QRMode.MODE_8BIT_BYTE:
              return 8;
            case QRMode.MODE_KANJI:
              return 8;
            default:
              throw "mode:" + mode;
          }
        } else if (type < 27) {
          switch (mode) {
            case QRMode.MODE_NUMBER:
              return 12;
            case QRMode.MODE_ALPHA_NUM:
              return 11;
            case QRMode.MODE_8BIT_BYTE:
              return 16;
            case QRMode.MODE_KANJI:
              return 10;
            default:
              throw "mode:" + mode;
          }
        } else if (type < 41) {
          switch (mode) {
            case QRMode.MODE_NUMBER:
              return 14;
            case QRMode.MODE_ALPHA_NUM:
              return 13;
            case QRMode.MODE_8BIT_BYTE:
              return 16;
            case QRMode.MODE_KANJI:
              return 12;
            default:
              throw "mode:" + mode;
          }
        } else {
          throw "type:" + type;
        }
      };
      _this.getLostPoint = function(qrcode2) {
        const moduleCount = qrcode2.getModuleCount();
        let lostPoint = 0;
        for (let row = 0; row < moduleCount; row += 1) {
          for (let col = 0; col < moduleCount; col += 1) {
            let sameCount = 0;
            const dark = qrcode2.isDark(row, col);
            for (let r = -1; r <= 1; r += 1) {
              if (row + r < 0 || moduleCount <= row + r) {
                continue;
              }
              for (let c = -1; c <= 1; c += 1) {
                if (col + c < 0 || moduleCount <= col + c) {
                  continue;
                }
                if (r == 0 && c == 0) {
                  continue;
                }
                if (dark == qrcode2.isDark(row + r, col + c)) {
                  sameCount += 1;
                }
              }
            }
            if (sameCount > 5) {
              lostPoint += 3 + sameCount - 5;
            }
          }
        }
        ;
        for (let row = 0; row < moduleCount - 1; row += 1) {
          for (let col = 0; col < moduleCount - 1; col += 1) {
            let count = 0;
            if (qrcode2.isDark(row, col)) count += 1;
            if (qrcode2.isDark(row + 1, col)) count += 1;
            if (qrcode2.isDark(row, col + 1)) count += 1;
            if (qrcode2.isDark(row + 1, col + 1)) count += 1;
            if (count == 0 || count == 4) {
              lostPoint += 3;
            }
          }
        }
        for (let row = 0; row < moduleCount; row += 1) {
          for (let col = 0; col < moduleCount - 6; col += 1) {
            if (qrcode2.isDark(row, col) && !qrcode2.isDark(row, col + 1) && qrcode2.isDark(row, col + 2) && qrcode2.isDark(row, col + 3) && qrcode2.isDark(row, col + 4) && !qrcode2.isDark(row, col + 5) && qrcode2.isDark(row, col + 6)) {
              lostPoint += 40;
            }
          }
        }
        for (let col = 0; col < moduleCount; col += 1) {
          for (let row = 0; row < moduleCount - 6; row += 1) {
            if (qrcode2.isDark(row, col) && !qrcode2.isDark(row + 1, col) && qrcode2.isDark(row + 2, col) && qrcode2.isDark(row + 3, col) && qrcode2.isDark(row + 4, col) && !qrcode2.isDark(row + 5, col) && qrcode2.isDark(row + 6, col)) {
              lostPoint += 40;
            }
          }
        }
        let darkCount = 0;
        for (let col = 0; col < moduleCount; col += 1) {
          for (let row = 0; row < moduleCount; row += 1) {
            if (qrcode2.isDark(row, col)) {
              darkCount += 1;
            }
          }
        }
        const ratio = Math.abs(100 * darkCount / moduleCount / moduleCount - 50) / 5;
        lostPoint += ratio * 10;
        return lostPoint;
      };
      return _this;
    })();
    QRMath = (function() {
      const EXP_TABLE = new Array(256);
      const LOG_TABLE = new Array(256);
      for (let i = 0; i < 8; i += 1) {
        EXP_TABLE[i] = 1 << i;
      }
      for (let i = 8; i < 256; i += 1) {
        EXP_TABLE[i] = EXP_TABLE[i - 4] ^ EXP_TABLE[i - 5] ^ EXP_TABLE[i - 6] ^ EXP_TABLE[i - 8];
      }
      for (let i = 0; i < 255; i += 1) {
        LOG_TABLE[EXP_TABLE[i]] = i;
      }
      const _this = {};
      _this.glog = function(n) {
        if (n < 1) {
          throw "glog(" + n + ")";
        }
        return LOG_TABLE[n];
      };
      _this.gexp = function(n) {
        while (n < 0) {
          n += 255;
        }
        while (n >= 256) {
          n -= 255;
        }
        return EXP_TABLE[n];
      };
      return _this;
    })();
    qrPolynomial = function(num, shift) {
      if (typeof num.length == "undefined") {
        throw num.length + "/" + shift;
      }
      const _num = (function() {
        let offset = 0;
        while (offset < num.length && num[offset] == 0) {
          offset += 1;
        }
        const _num2 = new Array(num.length - offset + shift);
        for (let i = 0; i < num.length - offset; i += 1) {
          _num2[i] = num[i + offset];
        }
        return _num2;
      })();
      const _this = {};
      _this.getAt = function(index) {
        return _num[index];
      };
      _this.getLength = function() {
        return _num.length;
      };
      _this.multiply = function(e) {
        const num2 = new Array(_this.getLength() + e.getLength() - 1);
        for (let i = 0; i < _this.getLength(); i += 1) {
          for (let j = 0; j < e.getLength(); j += 1) {
            num2[i + j] ^= QRMath.gexp(QRMath.glog(_this.getAt(i)) + QRMath.glog(e.getAt(j)));
          }
        }
        return qrPolynomial(num2, 0);
      };
      _this.mod = function(e) {
        if (_this.getLength() - e.getLength() < 0) {
          return _this;
        }
        const ratio = QRMath.glog(_this.getAt(0)) - QRMath.glog(e.getAt(0));
        const num2 = new Array(_this.getLength());
        for (let i = 0; i < _this.getLength(); i += 1) {
          num2[i] = _this.getAt(i);
        }
        for (let i = 0; i < e.getLength(); i += 1) {
          num2[i] ^= QRMath.gexp(QRMath.glog(e.getAt(i)) + ratio);
        }
        return qrPolynomial(num2, 0).mod(e);
      };
      return _this;
    };
    QRRSBlock = (function() {
      const RS_BLOCK_TABLE = [
        // L
        // M
        // Q
        // H
        // 1
        [1, 26, 19],
        [1, 26, 16],
        [1, 26, 13],
        [1, 26, 9],
        // 2
        [1, 44, 34],
        [1, 44, 28],
        [1, 44, 22],
        [1, 44, 16],
        // 3
        [1, 70, 55],
        [1, 70, 44],
        [2, 35, 17],
        [2, 35, 13],
        // 4
        [1, 100, 80],
        [2, 50, 32],
        [2, 50, 24],
        [4, 25, 9],
        // 5
        [1, 134, 108],
        [2, 67, 43],
        [2, 33, 15, 2, 34, 16],
        [2, 33, 11, 2, 34, 12],
        // 6
        [2, 86, 68],
        [4, 43, 27],
        [4, 43, 19],
        [4, 43, 15],
        // 7
        [2, 98, 78],
        [4, 49, 31],
        [2, 32, 14, 4, 33, 15],
        [4, 39, 13, 1, 40, 14],
        // 8
        [2, 121, 97],
        [2, 60, 38, 2, 61, 39],
        [4, 40, 18, 2, 41, 19],
        [4, 40, 14, 2, 41, 15],
        // 9
        [2, 146, 116],
        [3, 58, 36, 2, 59, 37],
        [4, 36, 16, 4, 37, 17],
        [4, 36, 12, 4, 37, 13],
        // 10
        [2, 86, 68, 2, 87, 69],
        [4, 69, 43, 1, 70, 44],
        [6, 43, 19, 2, 44, 20],
        [6, 43, 15, 2, 44, 16],
        // 11
        [4, 101, 81],
        [1, 80, 50, 4, 81, 51],
        [4, 50, 22, 4, 51, 23],
        [3, 36, 12, 8, 37, 13],
        // 12
        [2, 116, 92, 2, 117, 93],
        [6, 58, 36, 2, 59, 37],
        [4, 46, 20, 6, 47, 21],
        [7, 42, 14, 4, 43, 15],
        // 13
        [4, 133, 107],
        [8, 59, 37, 1, 60, 38],
        [8, 44, 20, 4, 45, 21],
        [12, 33, 11, 4, 34, 12],
        // 14
        [3, 145, 115, 1, 146, 116],
        [4, 64, 40, 5, 65, 41],
        [11, 36, 16, 5, 37, 17],
        [11, 36, 12, 5, 37, 13],
        // 15
        [5, 109, 87, 1, 110, 88],
        [5, 65, 41, 5, 66, 42],
        [5, 54, 24, 7, 55, 25],
        [11, 36, 12, 7, 37, 13],
        // 16
        [5, 122, 98, 1, 123, 99],
        [7, 73, 45, 3, 74, 46],
        [15, 43, 19, 2, 44, 20],
        [3, 45, 15, 13, 46, 16],
        // 17
        [1, 135, 107, 5, 136, 108],
        [10, 74, 46, 1, 75, 47],
        [1, 50, 22, 15, 51, 23],
        [2, 42, 14, 17, 43, 15],
        // 18
        [5, 150, 120, 1, 151, 121],
        [9, 69, 43, 4, 70, 44],
        [17, 50, 22, 1, 51, 23],
        [2, 42, 14, 19, 43, 15],
        // 19
        [3, 141, 113, 4, 142, 114],
        [3, 70, 44, 11, 71, 45],
        [17, 47, 21, 4, 48, 22],
        [9, 39, 13, 16, 40, 14],
        // 20
        [3, 135, 107, 5, 136, 108],
        [3, 67, 41, 13, 68, 42],
        [15, 54, 24, 5, 55, 25],
        [15, 43, 15, 10, 44, 16],
        // 21
        [4, 144, 116, 4, 145, 117],
        [17, 68, 42],
        [17, 50, 22, 6, 51, 23],
        [19, 46, 16, 6, 47, 17],
        // 22
        [2, 139, 111, 7, 140, 112],
        [17, 74, 46],
        [7, 54, 24, 16, 55, 25],
        [34, 37, 13],
        // 23
        [4, 151, 121, 5, 152, 122],
        [4, 75, 47, 14, 76, 48],
        [11, 54, 24, 14, 55, 25],
        [16, 45, 15, 14, 46, 16],
        // 24
        [6, 147, 117, 4, 148, 118],
        [6, 73, 45, 14, 74, 46],
        [11, 54, 24, 16, 55, 25],
        [30, 46, 16, 2, 47, 17],
        // 25
        [8, 132, 106, 4, 133, 107],
        [8, 75, 47, 13, 76, 48],
        [7, 54, 24, 22, 55, 25],
        [22, 45, 15, 13, 46, 16],
        // 26
        [10, 142, 114, 2, 143, 115],
        [19, 74, 46, 4, 75, 47],
        [28, 50, 22, 6, 51, 23],
        [33, 46, 16, 4, 47, 17],
        // 27
        [8, 152, 122, 4, 153, 123],
        [22, 73, 45, 3, 74, 46],
        [8, 53, 23, 26, 54, 24],
        [12, 45, 15, 28, 46, 16],
        // 28
        [3, 147, 117, 10, 148, 118],
        [3, 73, 45, 23, 74, 46],
        [4, 54, 24, 31, 55, 25],
        [11, 45, 15, 31, 46, 16],
        // 29
        [7, 146, 116, 7, 147, 117],
        [21, 73, 45, 7, 74, 46],
        [1, 53, 23, 37, 54, 24],
        [19, 45, 15, 26, 46, 16],
        // 30
        [5, 145, 115, 10, 146, 116],
        [19, 75, 47, 10, 76, 48],
        [15, 54, 24, 25, 55, 25],
        [23, 45, 15, 25, 46, 16],
        // 31
        [13, 145, 115, 3, 146, 116],
        [2, 74, 46, 29, 75, 47],
        [42, 54, 24, 1, 55, 25],
        [23, 45, 15, 28, 46, 16],
        // 32
        [17, 145, 115],
        [10, 74, 46, 23, 75, 47],
        [10, 54, 24, 35, 55, 25],
        [19, 45, 15, 35, 46, 16],
        // 33
        [17, 145, 115, 1, 146, 116],
        [14, 74, 46, 21, 75, 47],
        [29, 54, 24, 19, 55, 25],
        [11, 45, 15, 46, 46, 16],
        // 34
        [13, 145, 115, 6, 146, 116],
        [14, 74, 46, 23, 75, 47],
        [44, 54, 24, 7, 55, 25],
        [59, 46, 16, 1, 47, 17],
        // 35
        [12, 151, 121, 7, 152, 122],
        [12, 75, 47, 26, 76, 48],
        [39, 54, 24, 14, 55, 25],
        [22, 45, 15, 41, 46, 16],
        // 36
        [6, 151, 121, 14, 152, 122],
        [6, 75, 47, 34, 76, 48],
        [46, 54, 24, 10, 55, 25],
        [2, 45, 15, 64, 46, 16],
        // 37
        [17, 152, 122, 4, 153, 123],
        [29, 74, 46, 14, 75, 47],
        [49, 54, 24, 10, 55, 25],
        [24, 45, 15, 46, 46, 16],
        // 38
        [4, 152, 122, 18, 153, 123],
        [13, 74, 46, 32, 75, 47],
        [48, 54, 24, 14, 55, 25],
        [42, 45, 15, 32, 46, 16],
        // 39
        [20, 147, 117, 4, 148, 118],
        [40, 75, 47, 7, 76, 48],
        [43, 54, 24, 22, 55, 25],
        [10, 45, 15, 67, 46, 16],
        // 40
        [19, 148, 118, 6, 149, 119],
        [18, 75, 47, 31, 76, 48],
        [34, 54, 24, 34, 55, 25],
        [20, 45, 15, 61, 46, 16]
      ];
      const qrRSBlock = function(totalCount, dataCount) {
        const _this2 = {};
        _this2.totalCount = totalCount;
        _this2.dataCount = dataCount;
        return _this2;
      };
      const _this = {};
      const getRsBlockTable = function(typeNumber, errorCorrectionLevel) {
        switch (errorCorrectionLevel) {
          case QRErrorCorrectionLevel.L:
            return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 0];
          case QRErrorCorrectionLevel.M:
            return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 1];
          case QRErrorCorrectionLevel.Q:
            return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 2];
          case QRErrorCorrectionLevel.H:
            return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 3];
          default:
            return void 0;
        }
      };
      _this.getRSBlocks = function(typeNumber, errorCorrectionLevel) {
        const rsBlock = getRsBlockTable(typeNumber, errorCorrectionLevel);
        if (typeof rsBlock == "undefined") {
          throw "bad rs block @ typeNumber:" + typeNumber + "/errorCorrectionLevel:" + errorCorrectionLevel;
        }
        const length = rsBlock.length / 3;
        const list = [];
        for (let i = 0; i < length; i += 1) {
          const count = rsBlock[i * 3 + 0];
          const totalCount = rsBlock[i * 3 + 1];
          const dataCount = rsBlock[i * 3 + 2];
          for (let j = 0; j < count; j += 1) {
            list.push(qrRSBlock(totalCount, dataCount));
          }
        }
        return list;
      };
      return _this;
    })();
    qrBitBuffer = function() {
      const _buffer = [];
      let _length = 0;
      const _this = {};
      _this.getBuffer = function() {
        return _buffer;
      };
      _this.getAt = function(index) {
        const bufIndex = Math.floor(index / 8);
        return (_buffer[bufIndex] >>> 7 - index % 8 & 1) == 1;
      };
      _this.put = function(num, length) {
        for (let i = 0; i < length; i += 1) {
          _this.putBit((num >>> length - i - 1 & 1) == 1);
        }
      };
      _this.getLengthInBits = function() {
        return _length;
      };
      _this.putBit = function(bit) {
        const bufIndex = Math.floor(_length / 8);
        if (_buffer.length <= bufIndex) {
          _buffer.push(0);
        }
        if (bit) {
          _buffer[bufIndex] |= 128 >>> _length % 8;
        }
        _length += 1;
      };
      return _this;
    };
    qrNumber = function(data) {
      const _mode = QRMode.MODE_NUMBER;
      const _data = data;
      const _this = {};
      _this.getMode = function() {
        return _mode;
      };
      _this.getLength = function(buffer) {
        return _data.length;
      };
      _this.write = function(buffer) {
        const data2 = _data;
        let i = 0;
        while (i + 2 < data2.length) {
          buffer.put(strToNum(data2.substring(i, i + 3)), 10);
          i += 3;
        }
        if (i < data2.length) {
          if (data2.length - i == 1) {
            buffer.put(strToNum(data2.substring(i, i + 1)), 4);
          } else if (data2.length - i == 2) {
            buffer.put(strToNum(data2.substring(i, i + 2)), 7);
          }
        }
      };
      const strToNum = function(s) {
        let num = 0;
        for (let i = 0; i < s.length; i += 1) {
          num = num * 10 + chatToNum(s.charAt(i));
        }
        return num;
      };
      const chatToNum = function(c) {
        if ("0" <= c && c <= "9") {
          return c.charCodeAt(0) - "0".charCodeAt(0);
        }
        throw "illegal char :" + c;
      };
      return _this;
    };
    qrAlphaNum = function(data) {
      const _mode = QRMode.MODE_ALPHA_NUM;
      const _data = data;
      const _this = {};
      _this.getMode = function() {
        return _mode;
      };
      _this.getLength = function(buffer) {
        return _data.length;
      };
      _this.write = function(buffer) {
        const s = _data;
        let i = 0;
        while (i + 1 < s.length) {
          buffer.put(
            getCode(s.charAt(i)) * 45 + getCode(s.charAt(i + 1)),
            11
          );
          i += 2;
        }
        if (i < s.length) {
          buffer.put(getCode(s.charAt(i)), 6);
        }
      };
      const getCode = function(c) {
        if ("0" <= c && c <= "9") {
          return c.charCodeAt(0) - "0".charCodeAt(0);
        } else if ("A" <= c && c <= "Z") {
          return c.charCodeAt(0) - "A".charCodeAt(0) + 10;
        } else {
          switch (c) {
            case " ":
              return 36;
            case "$":
              return 37;
            case "%":
              return 38;
            case "*":
              return 39;
            case "+":
              return 40;
            case "-":
              return 41;
            case ".":
              return 42;
            case "/":
              return 43;
            case ":":
              return 44;
            default:
              throw "illegal char :" + c;
          }
        }
      };
      return _this;
    };
    qr8BitByte = function(data) {
      const _mode = QRMode.MODE_8BIT_BYTE;
      const _data = data;
      const _bytes = qrcode.stringToBytes(data);
      const _this = {};
      _this.getMode = function() {
        return _mode;
      };
      _this.getLength = function(buffer) {
        return _bytes.length;
      };
      _this.write = function(buffer) {
        for (let i = 0; i < _bytes.length; i += 1) {
          buffer.put(_bytes[i], 8);
        }
      };
      return _this;
    };
    qrKanji = function(data) {
      const _mode = QRMode.MODE_KANJI;
      const _data = data;
      const stringToBytes2 = qrcode.stringToBytes;
      !(function(c, code) {
        const test = stringToBytes2(c);
        if (test.length != 2 || (test[0] << 8 | test[1]) != code) {
          throw "sjis not supported.";
        }
      })("\u53CB", 38726);
      const _bytes = stringToBytes2(data);
      const _this = {};
      _this.getMode = function() {
        return _mode;
      };
      _this.getLength = function(buffer) {
        return ~~(_bytes.length / 2);
      };
      _this.write = function(buffer) {
        const data2 = _bytes;
        let i = 0;
        while (i + 1 < data2.length) {
          let c = (255 & data2[i]) << 8 | 255 & data2[i + 1];
          if (33088 <= c && c <= 40956) {
            c -= 33088;
          } else if (57408 <= c && c <= 60351) {
            c -= 49472;
          } else {
            throw "illegal char at " + (i + 1) + "/" + c;
          }
          c = (c >>> 8 & 255) * 192 + (c & 255);
          buffer.put(c, 13);
          i += 2;
        }
        if (i < data2.length) {
          throw "illegal char at " + (i + 1);
        }
      };
      return _this;
    };
    byteArrayOutputStream = function() {
      const _bytes = [];
      const _this = {};
      _this.writeByte = function(b) {
        _bytes.push(b & 255);
      };
      _this.writeShort = function(i) {
        _this.writeByte(i);
        _this.writeByte(i >>> 8);
      };
      _this.writeBytes = function(b, off, len) {
        off = off || 0;
        len = len || b.length;
        for (let i = 0; i < len; i += 1) {
          _this.writeByte(b[i + off]);
        }
      };
      _this.writeString = function(s) {
        for (let i = 0; i < s.length; i += 1) {
          _this.writeByte(s.charCodeAt(i));
        }
      };
      _this.toByteArray = function() {
        return _bytes;
      };
      _this.toString = function() {
        let s = "";
        s += "[";
        for (let i = 0; i < _bytes.length; i += 1) {
          if (i > 0) {
            s += ",";
          }
          s += _bytes[i];
        }
        s += "]";
        return s;
      };
      return _this;
    };
    base64EncodeOutputStream = function() {
      let _buffer = 0;
      let _buflen = 0;
      let _length = 0;
      let _base64 = "";
      const _this = {};
      const writeEncoded = function(b) {
        _base64 += String.fromCharCode(encode(b & 63));
      };
      const encode = function(n) {
        if (n < 0) {
          throw "n:" + n;
        } else if (n < 26) {
          return 65 + n;
        } else if (n < 52) {
          return 97 + (n - 26);
        } else if (n < 62) {
          return 48 + (n - 52);
        } else if (n == 62) {
          return 43;
        } else if (n == 63) {
          return 47;
        } else {
          throw "n:" + n;
        }
      };
      _this.writeByte = function(n) {
        _buffer = _buffer << 8 | n & 255;
        _buflen += 8;
        _length += 1;
        while (_buflen >= 6) {
          writeEncoded(_buffer >>> _buflen - 6);
          _buflen -= 6;
        }
      };
      _this.flush = function() {
        if (_buflen > 0) {
          writeEncoded(_buffer << 6 - _buflen);
          _buffer = 0;
          _buflen = 0;
        }
        if (_length % 3 != 0) {
          const padlen = 3 - _length % 3;
          for (let i = 0; i < padlen; i += 1) {
            _base64 += "=";
          }
        }
      };
      _this.toString = function() {
        return _base64;
      };
      return _this;
    };
    base64DecodeInputStream = function(str) {
      const _str = str;
      let _pos = 0;
      let _buffer = 0;
      let _buflen = 0;
      const _this = {};
      _this.read = function() {
        while (_buflen < 8) {
          if (_pos >= _str.length) {
            if (_buflen == 0) {
              return -1;
            }
            throw "unexpected end of file./" + _buflen;
          }
          const c = _str.charAt(_pos);
          _pos += 1;
          if (c == "=") {
            _buflen = 0;
            return -1;
          } else if (c.match(/^\s$/)) {
            continue;
          }
          _buffer = _buffer << 6 | decode(c.charCodeAt(0));
          _buflen += 6;
        }
        const n = _buffer >>> _buflen - 8 & 255;
        _buflen -= 8;
        return n;
      };
      const decode = function(c) {
        if (65 <= c && c <= 90) {
          return c - 65;
        } else if (97 <= c && c <= 122) {
          return c - 97 + 26;
        } else if (48 <= c && c <= 57) {
          return c - 48 + 52;
        } else if (c == 43) {
          return 62;
        } else if (c == 47) {
          return 63;
        } else {
          throw "c:" + c;
        }
      };
      return _this;
    };
    gifImage = function(width, height) {
      const _width = width;
      const _height = height;
      const _data = new Array(width * height);
      const _this = {};
      _this.setPixel = function(x, y, pixel) {
        _data[y * _width + x] = pixel;
      };
      _this.write = function(out) {
        out.writeString("GIF87a");
        out.writeShort(_width);
        out.writeShort(_height);
        out.writeByte(128);
        out.writeByte(0);
        out.writeByte(0);
        out.writeByte(0);
        out.writeByte(0);
        out.writeByte(0);
        out.writeByte(255);
        out.writeByte(255);
        out.writeByte(255);
        out.writeString(",");
        out.writeShort(0);
        out.writeShort(0);
        out.writeShort(_width);
        out.writeShort(_height);
        out.writeByte(0);
        const lzwMinCodeSize = 2;
        const raster = getLZWRaster(lzwMinCodeSize);
        out.writeByte(lzwMinCodeSize);
        let offset = 0;
        while (raster.length - offset > 255) {
          out.writeByte(255);
          out.writeBytes(raster, offset, 255);
          offset += 255;
        }
        out.writeByte(raster.length - offset);
        out.writeBytes(raster, offset, raster.length - offset);
        out.writeByte(0);
        out.writeString(";");
      };
      const bitOutputStream = function(out) {
        const _out = out;
        let _bitLength = 0;
        let _bitBuffer = 0;
        const _this2 = {};
        _this2.write = function(data, length) {
          if (data >>> length != 0) {
            throw "length over";
          }
          while (_bitLength + length >= 8) {
            _out.writeByte(255 & (data << _bitLength | _bitBuffer));
            length -= 8 - _bitLength;
            data >>>= 8 - _bitLength;
            _bitBuffer = 0;
            _bitLength = 0;
          }
          _bitBuffer = data << _bitLength | _bitBuffer;
          _bitLength = _bitLength + length;
        };
        _this2.flush = function() {
          if (_bitLength > 0) {
            _out.writeByte(_bitBuffer);
          }
        };
        return _this2;
      };
      const getLZWRaster = function(lzwMinCodeSize) {
        const clearCode = 1 << lzwMinCodeSize;
        const endCode = (1 << lzwMinCodeSize) + 1;
        let bitLength = lzwMinCodeSize + 1;
        const table2 = lzwTable();
        for (let i = 0; i < clearCode; i += 1) {
          table2.add(String.fromCharCode(i));
        }
        table2.add(String.fromCharCode(clearCode));
        table2.add(String.fromCharCode(endCode));
        const byteOut = byteArrayOutputStream();
        const bitOut = bitOutputStream(byteOut);
        bitOut.write(clearCode, bitLength);
        let dataIndex = 0;
        let s = String.fromCharCode(_data[dataIndex]);
        dataIndex += 1;
        while (dataIndex < _data.length) {
          const c = String.fromCharCode(_data[dataIndex]);
          dataIndex += 1;
          if (table2.contains(s + c)) {
            s = s + c;
          } else {
            bitOut.write(table2.indexOf(s), bitLength);
            if (table2.size() < 4095) {
              if (table2.size() == 1 << bitLength) {
                bitLength += 1;
              }
              table2.add(s + c);
            }
            s = c;
          }
        }
        bitOut.write(table2.indexOf(s), bitLength);
        bitOut.write(endCode, bitLength);
        bitOut.flush();
        return byteOut.toByteArray();
      };
      const lzwTable = function() {
        const _map = {};
        let _size = 0;
        const _this2 = {};
        _this2.add = function(key) {
          if (_this2.contains(key)) {
            throw "dup key:" + key;
          }
          _map[key] = _size;
          _size += 1;
        };
        _this2.size = function() {
          return _size;
        };
        _this2.indexOf = function(key) {
          return _map[key];
        };
        _this2.contains = function(key) {
          return typeof _map[key] != "undefined";
        };
        return _this2;
      };
      return _this;
    };
    createDataURL = function(width, height, getPixel) {
      const gif = gifImage(width, height);
      for (let y = 0; y < height; y += 1) {
        for (let x = 0; x < width; x += 1) {
          gif.setPixel(x, y, getPixel(x, y));
        }
      }
      const b = byteArrayOutputStream();
      gif.write(b);
      const base64 = base64EncodeOutputStream();
      const bytes = b.toByteArray();
      for (let i = 0; i < bytes.length; i += 1) {
        base64.writeByte(bytes[i]);
      }
      base64.flush();
      return "data:image/gif;base64," + base64;
    };
    qrcode_default = qrcode;
    stringToBytes = qrcode.stringToBytes;
  }
});

// public/buy.js
function putInBag(tag, keep = true) {
  bag = keep ? [.../* @__PURE__ */ new Set([...bag, tag])] : bag.filter((t) => t !== tag);
  store("bag", bag);
}
function bagPage(d) {
  const list = pieces(d), gone = bag.filter((t) => !list.some((p) => p.tag === t));
  for (const t of gone) putInBag(t, false);
  const lost = gone.length > 0 && html`<p class="notice" role="status">${gone.length === 1 ? "One piece has" : `${gone.length} pieces have`} just been sold or taken off the website, so we removed ${gone.length === 1 ? "it" : "them"} from your bag.</p>`;
  if (!d.sell || !list.length) return html`<section><h1>Your bag</h1>${lost}<p>Your bag is empty. <a href="#/jewellery">See all jewellery</a></p></section>`;
  return html`<section class="buying"><div><h1>Your bag</h1>${lost}<ul class="lines">${list.map((p) => html`<li><a href="#/item/${p.tag}">${thumb(p)}</a><div><a href="#/item/${p.tag}"><b>${p.name}</b></a><span>${p.purity}, ${gm(p.gross_mg)}${p.size && html`, ${p.size.toLowerCase()}`}</span><button type="button" class="plain" data-unbag="${p.tag}">Remove</button></div><strong>${rs(p.price.total)}</strong></li>`)}</ul></div>
    <aside><h2>Summary</h2>${sums(totals(d, list))}<a class="go" href="#/checkout">Go to checkout</a><p class="note">Each piece is one of a kind. It is kept for you once you place the order.</p></aside></section>`;
}
function checkoutPage(d, demo) {
  const list = pieces(d);
  if (!d.sell || !list.length) return bagPage(d);
  const t = totals(d, list), s = d.sell, big = s.bank && t.total > 1e7, pan = t.total > s.panLimit;
  return html`<section><h1>Checkout</h1>${demo && html`<p class="notice"><b>This is a sample shop.</b> You can try the whole order, but no real money is taken and nothing is delivered. Please use made-up details.</p>`}
    <form id="checkout" class="buying" autocomplete="on"><div>
      <fieldset><legend>Your details</legend><div class="fields"><label>Full name<input id="c-name" name="name" required maxlength="120" autocomplete="name"></label><label>Phone<input id="c-phone" name="phone" type="tel" required autocomplete="tel"></label>
        ${pan && html`<label>PAN<input id="c-pan" name="pan" required maxlength="10" placeholder="ABCDE1234F" autocapitalize="characters" autocomplete="off"><small>Needed on jewellery bills above ${rs(s.panLimit)}.</small></label>`}</div></fieldset>
      <fieldset><legend>How would you like to get it?</legend>${s.deliver && radio("delivery", "ship", true, "Deliver to my address", s.deliver)}${radio("delivery", "pickup", !s.deliver, "Collect from the shop", d.shop.address)}
        ${s.deliver && html`<div class="fields" id="ship"><label class="wide">Address<input id="c-address" name="address" required maxlength="250" autocomplete="street-address"></label><label>City<input id="c-city" name="city" required maxlength="80" autocomplete="address-level2"></label><label>PIN code<input id="c-pin" name="pincode" required inputmode="numeric" pattern="[1-9][0-9]{5}" title="6 digits" maxlength="6" autocomplete="postal-code"></label>
          <label>State<select id="c-state" name="state">${Object.entries(STATES).sort((a, b) => a[1].localeCompare(b[1])).map(([k, v]) => html`<option value="${k}" ${k === s.state ? raw("selected") : ""}>${v}</option>`)}</select></label></div>`}</fieldset>
      <fieldset><legend>How would you like to pay?</legend>${s.upi && radio("pay_method", "upi", !big, "UPI", "Google Pay, PhonePe, Paytm or any UPI app. Your bank may limit how much you can send in one payment.")}${s.bank && radio("pay_method", "bank", big || !s.upi, "Bank transfer", "NEFT, RTGS or IMPS. Best for larger amounts.")}
        <div id="at-shop" hidden>${radio("pay_method", "shop", false, "Pay at the shop", "Pay when you collect your order.")}</div></fieldset>
      <label>Note for the shop (optional)<textarea id="c-note" name="note" rows="2" maxlength="500"></textarea></label></div>
    <aside><h2>Your order</h2><ul class="lines small">${list.map((p) => html`<li>${thumb(p)}<div><b>${p.name}</b><span>${rs(p.price.total)}</span></div></li>`)}</ul><div id="c-sums"></div><p class="error" role="alert"></p><button class="go">Place order</button><p class="note">${demo ? "No real payment is taken." : "You will see how to pay on the next page."} The price is fixed once you place the order.</p></aside></form></section>`;
}
function mountCheckout(d, api2) {
  const f = $("#checkout");
  if (!f) return;
  const list = pieces(d), value = (n) => new FormData(f).get(n);
  let t;
  const update = () => {
    const ship = value("delivery") === "ship", box = $("#ship"), shop = $("#at-shop");
    if (box) {
      box.hidden = !ship;
      box.querySelectorAll("input, select").forEach((x) => {
        x.disabled = !ship;
      });
    }
    shop.hidden = ship;
    const pay = $("input", shop);
    pay.disabled = ship;
    if (!value("pay_method")) f.querySelector("[name=pay_method]:not(:disabled)")?.click();
    t = totals(d, list, ship ? value("state") : d.sell.state);
    $("#c-sums").innerHTML = sums(t, ship ? "Included" : "");
  };
  f.onchange = update;
  update();
  f.onsubmit = async (e) => {
    e.preventDefault();
    const btn = $("button.go", f), err = $(".error", f);
    btn.disabled = true;
    err.textContent = "";
    try {
      const { key } = await api2("POST", "/checkout", { ...Object.fromEntries(new FormData(f)), tags: list.map((p) => p.tag), expected_total: t.total });
      mine = [key, ...mine].slice(0, 20);
      store("my-orders", mine);
      bag = [];
      store("bag", bag);
      location.hash = `#/order/${key}`;
    } catch (x) {
      err.textContent = x.message;
      btn.disabled = false;
    }
  };
}
function orderPage(o, d, demo) {
  if (!o) return html`<section><h1>Your orders</h1>${mine.length ? html`<ul class="plainlist">${mine.map((k, n) => html`<li><a href="#/order/${k}">${n === 0 ? "Your latest order" : `Earlier order ${n}`}</a></li>`)}</ul>` : html`<p>Orders you place in this browser are kept here. To ask about any other order, call ${d.shop.phone}.</p>`}</section>`;
  if (o.missing) return html`<section><h1>We could not find that order</h1><p>${demo ? "The sample shop starts again each time the page is reloaded, so earlier test orders are gone." : "Check the link, or call the shop."} <a href="#/jewellery">See all jewellery</a></p></section>`;
  const line = o.status === "cancelled" ? "This order was cancelled. If you have paid, the shop will contact you about your refund." : o.status === "done" ? "This order is complete. Thank you." : o.status === "sent" ? o.delivery === "ship" ? "Your order is on its way." : "Your order is ready to collect. Please bring your order number." : o.pay_status === "paid" || o.status === "billed" ? "Your payment is confirmed and we are preparing your order." : o.pay_method === "shop" ? "We are keeping your pieces ready. Pay when you collect them." : o.pay_status === "told" ? "Thank you. We are checking your payment and will update this page." : "Your pieces are kept for you. Please pay to complete the order.";
  return html`<section><h1>Order ${o.number}</h1><p class="lead-line" role="status">${o.status === "billed" && o.pay_method === "shop" ? "Your order is billed and being prepared." : line}</p>${o.status !== "cancelled" && html`<ol class="steps">${steps(o)}</ol>`}${o.tracking && html`<p>Sent with <b>${o.tracking}</b></p>`}</section>
    ${o.pay && o.pay_status === "waiting" && payBox(o, d, demo)}
    <section class="buying"><div><h2>What you ordered</h2><ul class="lines">${o.items.map((i) => html`<li>${thumb(i)}<div><b>${i.name}</b><span>${i.purity}, ${gm(i.gross_mg)}, item ${i.tag}</span></div></li>`)}</ul></div>
      <aside><h2>Details</h2><table><tr><th scope="row">Placed on</th><td>${day(o.date)}</td></tr><tr><th scope="row">Name</th><td>${o.name}</td></tr><tr><th scope="row">${o.delivery === "ship" ? "Deliver to" : "Collect from"}</th><td class="pre">${o.delivery === "ship" ? `${o.address}
${STATES[o.state]}` : d.shop.address}</td></tr>${o.pay_ref && html`<tr><th scope="row">Payment</th><td>${o.pay_ref}</td></tr>`}<tr><th scope="row">Total with GST</th><td><b>${rs(o.total)}</b></td></tr></table>
      <p class="note">Keep this page's link to follow your order. Anyone with the link can see it. Questions? Call ${d.shop.phone}.</p></aside></section>`;
}
function mountOrder(key, api2, again) {
  const f = $("#paid");
  if (f) f.onsubmit = async (e) => {
    e.preventDefault();
    try {
      await api2("POST", `/myorder/${key}/paid`, Object.fromEntries(new FormData(f)));
      await again();
    } catch (x) {
      $(".error", f).textContent = x.message;
    }
  };
}
var load, store, bag, mine, inBag, pieces, bagCount, totals, sums, thumb, radio, steps, payBox;
var init_buy = __esm({
  "public/buy.js"() {
    init_calc();
    init_qrcode();
    init_states();
    init_ui();
    load = (k) => {
      try {
        return JSON.parse(localStorage.getItem(k)) ?? [];
      } catch {
        return [];
      }
    };
    store = (k, v) => {
      try {
        localStorage.setItem(k, JSON.stringify(v));
      } catch {
      }
    };
    bag = load("bag");
    mine = load("my-orders");
    inBag = (tag) => bag.includes(tag);
    pieces = (d) => bag.map((t) => d.products.find((p) => p.tag === t && p.buy)).filter(Boolean);
    bagCount = (d) => pieces(d).length;
    totals = (d, list, state2 = d.sell.state) => billTotals({ lines: list.map((p) => p.price), gstBp: d.sell.gst_bp, makingGstBp: d.sell.making_gst_bp, interstate: state2 !== d.sell.state });
    sums = (t, ship) => html`<table class="sums"><tr><th scope="row">Pieces, before GST</th><td>${rs(t.subtotal)}</td></tr><tr><th scope="row">GST</th><td>${rs(t.cgst + t.sgst + t.igst)}</td></tr>${t.roundOff !== 0 && html`<tr><th scope="row">Rounding</th><td>${rs(t.roundOff)}</td></tr>`}
  ${ship && html`<tr><th scope="row">Delivery</th><td>${ship}</td></tr>`}<tr class="tot"><th scope="row">Total</th><td>${rs(t.total)}</td></tr></table>`;
    thumb = (p) => p.photo ? html`<img src="${p.photo}" alt="" width="96" height="96">` : html`<span class="nophoto"></span>`;
    radio = (name, v, on, t, x) => html`<label class="pick"><input type="radio" name="${name}" value="${v}" ${on ? raw("checked") : ""}><span><b>${t}</b><small>${x}</small></span></label>`;
    steps = (o) => {
      const ship = o.delivery === "ship", at = { new: o.pay_status === "paid" ? 1 : 0, billed: 2, sent: 3, done: 4 }[o.status];
      return ["Order placed", o.pay_method === "shop" ? "Being prepared" : "Payment confirmed", "Billed and packed", ship ? "Sent" : "Ready to collect", ship ? "Delivered" : "Collected"].map((l, n) => html`<li ${n <= at ? raw('class="on"') : ""} ${n === at ? raw('aria-current="step"') : ""}>${l}</li>`);
    };
    payBox = (o, d, demo) => {
      const num = o.number, name = d.shop.name;
      const how = o.pay.upi ? (() => {
        const link = `upi://pay?pa=${encodeURIComponent(o.pay.upi)}&pn=${encodeURIComponent(name)}&am=${(o.total / 100).toFixed(2)}&cu=INR&tn=${num}`;
        if (demo) return html`<p>A real shop shows its UPI QR code here, with the amount already filled in.</p>`;
        const qr = qrcode_default(0, "M");
        qr.addData(link);
        qr.make();
        return html`<div class="qr"><img src="${qr.createDataURL(6, 24)}" alt="QR code to pay ${rs(o.total)} by UPI" width="220" height="220"><div><p>Scan this with any UPI app, or pay to <b>${o.pay.upi}</b>.</p><p><a class="alt" href="${link}">Open my UPI app</a></p></div></div>`;
      })() : html`${demo ? html`<p>A real shop shows its bank account here. These details are made up.</p>` : ""}<p class="bank">${o.pay.bank}</p><p>Write <b>${num}</b> in the remarks.</p>`;
      return html`<section class="pay"><h2>Pay ${rs(o.total)}${o.pay.upi ? " by UPI" : " by bank transfer"}</h2>${demo && html`<p class="notice"><b>Do not send any money.</b> This is a sample shop. Press the button below to act as if you had paid.</p>`}${how}
    <form id="paid"><label>Payment reference<input id="p-ref" name="ref" required maxlength="40" value="${demo ? "DEMO-123456" : ""}"><small>${o.pay.upi ? "The UTR or UPI reference number" : "The UTR number"} shown after you pay.</small></label><p class="error" role="alert"></p><button class="go">I have paid</button></form></section>`;
    };
  }
});

// public/spin.js
function mountSpin(box) {
  const el = $(".spin", box), turn2 = $(".turn", el), bar = $("#spin-at", el), play = $("#spin-play", el), img = new Image();
  let at = 0, timer = 0, from = null;
  const show = (n) => {
    at = (n % FRAMES + FRAMES) % FRAMES;
    const f = Math.round(at) % FRAMES;
    turn2.style.backgroundPosition = `${f % ACROSS / (ACROSS - 1) * 100}% ${Math.floor(f / ACROSS) / (DOWN - 1) * 100}%`;
    bar.value = f;
  };
  const stop = () => {
    clearInterval(timer);
    timer = 0;
    play.textContent = "Play";
  };
  const start2 = () => {
    stop();
    play.textContent = "Pause";
    timer = setInterval(() => el.isConnected ? show(at + 1) : clearInterval(timer), 110);
  };
  img.onload = () => {
    if (!el.isConnected) return;
    turn2.style.backgroundImage = `url("${img.src}")`;
    $(".wait", el).remove();
    $(".ctl", el).hidden = false;
    el.classList.add("ready");
    show(0);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) stop();
    else start2();
  };
  img.onerror = () => {
    $(".wait", el).textContent = "The 360\xB0 view could not load.";
  };
  img.src = el.dataset.src;
  play.onclick = () => timer ? stop() : start2();
  bar.oninput = () => {
    stop();
    show(+bar.value);
  };
  turn2.onpointerdown = (e) => {
    stop();
    from = { x: e.clientX, at };
    turn2.setPointerCapture(e.pointerId);
  };
  turn2.onpointermove = (e) => {
    if (from) show(from.at + (e.clientX - from.x) / turn2.clientWidth * FRAMES);
  };
  turn2.onpointerup = turn2.onpointercancel = () => {
    from = null;
  };
}
var FRAMES, ACROSS, DOWN, spinView;
var init_spin = __esm({
  "public/spin.js"() {
    init_ui();
    FRAMES = 24;
    ACROSS = 6;
    DOWN = 4;
    spinView = (src, name) => html`<div class="spin" data-src="${src}"><div class="turn" role="img" aria-label="${name}, turning view"></div><p class="wait">Loading the 360° view…</p>
  <div class="ctl" hidden><button type="button" id="spin-play">Pause</button><input type="range" id="spin-at" min="0" max="${FRAMES - 1}" value="0" aria-label="Turn the piece"><span>Drag to turn</span></div></div>`;
  }
});

// public/shop.js
function toggleSaved(tag) {
  kept = isSaved(tag) ? kept.filter((t) => t !== tag) : [...kept, tag];
  try {
    localStorage.setItem("saved-pieces", JSON.stringify(kept));
  } catch {
  }
}
function home(d) {
  const cats = uniq(d.products.map((p) => p.category)).map((c) => {
    const all2 = d.products.filter((p) => p.category === c);
    return { c, n: all2.length, p: all2.find((p) => p.photo) ?? all2[0] };
  });
  const has = (o) => d.products.some((p) => p.occasion === o), daily = d.products.filter((p) => p.occasion === "Daily wear");
  const bands = BANDS.filter(([, , a, b]) => d.products.some((p) => p.price && p.price.total >= a && p.price.total < b)), promises = promisesOf(d);
  if (!d.products.length) return html`<section><h1>New pieces are on their way</h1><p>Nothing is on the website yet. Please call or visit the shop.</p></section>`;
  return html`<div class="banners"><a class="lead" href="#/jewellery?${has("Wedding") ? "occasion=Wedding" : ""}"><img src="hero-necklace.jpg" alt="Gold necklace set with rubies, emeralds, diamonds and pearls" width="1920" height="1080"><span><h1>For the wedding season</h1><u>${has("Wedding") ? "Shop wedding jewellery" : "Shop all jewellery"}</u></span></a>
      <a href="${kindUrl("Ring")}"><img src="banner-rings.jpg" alt="Three gold rings with diamond, emerald and ruby" width="1400" height="900"><span><b>Rings</b><u>Shop rings</u></span></a>
      <a href="#/guide/oldgold"><img src="banner-wedding.jpg" alt="Gold bangles beside a mangalsutra" width="1400" height="900"><span><b>Bring your old gold</b><u>See what it is worth</u></span></a></div>
    <section><h2>Shop by category</h2><ul class="cats">${cats.map(({ c, n, p }) => html`<li><a href="${kindUrl(c)}"><span class="pic">${picture(p)}</span><b>${plural(c)}</b><span>${n} ${n === 1 ? "design" : "designs"}</span></a></li>`)}</ul></section>
    <section><div class="head"><h2>New in the shop</h2><a href="#/jewellery">See all ${d.products.length}</a></div>${grid(d.products.slice(0, 8))}</section>
    <section class="budget"><h2>Shop by budget</h2><p>${bands.map(([k, label]) => html`<a href="#/jewellery?price=${k}">${label}</a>`)}</p></section>
    ${daily.length > 1 && html`<section><div class="head"><h2>For every day</h2><a href="#/jewellery?occasion=Daily+wear">See all</a></div><div class="pair">${daily.slice(0, 2).map((p) => html`<a href="#/item/${p.tag}"><span class="pic"><img src="${p.photo2 || p.photo}" alt="${p.name}" width="760" height="760" loading="lazy"></span><b>${p.name}</b><span>${p.price && rs(p.price.total)}</span></a>`)}</div></section>`}
    ${promises.length > 0 && html`<section><h2>Buying from us</h2><dl class="promises">${promises.map(([t, x]) => html`<div><dt>${t}</dt><dd>${x}</dd></div>`)}</dl></section>`}
    <section class="visit"><div><h2>See it in person</h2><p>Save the pieces you like and tell us when you are coming. We will keep them ready.</p><p><a class="go" href="#/saved">Ask to visit</a></p></div><div><b>${d.shop.name}</b><p>${d.shop.address}</p>${d.shop.hours && html`<p>${d.shop.hours}</p>`}<p>${callLink(d)}</p><p>${mapLink(d)}</p></div></section>`;
}
function filtered(products, q) {
  const words2 = (q.get("q") ?? "").toLowerCase().split(/\s+/).filter(Boolean), band = BANDS.find((b) => b[0] === q.get("price"));
  return products.filter((p) => FILTERS.every(([k, , of]) => !q.get(k) || of(p).includes(q.get(k))) && (!band || p.price && p.price.total >= band[2] && p.price.total < band[3]) && words2.every((w) => [p.tag, p.name, p.category, p.purity, p.colour, p.description, p.occasion, ...mainStones(p), plural(p.category)].join(" ").toLowerCase().includes(w))).sort((SORTS.find((s) => s[0] === q.get("sort")) ?? SORTS[0])[2]);
}
function all(d, q) {
  return html`<section class="list"><h1>${title(q)}</h1><form id="filters" class="filters"><input type="hidden" name="q" id="f-q" value="${q.get("q")}">${FILTERS.map(([k, label, of, show]) => {
    const vals = uniq(d.products.flatMap(of));
    return vals.length > 1 && select(k, label, vals.map((v) => [v, show(v)]), q.get(k), "Any");
  })}
    ${select("price", "Price", BANDS.map(([k, l]) => [k, l]), q.get("price"), "Any")}${select("sort", "Order", SORTS.map(([k, l]) => [k, l]), q.get("sort") ?? "")}<button type="reset">Clear</button></form><div id="results">${results(d, q)}</div></section>`;
}
function mountAll(d) {
  const f = $("#filters");
  const update = () => {
    const q = new URLSearchParams([...new FormData(f)].filter(([, v]) => v));
    history.replaceState(null, "", `#/jewellery${q.size ? `?${q}` : ""}`);
    $("main h1").textContent = title(q);
    const here = `#/jewellery${q.get("category") ? `?category=${encodeURIComponent(q.get("category"))}` : ""}`;
    document.querySelectorAll("header nav a").forEach((x) => {
      if (x.getAttribute("href") === here) x.setAttribute("aria-current", "page");
      else x.removeAttribute("aria-current");
    });
    $("#results").innerHTML = results(d, q);
  };
  f.oninput = update;
  f.onsubmit = (e) => e.preventDefault();
  f.onreset = (e) => {
    e.preventDefault();
    for (const el of f.elements) if (el.name) el.value = "";
    update();
  };
}
function item(d, state2, p) {
  if (!p) return html`<section><h1>This piece is not available</h1><p>It may have been sold. <a href="#/jewellery">See what is in the shop now</a>.</p></section>`;
  const views = [p.photo, p.photo2, p.photo3, p.photo4].filter(Boolean);
  const c = p.price, pur = purity(p.purity), carats = p.stones.reduce((t, s) => t + s.carat, 0), promises = promisesOf(d);
  const local = d.shop.phone.replace(/[^\d+]/g, "").replace(/^(\+91|0)(?=\d{10}$)/, "");
  const like = d.products.filter((x) => x !== p).map((x) => [x, (x.category === p.category) * 3 + mainStones(x).filter((s) => mainStones(p).includes(s)).length + (x.occasion === p.occasion)]).sort((a, b) => b[1] - a[1]).slice(0, 4).map((x) => x[0]);
  return html`<section class="item"><p class="crumb"><a href="#/website">Home</a> / <a href="${kindUrl(p.category)}">${plural(p.category)}</a> / ${p.name}</p>
    <div class="shots"><div class="pic" id="main-shot">${stage(p)}</div>${views.length + !!p.spin > 1 && html`<div class="thumbs">${views.map((src, n) => html`<button type="button" data-shot="${src}" aria-label="Photo ${n + 1} of ${views.length}" aria-pressed="${n === 0}"><img src="${src}" alt="" width="90" height="90"></button>`)}${p.spin && html`<button type="button" class="t360" data-spin="${p.spin}" aria-pressed="false">${p.photo && html`<img src="${p.photo}" alt="" width="90" height="90">`}<b>360°</b></button>`}</div>`}</div>
    <div class="about"><h1>${p.name}</h1><p class="brief">${metalName(p)}${p.stones.length > 0 && html` with ${listed(mainStones(p)).toLowerCase()}`}</p>
      <p class="price"><strong>${c ? rs(c.total) : "Ask for price"}</strong>${c && html`<span>Includes GST</span>`}</p>
      <dl class="quick"><div><dt>Weight</dt><dd>${gm(p.gross_mg)}</dd></div>${p.size && html`<div><dt>Size</dt><dd>${p.size.replace(/^(Ring|Bangle) size /, "")}${/^(Ring|Bangle)/.test(p.size) && html` <a href="#/guide/size">Size guide</a>`}</dd></div>`}<div><dt>Item number</dt><dd>${p.tag}</dd></div></dl>
      <div class="act">${state2.user && html`<a class="go" href="#/bill?tag=${p.tag}">Add to a bill</a>`}${p.buy && html`<button type="button" class="${state2.user ? "alt" : "go"}" data-buy="${p.tag}">Buy now</button><button type="button" class="alt" data-bag="${p.tag}">${inBag(p.tag) ? "In your bag" : "Add to bag"}</button>`}<button type="button" class="${state2.user || p.buy ? "alt" : "go"}" data-visit="${p.tag}">${p.buy ? "See it in the shop" : "Ask to see it in the shop"}</button><button type="button" class="alt" data-save="${p.tag}" data-words aria-pressed="${isSaved(p.tag)}">${isSaved(p.tag) ? "Saved" : "Save"}</button></div>
      ${p.buy && html`<p class="note">${d.sell.deliver || "Order online and collect from the shop."}</p>`}<p class="contact">${d.shop.phone && html`Questions? Call ${callLink(d)}`}${/^[6-9]\d{9}$/.test(local) && html` or <a href="https://wa.me/91${local}?text=${encodeURIComponent(`Hello, I would like to know more about ${p.name} (${p.tag}).`)}">message on WhatsApp</a>`}</p>
      ${p.description && html`<p class="desc">${p.description}</p>`}
      ${c && html`<details open><summary>Price breakup</summary>${priceTable(p)}<p class="note">Gold rate of ${day(d.rates[p.purity].date)}. ${p.buy ? "Order online to keep this price." : "The bill uses the rate on the day you buy."}</p></details>`}
      ${promises.length > 0 && html`<details><summary>Exchange, hallmark and care</summary><dl class="promises">${promises.map(([t, x]) => html`<div><dt>${t}</dt><dd>${x}</dd></div>`)}</dl></details>`}</div></section>
    <section class="facts"><div><h2>Stones</h2>${p.stones.length ? html`<div class="scroll"><table class="stones"><thead><tr><th>Stone</th><th>Shape</th><th>Number</th><th>Weight</th><th>Quality</th></tr></thead><tbody>${p.stones.map((s) => html`<tr><td>${s.type}</td><td>${s.shape || "\u2013"}</td><td>${s.count || "\u2013"}</td><td>${s.carat ? ct(s.carat) : "\u2013"}</td><td>${s.quality || "\u2013"}</td></tr>`)}</tbody></table></div>
        ${carats > 0 && html`<p class="note">${ct(carats)} in total, which is ${gm(p.stone_mg)}.</p>`}` : html`<p>Plain metal, with no stones.</p>`}</div>
      <div><h2>Metal and details</h2>${rows([["Metal", metalName(p)], ["Purity", `${pur.fineness} parts in 1,000`], ["Gross weight", gm(p.gross_mg)], ["Stone weight", p.stone_mg ? gm(p.stone_mg) : ""], ["Net metal weight", gm(p.gross_mg - p.stone_mg)], ["Size", p.size], ["Occasion", p.occasion], ["Made for", p.audience], ["Hallmark number (HUID)", p.huid]])}</div></section>
    ${like.length > 0 && html`<section><h2>You may also like</h2>${grid(like)}</section>`}`;
}
function savedPage(d) {
  const list = kept.map((t) => d.products.find((p) => p.tag === t)).filter(Boolean);
  return html`<section><h1>Saved pieces</h1>${list.length ? grid(list) : html`<p>You have not saved anything yet. Use the heart on any piece to keep it here. <a href="#/jewellery">See all jewellery</a></p>`}</section>
    <section class="visit"><div><h2>Ask to visit</h2><p>${list.length ? `We will keep ${list.length === 1 ? "this piece" : `these ${list.length} pieces`} ready for you.` : "Tell us when you are coming and what you are looking for."}</p>
      <form id="visit" autocomplete="on"><label>Your name<input id="v-name" name="name" required maxlength="80" autocomplete="name"></label><label>Phone<input id="v-phone" name="phone" type="tel" required autocomplete="tel"></label><label>Date<input id="v-date" name="visit_date" type="date" required min="${d.today}"></label>
      <label class="wide">Anything else? (optional)<textarea id="v-note" name="note" rows="3" maxlength="500"></textarea></label><p class="error wide" role="alert"></p><button class="go">Send request</button></form></div>
      <div><b>${d.shop.name}</b><p>${d.shop.address}</p>${d.shop.hours && html`<p>${d.shop.hours}</p>`}<p>${callLink(d)}</p><p>${mapLink(d)}</p></div></section>`;
}
function mountSaved(d, api2) {
  const f = $("#visit");
  f.onsubmit = async (e) => {
    e.preventDefault();
    const btn = $("button", f), err = $(".error", f);
    btn.disabled = true;
    err.textContent = "";
    try {
      const b = Object.fromEntries(new FormData(f));
      await api2("POST", "/visits", { ...b, tags: kept.filter((t) => d.products.some((p) => p.tag === t)) });
      f.outerHTML = html`<p class="sent" role="status">Request sent. We will expect you on ${day(b.visit_date)} and call you if we need to change anything.</p>`;
    } catch (x) {
      err.textContent = x.message;
      btn.disabled = false;
    }
  };
}
function guide(d, id) {
  const golds = PURITIES.filter((p) => p.metal === "Gold" && d.rates[p.code]);
  const eg = d.products.find((p) => p.price?.stone > 0) ?? d.products.find((p) => p.price);
  const page = {
    size: ["Ring and bangle sizes", html`<div class="two"><div><h2>Rings</h2><p>Measure straight across the inside of a ring that fits you.</p><label class="tool">Inside width in millimetres<input id="g-ring" inputmode="decimal" placeholder="16.6"></label><p class="answer" id="g-ring-out" role="status"></p>
        <table class="stones"><thead><tr><th>Ring size</th><th>Inside width</th><th>Inside edge</th></tr></thead><tbody>${RINGS.map((n) => html`<tr><td>${n}</td><td>${mm((n + 40) / Math.PI)}</td><td>${mm(n + 40)}</td></tr>`)}</tbody></table></div>
      <div><h2>Bangles</h2><p>Measure across the inside of a bangle you can slip over your hand.</p><table class="stones"><thead><tr><th>Bangle size</th><th>Inside width</th></tr></thead><tbody>${BANGLES.map((n) => html`<tr><td>2.${n}</td><td>${mm((2 + n / 16) * 25.4)}</td></tr>`)}</tbody></table><p class="note">Between two sizes? Choose the larger one, or come in and try both.</p></div></div>`],
    oldgold: ["What your old gold is worth", html`<div class="two"><div><p>Enter the weight and purity to see its value at the latest rate.</p><form id="g-old"><label>Weight in grams<input id="g-weight" inputmode="decimal" value="10"></label><label>Purity<select id="g-purity">${golds.map((p) => html`<option ${p.code === "22K" ? raw("selected") : ""}>${p.code}</option>`)}</select></label></form><p class="answer" id="g-old-out" role="status"></p>
        <p class="note">This is the most it could be worth. The shop tests the purity, removes stones and allows for melting loss, so the final value is usually lower.</p></div><div><h2>How exchange works</h2><ol><li>Bring the gold with its old bill, if you have it.</li><li>We weigh it and test its purity.</li><li>Its value comes off the bill for your new piece.</li></ol><p class="note">GST is charged on the full price of the new piece.</p><p><a class="go" href="#/saved">Ask to visit</a></p></div></div>`],
    price: ["How we price", html`<div class="two"><div><p>Every price has the same four parts.</p><dl class="promises"><div><dt>Metal</dt><dd>The net weight of gold plus wastage, at the latest rate for its purity.</dd></div><div><dt>Making charge</dt><dd>The goldsmith's work.</dd></div><div><dt>Stones</dt><dd>The value of the diamonds, gemstones and pearls.</dd></div><div><dt>GST</dt><dd>Tax on the three parts above.</dd></div></dl></div>${eg ? html`<div><h2><a href="#/item/${eg.tag}">${eg.name}</a></h2>${priceTable(eg)}</div>` : ""}</div>`],
    care: ["Jewellery care", html`<div class="two"><dl class="promises"><div><dt>Put it on last</dt><dd>Perfume, lotion and hairspray dull gold and can damage pearls.</dd></div><div><dt>Take it off first</dt><dd>Remove it before swimming, cleaning or exercise.</dd></div><div><dt>Clean it gently</dt><dd>Use lukewarm water, a drop of mild soap and a soft brush, then dry it with a soft cloth.</dd></div></dl><dl class="promises"><div><dt>Pearls and emeralds</dt><dd>Wipe them with a damp cloth only. Do not soak them or use an ultrasonic cleaner.</dd></div><div><dt>Store pieces apart</dt><dd>Diamonds scratch gold and other stones, so keep each piece in its own pouch.</dd></div><div><dt>Check the settings</dt><dd>If a stone moves when you touch it, stop wearing the piece and bring it in.</dd></div></dl></div>`]
  };
  const [t, body] = page[id] ?? page.size, now = page[id] ? id : "size";
  return { title: t, body: html`<section class="guide"><p class="tabs">${[["size", "Sizes"], ["oldgold", "Old gold"], ["price", "Pricing"], ["care", "Care"]].map(([k, l]) => html`<a href="#/guide/${k}" ${k === now ? raw('aria-current="page"') : ""}>${l}</a>`)}</p><h1>${t}</h1>${body}</section>` };
}
function mountGuide(d) {
  const ring = $("#g-ring"), old = $("#g-old");
  if (ring) ring.oninput = () => {
    const w = parseDecimal(ring.value, 2) / 100, n = Math.ceil(w * Math.PI - 40 - 0.3);
    $("#g-ring-out").textContent = !ring.value.trim() ? "" : n >= 1 && n <= 40 ? `Ring size ${n}` : "That does not look like a ring width. Most are between 14 and 22 mm.";
  };
  if (old) {
    const show = () => {
      const g = parseDecimal($("#g-weight").value, 3), r = d.rates[$("#g-purity").value];
      $("#g-old-out").textContent = g > 0 && r ? `Up to ${rs(Math.round(metalValue(g, r.rate) / 100) * 100)}` : "Enter the weight in grams.";
    };
    old.oninput = show;
    old.onsubmit = (e) => e.preventDefault();
    show();
  }
}
function showWebsite(name, id, q, d, state2, api2) {
  const BUY = { bag: ["Your bag", () => bagPage(d)], checkout: ["Checkout", () => checkoutPage(d, state2.demo)], order: ["Your order", () => orderPage(d.order, d, state2.demo)] }[name];
  const p = name === "item" && d.products.find((x) => x.tag === id), g = name === "guide" && guide(d, id);
  const body = BUY ? BUY[1]() : name === "website" ? home(d) : name === "jewellery" ? all(d, q) : name === "saved" ? savedPage(d) : g ? g.body : item(d, state2, p);
  const app2 = $("#app");
  app2.innerHTML = frame(d, state2, body, name === "jewellery" ? q.get("q") ? null : q.get("category") ?? "" : p?.category, q.get("q") ?? "");
  document.title = `${BUY ? BUY[0] : name === "website" ? "Gold and diamond jewellery" : p ? p.name : g ? g.title : name === "saved" ? "Saved pieces" : name === "item" ? "Not available" : title(q)} | ${d.shop.name}`;
  if (name === "jewellery") mountAll(d);
  if (name === "saved") mountSaved(d, api2);
  if (g) mountGuide(d);
  if (name === "checkout") mountCheckout(d, api2);
  if (name === "order") mountOrder(id, api2, async () => showWebsite(name, id, q, { ...d, order: await api2("GET", `/myorder/${id}`) }, state2, api2));
  $("#search").onsubmit = (e) => {
    e.preventDefault();
    const text2 = $("#site-q").value.trim();
    location.hash = text2 ? `#/jewellery?q=${encodeURIComponent(text2)}` : "#/jewellery";
  };
  app2.onclick = (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.save) {
      toggleSaved(b.dataset.save);
      if (name === "saved") return showWebsite(name, id, q, d, state2, api2);
      document.querySelectorAll(`[data-save="${CSS.escape(b.dataset.save)}"]`).forEach((x) => {
        x.setAttribute("aria-pressed", isSaved(b.dataset.save));
        if ("words" in x.dataset) x.textContent = isSaved(b.dataset.save) ? "Saved" : "Save";
      });
      $("#saved-n").textContent = kept.filter((t) => d.products.some((x) => x.tag === t)).length;
    }
    if (b.dataset.visit) {
      if (!isSaved(b.dataset.visit)) toggleSaved(b.dataset.visit);
      location.hash = "#/saved";
    }
    if (b.dataset.buy) {
      putInBag(b.dataset.buy);
      location.hash = "#/checkout";
    }
    if (b.dataset.bag) {
      if (inBag(b.dataset.bag)) location.hash = "#/bag";
      putInBag(b.dataset.bag);
      b.textContent = "In your bag. View bag";
      $("#bag-n").textContent = bagCount(d);
    }
    if (b.dataset.unbag) {
      putInBag(b.dataset.unbag, false);
      return showWebsite(name, id, q, d, state2, api2);
    }
    if (b.dataset.shot || b.dataset.spin) {
      const box = $("#main-shot");
      box.innerHTML = b.dataset.spin ? spinView(b.dataset.spin, p.name) : stage(p, b.dataset.shot);
      if (b.dataset.spin) mountSpin(box);
      document.querySelectorAll(".thumbs button").forEach((x) => x.setAttribute("aria-pressed", b.dataset.spin ? "spin" in x.dataset : x === b));
    }
  };
  scrollTo(0, 0);
}
var SHOP_PAGES, PLURAL, plural, metalName, uniq, LAKH, BANDS, mainStones, listed, kindUrl, heartIcon, bagIcon, kept, isSaved, saveButton, picture, card, grid, promisesOf, callLink, mapLink, frame, FILTERS, SORTS, select, results, title, stage, rows, priceTable, RINGS, BANGLES, mm;
var init_shop = __esm({
  "public/shop.js"() {
    init_calc();
    init_buy();
    init_spin();
    init_ui();
    SHOP_PAGES = ["website", "jewellery", "item", "saved", "guide", "bag", "checkout", "order"];
    PLURAL = { Ring: "Rings", Chain: "Chains", Necklace: "Necklaces", Bangle: "Bangles", Bracelet: "Bracelets", Pendant: "Pendants", Anklet: "Anklets", Coin: "Coins", "Nose pin": "Nose pins" };
    plural = (c) => PLURAL[c] ?? c;
    metalName = (p) => purity(p.purity).metal === "Silver" ? "Silver 925" : `${p.purity} ${p.colour ? p.colour.toLowerCase() : "gold"}`;
    uniq = (list) => [...new Set(list.filter(Boolean))];
    LAKH = 1e7;
    BANDS = [["0-5", "Under \u20B950,000", 0, LAKH / 2], ["5-10", "\u20B950,000 to \u20B91 lakh", LAKH / 2, LAKH], ["10-20", "\u20B91 lakh to \u20B92 lakh", LAKH, 2 * LAKH], ["20", "Above \u20B92 lakh", 2 * LAKH, Infinity]];
    mainStones = (p) => uniq(p.stones.map((s) => s.type));
    listed = (a) => a.length < 2 ? a.join("") : `${a.slice(0, -1).join(", ")} and ${a.at(-1)}`;
    kindUrl = (c) => `#/jewellery?category=${encodeURIComponent(c)}`;
    heartIcon = raw('<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 20.5C6 16 3 12.7 3 9a4.8 4.8 0 0 1 9-2.3A4.8 4.8 0 0 1 21 9c0 3.7-3 7-9 11.500z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>');
    bagIcon = raw('<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M5 8h14l1 13H4L5 8Zm4 0V6.500a3 3 0 0 1 6 0V8" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>');
    kept = [];
    try {
      kept = JSON.parse(localStorage.getItem("saved-pieces")) ?? [];
    } catch {
    }
    isSaved = (tag) => kept.includes(tag);
    saveButton = (p) => html`<button type="button" class="heart" data-save="${p.tag}" aria-pressed="${isSaved(p.tag)}" aria-label="Save ${p.name}">${heartIcon}</button>`;
    picture = (p, eager) => p.photo ? html`<img src="${p.photo}" alt="${p.name}" width="760" height="760" ${eager ? "" : raw('loading="lazy"')}>` : html`<span class="nophoto">Photo coming soon</span>`;
    card = (p) => html`<li class="card"><a href="#/item/${p.tag}"><span class="pic">${picture(p)}${p.photo2 && html`<img class="alt-view" src="${p.photo2}" alt="" width="760" height="760" loading="lazy">`}</span>
  <strong>${p.price ? rs(p.price.total) : "Ask for price"}</strong><b>${p.name}</b><span>${metalName(p)}, ${gm(p.gross_mg)}</span></a>${saveButton(p)}</li>`;
    grid = (list) => html`<ul class="products">${list.map(card)}</ul>`;
    promisesOf = (d) => d.shop.promises.split("\n").map((l) => /^\s*([^:]{1,60}):\s*(.+)$/.exec(l)).filter(Boolean).map((m) => [m[1], m[2]]);
    callLink = (d) => d.shop.phone && html`<a href="tel:${d.shop.phone.replace(/[^\d+]/g, "")}">${d.shop.phone}</a>`;
    mapLink = (d) => d.shop.address && html`<a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${d.shop.name}, ${d.shop.address}`)}">Open in Google Maps</a>`;
    frame = (d, state2, body, current, q) => {
      const cats = uniq(d.products.map((p) => p.category)), shown = ["24K", "22K", "18K"].filter((k) => d.rates[k]);
      const saved = kept.filter((t) => d.products.some((p) => p.tag === t)).length;
      return html`<header><div class="strip"><p>${shown.length > 0 && html`Gold per gram${d.rates[shown[0]].date === d.today ? " today" : `, ${day(d.rates[shown[0]].date)}`}: ${shown.map((k) => html`<span>${k} <b>${rs(d.rates[k].rate)}</b></span>`)}`}</p><p class="links"><a href="#/guide/oldgold">Old gold value</a><a href="#/guide/size">Size guide</a><a href="#/saved">Visit the shop</a></p></div>
    <div class="bar"><a class="name" href="#/website">${d.shop.name}</a><form id="search" role="search"><input type="search" name="q" id="site-q" value="${q}" placeholder="Search rings, ruby, 22K" aria-label="Search jewellery"><button>Search</button></form>
      <p class="mine"><a class="saved" href="#/saved">${heartIcon}<span>Saved <b id="saved-n">${saved}</b></span></a>${d.sell && html`<a class="saved" href="#/bag">${bagIcon}<span>Bag <b id="bag-n">${bagCount(d)}</b></span></a>`}</p></div>
    <nav aria-label="Jewellery"><a href="#/jewellery" ${current === "" ? raw('aria-current="page"') : ""}>All jewellery</a>${cats.map((c) => html`<a href="${kindUrl(c)}" ${current === c ? raw('aria-current="page"') : ""}>${plural(c)}</a>`)}</nav></header>
    <main>${body}</main>
    <footer><div class="cols"><div><h2>${d.shop.name}</h2><p>${d.shop.address}</p>${d.shop.hours && html`<p>${d.shop.hours}</p>`}<p>${callLink(d)}</p><p>${mapLink(d)}</p></div>
      <div><h3>Jewellery</h3>${cats.map((c) => html`<a href="${kindUrl(c)}">${plural(c)}</a>`)}</div>
      <div><h3>Help</h3>${d.sell && html`<a href="#/order">Your orders</a>`}<a href="#/guide/size">Ring and bangle sizes</a><a href="#/guide/oldgold">Old gold value</a><a href="#/guide/price">How we price</a><a href="#/guide/care">Jewellery care</a><a href="#/saved">Ask to visit</a></div></div>
      <p class="fine">Prices include GST and follow the latest gold rate saved by the shop. ${d.sell ? "Online orders keep the price you saw when you ordered." : "The bill uses the rate on the day you buy."}${state2.demo && " This is a sample shop: the pieces, prices, promises and contact details are examples, and no real payment is taken."} <a href="#/home">${state2.user ? "Back to billing" : "Staff sign-in"}</a></p></footer>`;
    };
    FILTERS = [
      ["category", "Type", (p) => [p.category], plural],
      ["metal", "Metal", (p) => [p.purity], (v) => purity(v).metal === "Silver" ? "Silver 925" : `${v} gold`],
      ["stone", "Stone", (p) => p.stones.length ? mainStones(p) : ["No stones"], (v) => v],
      ["occasion", "Occasion", (p) => [p.occasion], (v) => v],
      ["audience", "For", (p) => [p.audience], (v) => v]
    ];
    SORTS = [["", "Newest first", (a, b) => b.tag.slice(1) - a.tag.slice(1)], ["low", "Price, low to high", (a, b) => (a.price?.total ?? Infinity) - (b.price?.total ?? Infinity)], ["high", "Price, high to low", (a, b) => (b.price?.total ?? 0) - (a.price?.total ?? 0)], ["light", "Weight, light to heavy", (a, b) => a.gross_mg - b.gross_mg]];
    select = (name, label, options2, value, any) => html`<label>${label}<select name="${name}" id="f-${name}">${any && html`<option value="">${any}</option>`}${options2.map(([v, l]) => html`<option value="${v}" ${v === value ? raw("selected") : ""}>${l}</option>`)}</select></label>`;
    results = (d, q) => {
      const list = filtered(d.products, q);
      return html`<p class="count" role="status">${list.length} ${list.length === 1 ? "piece" : "pieces"}</p>${list.length ? grid(list) : html`<p class="none">No piece matches all of these. Clear a filter to see more.</p>`}`;
    };
    title = (q) => q.get("q") ? `Results for \u201C${q.get("q")}\u201D` : q.get("category") ? plural(q.get("category")) : q.get("occasion") ? `${q.get("occasion")} jewellery` : "All jewellery";
    stage = (p, src = p.photo) => html`${picture({ ...p, photo: src }, true)}${p.spin && html`<button type="button" class="see360" data-spin="${p.spin}">See it in 360°</button>`}`;
    rows = (list) => html`<table>${list.filter(([, v]) => v).map(([k, v]) => html`<tr><th scope="row">${k}</th><td>${v}</td></tr>`)}</table>`;
    priceTable = (p) => {
      const c = p.price;
      return html`<table class="sums"><tr><th scope="row">Metal<small>${gm(c.charged_mg)}${p.wastage_bp > 0 && ` with ${pc(p.wastage_bp)} wastage`}, at ${rs(c.rate)}</small></th><td>${rs(c.metal)}</td></tr>
  <tr><th scope="row">Making charge</th><td>${rs(c.making)}</td></tr>${c.stone > 0 && html`<tr><th scope="row">Stones</th><td>${rs(c.stone)}</td></tr>`}<tr><th scope="row">GST</th><td>${rs(c.gst)}</td></tr>${c.round !== 0 && html`<tr><th scope="row">Rounding</th><td>${rs(c.round)}</td></tr>`}
  <tr class="tot"><th scope="row">Total</th><td>${rs(c.total)}</td></tr></table>`;
    };
    RINGS = [6, 8, 10, 12, 14, 16, 18, 20, 22, 24];
    BANGLES = [2, 4, 6, 8, 10];
    mm = (n) => `${n.toFixed(1)} mm`;
  }
});

// public/app.js
var app_exports = {};
async function api(method, path, body) {
  let r;
  try {
    r = await fetch(`/api${path}`, { method, ...method !== "GET" && { headers: { "Content-Type": "application/json" }, body: JSON.stringify(body ?? {}) } });
  } catch {
    throw new Error("Cannot reach the app. Check that its window is still open.");
  }
  const data = await r.json();
  if (r.status === 401 && app.user) {
    await start();
    throw new Error("Your session ended. Please sign in again.");
  }
  if (!r.ok) throw new Error(data.error);
  return data;
}
function toast(msg) {
  $(".toast")?.remove();
  const t = Object.assign(document.createElement("div"), { className: "toast", textContent: msg });
  t.setAttribute("role", "status");
  document.body.append(t);
  setTimeout(() => t.remove(), 3500);
}
function onSubmit(form, save) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const btn = $("button.main", form), err = $(".error", form);
    btn.disabled = true;
    err.textContent = "";
    try {
      await save(formData(form));
    } catch (x) {
      err.textContent = x.message;
    } finally {
      btn.disabled = false;
    }
  });
}
function dialog(title2, fields, button, save, setup) {
  const d = document.createElement("dialog");
  d.innerHTML = html`<form><h2>${title2}</h2><div class="grid">${fields}</div><p class="error" role="alert"></p>
    <div class="foot"><button type="button" data-close>Close</button><button class="main">${button}</button></div></form>`;
  document.body.append(d);
  d.addEventListener("close", () => d.remove());
  $("[data-close]", d).onclick = () => d.close();
  onSubmit($("form", d), async (b) => {
    await save(b);
    d.close();
  });
  setup?.(d);
  d.showModal();
}
function customerPicker(el, onPick) {
  el.innerHTML = html`<div class="pick"><label>Customer<input type="search" placeholder="Type a name or phone number" autocomplete="off"></label><ul hidden></ul></div>`;
  const input = $("input", el), ul = $("ul", el);
  let n = 0;
  const show = async () => {
    const mine2 = ++n, found = (await get("/customers", { q: input.value })).slice(0, 8);
    if (mine2 !== n || !ul.isConnected) return;
    ul.innerHTML = html`${found.map((c) => html`<li><button type="button" data-id="${c.id}">${c.name}, ${c.phone}</button></li>`)}<li><button type="button" class="new"><b>Add new customer</b></button></li>`;
    ul.hidden = false;
    ul.onclick = async (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      ul.hidden = true;
      if (b.dataset.id) return onPick(await get(`/customers/${b.dataset.id}`));
      const typed = input.value.trim();
      editCustomer(null, async (id) => onPick(await get(`/customers/${id}`)));
      if (typed) $(`dialog [name=${/^[\d+ ]+$/.test(typed) ? "phone" : "name"}]`).value = typed;
    };
  };
  input.oninput = show;
  input.onfocus = show;
  el.onfocusout = (e) => {
    if (!el.contains(e.relatedTarget)) setTimeout(() => {
      ul.hidden = true;
    }, 150);
  };
}
async function shrink(file) {
  const bmp = await createImageBitmap(file).catch(() => {
    throw new Error("That file could not be opened as a picture. Use a JPG, PNG or WebP photo.");
  });
  const k = Math.min(1, 1200 / Math.max(bmp.width, bmp.height)), c = Object.assign(document.createElement("canvas"), { width: Math.round(bmp.width * k), height: Math.round(bmp.height * k) });
  const x = c.getContext("2d");
  x.fillStyle = "#fff";
  x.fillRect(0, 0, c.width, c.height);
  x.drawImage(bmp, 0, 0, c.width, c.height);
  return c.toDataURL("image/jpeg", 0.85);
}
async function joinSpin(files) {
  if (files.length < 8) throw new Error("Choose at least 8 pictures for the 360\xB0 view. 24 looks smoothest.");
  const list = [...files].sort((a, b) => a.name.localeCompare(b.name, void 0, { numeric: true })), size = 440;
  const c = Object.assign(document.createElement("canvas"), { width: size * 6, height: size * 4 }), x = c.getContext("2d");
  for (let n = 0; n < 24; n++) {
    const bmp = await createImageBitmap(list[Math.floor(n * list.length / 24)]).catch(() => {
      throw new Error("One of those files could not be opened as a picture.");
    });
    const side = Math.min(bmp.width, bmp.height);
    x.drawImage(bmp, (bmp.width - side) / 2, (bmp.height - side) / 2, side, side, n % 6 * size, Math.floor(n / 6) * size, size, size);
    bmp.close();
  }
  return c.toDataURL("image/jpeg", 0.8);
}
function itemDialog(title2, i, button, save) {
  const photos = {};
  let box;
  dialog(title2, itemForm(i), button, async (b) => {
    const stones = [...box.querySelectorAll(".row")].map((r) => Object.fromEntries([...r.querySelectorAll("input")].map((x) => [x.name.slice(2), x.value.trim()]))).filter((s) => Object.values(s).some(Boolean));
    await save({ ...Object.fromEntries(Object.entries(b).filter(([k]) => !k.startsWith("s_"))), stones, ...photos, online: !!b.online });
  }, (d) => {
    box = $("#stones", d);
    box.innerHTML = html`<datalist id="stonetypes">${["Diamond", "Ruby", "Emerald", "Sapphire", "Pearl", "Polki", "Kundan", "Black bead", "Cubic zirconia"].map((c) => html`<option value="${c}">`)}</datalist><datalist id="shapes">${["Round", "Oval", "Pear", "Emerald cut", "Marquise", "Cushion", "Princess", "Bead"].map((c) => html`<option value="${c}">`)}</datalist>
      ${(i?.stones ?? []).map(stoneFields)}<button type="button" id="addstone">Add stone</button><p class="small muted" style="margin-top:6px">Leave “Stone weight” blank above to work it out from the carats (1 carat is 0.2 g).</p>`;
    $("#addstone", d).onclick = (e) => {
      e.target.insertAdjacentHTML("beforebegin", stoneFields());
      e.target.previousElementSibling.querySelector("input").focus();
    };
    box.addEventListener("click", (e) => {
      if ("nostone" in e.target.dataset) e.target.closest(".row").remove();
    });
    for (const [key] of PHOTOS) $(`#file-${key}`, d).onchange = async (e) => {
      const err = $(".error", d);
      err.textContent = "";
      if (!e.target.files[0]) return;
      try {
        const img = $(`#shot-${key}`, d);
        img.src = photos[key] = await shrink(e.target.files[0]);
        img.hidden = false;
        $("[name=online]", d).checked = true;
      } catch (x) {
        err.textContent = x.message;
        e.target.value = "";
      }
    };
    $("#file-spin", d).onchange = async (e) => {
      const err = $(".error", d), note = $("#spin-note", d);
      err.textContent = "";
      if (!e.target.files.length) return;
      note.textContent = "Joining the pictures\u2026";
      try {
        photos.spin = await joinSpin(e.target.files);
        note.textContent = `360\xB0 view ready, from ${e.target.files.length} pictures.`;
      } catch (x) {
        note.textContent = "";
        err.textContent = x.message;
        e.target.value = "";
      }
    };
  });
}
async function render() {
  const mine2 = ++turn;
  try {
    const [path, search] = (location.hash.slice(2) || "website").split("?");
    const [name, id] = path.split("/");
    const isShop = SHOP_PAGES.includes(name);
    app = await get("/state");
    if (isShop && app.setUp) {
      const data = await get("/shop");
      if (name === "order" && id) data.order = await get(`/myorder/${id}`).catch(() => ({ missing: true }));
      if (mine2 !== turn) return;
      look("shop");
      return showWebsite(name, id, new URLSearchParams(search), data, app, api);
    }
    look("billing");
    if (!app.user) return signIn();
    if (isShop) return void (location.hash = "#/home");
    const page = Object.hasOwn(pages, name) ? await pages[name](id, new URLSearchParams(search)) : { body: html`<h1>Page not found</h1>` };
    if (mine2 !== turn) return;
    const current = PARENT[name] ?? name;
    $("#app").innerHTML = html`<div class="shell"><aside class="side"><div class="shop">${app.shop.name}</div><nav aria-label="Main">${MENU.filter((m) => !m[2] || owner()).map(([k, label]) => html`<a href="#/${k}" ${k === current ? raw('aria-current="page"') : ""}>${label}${COUNT[k]?.() > 0 && html` <b class="badge">${COUNT[k]()}</b>`}</a>`)}</nav><div class="who"><a href="#/website">See the website</a><br>${app.user.name}<br><button id="out">Sign out</button></div></aside><main>${page.body}</main></div>`;
    document.title = `${$("main h1")?.textContent ?? "Jewellery"} | ${app.shop.name}`;
    $("#out").onclick = async () => {
      await api("POST", "/logout");
      start();
    };
    page.mount?.($("main"));
  } catch (e) {
    if (mine2 !== turn) return;
    const box = html`<h1>This page could not open</h1><p class="error">${e.message}</p>`;
    if ($("main")) $("main").innerHTML = box;
    else $("#app").innerHTML = html`<main>${box}</main>`;
  }
}
function signIn() {
  const first = !app.setUp;
  document.title = first ? "Set up your shop" : "Sign in";
  $("#app").innerHTML = html`<div class="sign ${first ? "" : "in"}"><form><h1>${first ? "Set up your shop" : "Sign in"}</h1>${first && html`<p class="muted">These details print on your bills. You can change them later.</p>`}
    <div class="grid">${first && html`${shopFields()}<label>Your name<input name="owner" required></label>`}<label>Username<input name="username" required autocomplete="username" ${app.demo ? raw('value="owner"') : ""}></label><label>Password<input type="password" name="password" required ${app.demo ? raw('value="demo1234"') : ""} ${first ? raw('minlength="8" autocomplete="new-password"') : raw('autocomplete="current-password"')}>${first && html`<small>At least 8 characters.</small>`}</label></div>
    <p class="error" role="alert"></p><button class="main">${first ? "Create shop" : "Sign in"}</button>${app.demo && html`<p class="small muted" style="margin-top:12px">This is a sample shop, so the login is already filled in.</p>`}${!first && html`<p style="margin-top:12px"><a href="#/website">Back to the website</a></p>`}</form></div>`;
  onSubmit($("form"), async (b) => {
    if (first) await api("POST", "/setup", { shop: b, name: b.owner, username: b.username, password: b.password });
    else await api("POST", "/login", b);
    if (first || SHOP_PAGES.includes(location.hash.slice(2).split(/[/?]/)[0]) || !location.hash) location.hash = "#/home";
    await start();
  });
}
async function start() {
  document.querySelectorAll("dialog").forEach((d) => d.close());
  app = {};
  await render();
}
var options, purityOptions, stateOptions, modes, badge, table, app, owner, get, formData, done, customerFields, editCustomer, rateStrip, invoiceRows, pages, making, PHOTOS, itemForm, stoneFields, ORDER, advanceFields, WEB, webBadge, payBadge, METHOD, shopFields, MENU, COUNT, PARENT, turn, look;
var init_app = __esm({
  "public/app.js"() {
    init_calc();
    init_states();
    init_barcode();
    init_ui();
    init_shop();
    options = (list, value) => list.map(([v, label]) => html`<option value="${v}" ${v === value ? raw("selected") : ""}>${label}</option>`);
    purityOptions = (v = "22K") => options(PURITIES.map((p) => [p.code, p.metal === "Silver" ? "Silver 925" : `${p.code} (${p.fineness})`]), v);
    stateOptions = (v) => options([["", "Choose\u2026"], ...Object.entries(STATES).sort((a, b) => a[1].localeCompare(b[1]))], v ?? "");
    modes = () => options(["Cash", "UPI", "Card", "Bank"].map((m) => [m, m]));
    badge = (label, tone = "") => html`<span class="badge ${tone}">${label}</span>`;
    table = (heads, rows2, empty) => rows2.length ? html`<div class="scroll"><table><thead><tr>${heads.map((h) => h.startsWith("#") ? html`<th class="n">${h.slice(1)}</th>` : html`<th>${h}</th>`)}</tr></thead><tbody>${rows2}</tbody></table></div>` : html`<p class="empty">${empty}</p>`;
    app = {};
    owner = () => app.user.role === "owner";
    get = (path, q) => api("GET", q ? `${path}?${new URLSearchParams(q)}` : path);
    formData = (f) => Object.fromEntries(new FormData(f));
    done = async (msg) => {
      await render();
      toast(msg);
    };
    customerFields = (c = {}) => html`
  <label>Name<input name="name" required value="${c.name}"></label>
  <label>Phone<input name="phone" required inputmode="tel" value="${c.phone}"></label>
  <label>State<select name="state" required>${stateOptions(c.state ?? app.shop.state)}</select></label>
  <label>PAN<input name="pan" maxlength="10" value="${c.pan}"></label>
  <label>GSTIN (business buyers)<input name="gstin" maxlength="15" value="${c.gstin}"></label>
  <label class="wide">Address<textarea name="address" rows="2">${c.address}</textarea></label>`;
    editCustomer = (c, after) => dialog(c ? "Edit customer" : "Add customer", customerFields(c ?? {}), "Save customer", async (b) => {
      const r = await api(c ? "PUT" : "POST", c ? `/customers/${c.id}` : "/customers", b);
      await after(c?.id ?? r.id);
    });
    rateStrip = () => {
      const shown = PURITIES.filter((p) => app.rates[p.code]);
      const stale = shown.some((p) => app.rates[p.code].date !== app.today);
      return html`${(!shown.length || stale) && html`<p class="note">${shown.length ? "Some gold rates have not been updated today." : "No gold rates are saved yet."} Bills need today's rate. ${owner() && html`<a href="#/rates">Set today's rates</a>`}</p>`}
    ${shown.length > 0 && html`<div class="rates"><span class="muted">Rate per gram</span>${shown.map((p) => html`<span>${p.code === "S925" ? "Silver 925" : p.code}<b>${rs(app.rates[p.code].rate)}</b></span>`)}</div>`}`;
    };
    invoiceRows = (list) => list.map((i) => html`<tr><td><a href="#/invoice/${i.id}">${i.number}</a><span class="small muted">${day(i.date)}</span></td><td>${i.customer}<span class="small muted">${i.phone}</span></td>
  <td class="n">${rs(i.total)}</td><td class="n">${i.status === "cancelled" ? badge("Cancelled", "bad") : i.due > 0 ? rs(i.due) : badge("Paid", "good")}</td></tr>`);
    pages = {};
    pages.home = async () => {
      const d = await get("/dashboard");
      const max = Math.max(1, ...(d.days ?? []).map((x) => x.total));
      const orderRows = d.orders.map((o) => html`<tr><td>${o.description}<span class="small muted">${o.customer}</span></td><td>${day(o.due_date)}</td><td>${o.due_date < app.today ? badge("Late", "bad") : o.status === "ready" ? badge("Ready", "good") : badge("Being made")}</td></tr>`);
      return { body: html`<div class="top"><h1>Today, ${day(app.today)}</h1><a class="btn main" href="#/bill">New bill</a></div>${rateStrip()}
    <div class="figures"><div><span class="muted">Sales today</span><strong>${rs(d.today.total)}</strong><span class="small muted">${d.today.bills} bills</span></div>
    ${d.month && html`<div><span class="muted">Sales this month</span><strong>${rs(d.month.total)}</strong><span class="small muted">${d.month.bills} bills</span></div>
      <div><span class="muted">Due from customers</span><strong>${rs(d.due.total)}</strong><span class="small muted">${d.due.bills} bills</span></div>
      <div><span class="muted">Net weight in stock</span><strong>${gm(d.stock.reduce((t, s) => t + s.net_mg, 0))}</strong><span class="small muted">${d.stock.reduce((t, s) => t + s.pieces, 0)} pieces</span></div>`}</div>
    ${d.days && html`<section class="panel"><header><h2>Sales, last 14 days</h2><span class="muted small">Highest day ${rs(max === 1 ? 0 : max)}</span></header><div class="body">
      <div class="chart">${d.days.map((x) => html`<div class="slot" tabindex="0" aria-label="${day(x.date)}: ${rs(x.total)}"><span class="tip">${day(x.date)}: ${rs(x.total)}</span><i style="height:${x.total / max * 85}%"></i></div>`)}</div>
      <div class="axis">${d.days.map((x) => html`<span>${Number(x.date.slice(8))}</span>`)}</div></div></section>`}
    <div class="cols"><section class="panel"><header><h2>Recent bills</h2><a href="#/invoices">All bills</a></header>${table(["Bill", "Customer", "#Total", "#Due"], invoiceRows(d.recent), "Bills you make will show here.")}</section>
    <section class="panel"><header><h2>Orders to deliver</h2><a href="#/orders">All orders</a></header>${table(["Order", "Delivery", "Status"], orderRows, "No open orders.")}</section></div>` };
    };
    pages.rates = async () => {
      const history2 = await get("/rates");
      const dates = [...new Set(history2.map((h) => h.date))];
      const at = (d, p) => history2.find((h) => h.date === d && h.purity === p)?.rate;
      return {
        body: html`<div class="top"><h1>Gold rates</h1></div>
    ${owner() ? html`<form class="panel"><header><h2>Rates for ${day(app.today)}, per gram</h2><button type="button" id="fill">Work out from 24K</button></header><div class="body"><div class="grid">
      ${PURITIES.map((p) => html`<label>${p.code === "S925" ? "Silver 925" : p.code} (₹)<input name="${p.code}" inputmode="decimal" value="${plain(app.rates[p.code]?.rate, 2)}"></label>`)}</div>
      <p class="small muted" style="margin-top:12px">“Work out from 24K” fills the other gold rates by purity. Check them before saving, because many shops add their own margin.</p>
      <p class="error" role="alert"></p><div class="foot"><button class="main">Save today's rates</button></div></div></form>` : rateStrip()}
    <section class="panel"><header><h2>Past rates</h2></header>${table(["Date", ...PURITIES.map((p) => `#${p.code}`)], dates.map((d) => html`<tr><td>${day(d)}</td>${PURITIES.map((p) => html`<td class="n">${at(d, p.code) ? rs(at(d, p.code)) : "\u2013"}</td>`)}</tr>`), "No rates saved yet.")}</section>`,
        mount(el) {
          const f = $("form", el);
          if (!f) return;
          $("#fill").onclick = () => {
            const base = parseDecimal(f.elements["24K"].value, 2);
            if (!base) return void ($(".error", f).textContent = "Enter the 24K rate first.");
            for (const p of PURITIES) if (p.metal === "Gold" && p.code !== "24K") f.elements[p.code].value = Math.round(base * p.fineness / 995 / 100);
          };
          onSubmit(f, async (b) => {
            await api("POST", "/rates", b);
            await done("Today's rates are saved");
          });
        }
      };
    };
    making = (i) => i.making_type === "percent" ? pc(i.making_value) : i.making_type === "fixed" ? `${rs(i.making_value)} fixed` : `${rs(i.making_value)}/g`;
    PHOTOS = [["photo", "Main photo", "The whole piece, square"], ["photo2", "Close-up", "Stones or detail"], ["photo3", "Side view", "From another side"], ["photo4", "One more photo", "Worn, or on a dark cloth"]];
    itemForm = (i = {}) => html`
  <label class="wide">Item name<input name="name" required value="${i.name}" placeholder="Bridal jhumka"></label>
  <label>Category<input name="category" required list="cats" value="${i.category}"><datalist id="cats">${["Ring", "Chain", "Necklace", "Earrings", "Bangle", "Bracelet", "Pendant", "Mangalsutra", "Nose pin", "Anklet", "Coin"].map((c) => html`<option value="${c}">`)}</datalist></label>
  <label>Purity<select name="purity">${purityOptions(i.purity)}</select></label>
  <label>HUID<input name="huid" maxlength="6" value="${i.huid}"></label>
  <label>Gross weight (g)<input name="gross" required inputmode="decimal" value="${plain(i.gross_mg, 3)}"></label>
  <label>Stone weight (g)<input name="stone_weight" inputmode="decimal" value="${plain(i.stone_mg, 3)}"></label>
  <label>Stone value (₹)<input name="stone_value" inputmode="decimal" value="${plain(i.stone_value, 2)}"></label>
  <label>Wastage (%)<input name="wastage" inputmode="decimal" value="${plain(i.wastage_bp, 2)}"></label>
  <label>Making charge type<select name="making_type">${options([["per_gram", "\u20B9 per gram"], ["percent", "% of metal value"], ["fixed", "Fixed \u20B9"]], i.making_type)}</select></label>
  <label>Making charge<input name="making_value" required inputmode="decimal" value="${i.id ? i.making_value / 100 : ""}"></label>
  <label>HSN<input name="hsn" inputmode="numeric" value="${i.hsn ?? "7113"}"></label>
  <label>Supplier<input name="supplier" value="${i.supplier}"></label>
  ${owner() && html`<label>Cost (₹)<input name="cost" inputmode="decimal" value="${plain(i.cost, 2)}"></label>`}
  <h3 class="wide part">Stones</h3><div class="wide" id="stones"></div>
  <h3 class="wide part">Website</h3>
  ${PHOTOS.map(([k, label, tip]) => html`<div class="photo"><img id="shot-${k}" alt="${label}" ${i[k] ? html`src="${i[k]}"` : raw("hidden")}><label>${label}<input type="file" id="file-${k}" accept="image/jpeg,image/png,image/webp"><small>${tip}</small></label></div>`)}
  <div class="wide photo"><label>360° view<input type="file" id="file-spin" accept="image/jpeg,image/png,image/webp" multiple><small id="spin-note">${i.spin ? "This item has a 360\xB0 view. Choose new pictures to replace it." : "Put the piece on a turntable and take 12 to 24 pictures, turning it a little each time. Choose them all together."}</small></label></div>
  <label class="wide">Description<textarea name="description" rows="3" maxlength="1000">${i.description}</textarea></label>
  <label>Metal colour<input name="colour" list="colours" value="${i.colour}"><datalist id="colours">${["Yellow gold", "White gold", "Rose gold"].map((c) => html`<option value="${c}">`)}</datalist></label>
  <label>Size<input name="size" value="${i.size}" placeholder="Ring size 12"></label>
  <label>Occasion<input name="occasion" list="occ" value="${i.occasion}"><datalist id="occ">${["Daily wear", "Wedding", "Party", "Gift"].map((c) => html`<option value="${c}">`)}</datalist></label>
  <label>Made for<input name="audience" list="aud" value="${i.audience}"><datalist id="aud">${["Women", "Men", "Unisex", "Kids"].map((c) => html`<option value="${c}">`)}</datalist></label>
  <label class="wide check"><input type="checkbox" name="online" ${i.online ? raw("checked") : ""}> Show this item on the website</label>`;
    stoneFields = (s = {}) => html`<div class="row"><label>Stone<input name="s_type" list="stonetypes" value="${s.type}"></label><label>Shape<input name="s_shape" list="shapes" value="${s.shape}"></label><label>How many<input name="s_count" inputmode="numeric" value="${s.count || ""}"></label>
  <label>Total carats<input name="s_carat" inputmode="decimal" value="${plain(s.carat, 3)}"></label><label>Quality<input name="s_quality" value="${s.quality}" placeholder="VS, G colour"></label><button type="button" class="link" data-nostone>Remove</button></div>`;
    pages.stock = async (_, q) => {
      const status = q.get("status") ?? "in_stock", search = q.get("q") ?? "";
      const list = await get("/items", { status, q: search });
      const price = (i) => app.rates[i.purity] ? rs(priceItem(i, app.rates[i.purity].rate).amount) : "No rate";
      return {
        body: html`<div class="top"><h1>Stock</h1>${status === "in_stock" && list.length > 0 && html`<a class="btn" href="#/labels?q=${encodeURIComponent(search)}">Print tags</a>`}<button class="main" id="add">Add item</button></div>
    <form class="top" id="find"><label style="flex:1 1 220px">Search<input type="search" name="q" value="${search}" placeholder="Tag, name, category, purity or HUID"></label><label>Show<select name="status">${options([["in_stock", "In stock"], ["sold", "Sold"], ["removed", "Removed"]], status)}</select></label></form>
    <section class="panel">${table(["Tag", "", "Item", "Purity", "#Gross", "#Net", "Making", "HUID", "#Price before GST", ""], list.map((i) => html`<tr><td>${i.tag}</td><td>${i.photo && html`<img class="thumb" src="${i.photo}" alt="" loading="lazy">`}</td><td>${i.name}<span class="small muted">${i.category}${i.removed_reason ? `. ${i.removed_reason}` : ""}</span>${i.stones.length > 0 && html`<span class="small muted">${i.stones.map((s) => s.type).join(", ")}</span>`}${i.held && html`<a class="small" href="#/weborder/${i.held}">Kept for an online order</a>`}${status === "in_stock" && i.online === 1 && !i.held && html`<a class="small" href="#/item/${i.tag}">On website</a>`}</td><td>${i.purity}</td>
      <td class="n">${gm(i.gross_mg)}</td><td class="n">${gm(i.gross_mg - i.stone_mg)}</td><td>${making(i)}${i.wastage_bp > 0 && html`<span class="small muted">${pc(i.wastage_bp)} wastage</span>`}</td><td>${i.huid ?? badge("Missing", "warn")}</td><td class="n">${price(i)}</td>
      <td class="actions">${i.status === "in_stock" && html`<button class="link" data-edit="${i.id}">Edit</button>${owner() && html`<button class="link" data-remove="${i.id}">Remove</button>`}`}</td></tr>`), search ? "Nothing matches that search." : "No items here. Use \u201CAdd item\u201D to put your first piece in stock.")}</section>`,
        mount(el) {
          const go = () => {
            location.hash = `#/stock?${new URLSearchParams(formData($("#find")))}`;
          };
          $("#find").onsubmit = (e) => {
            e.preventDefault();
            go();
          };
          $("#find select").onchange = go;
          $("#add").onclick = () => itemDialog("Add item", void 0, "Add to stock", async (b) => {
            const r = await api("POST", "/items", b);
            await done(`Added with tag ${r.tag}`);
          });
          el.addEventListener("click", (e) => {
            const { edit, remove } = e.target.dataset;
            const i = list.find((x) => x.id === Number(edit ?? remove));
            if (edit) itemDialog(`Edit ${i.tag}`, i, "Save item", async (b) => {
              await api("PUT", `/items/${i.id}`, b);
              await done("Item saved");
            });
            if (remove) dialog(`Remove ${i.tag} from stock`, html`<label class="wide">Reason<input name="reason" required placeholder="Sent for melting"></label>`, "Remove item", async (b) => {
              await api("POST", `/items/${i.id}/remove`, b);
              await done(`${i.tag} removed from stock`);
            });
          });
        }
      };
    };
    pages.labels = async (_, q) => {
      const list = await get("/items", { q: q.get("q") ?? "" });
      return {
        body: html`<div class="top noprint"><h1>Print tags</h1><a class="btn" href="#/stock">Back to stock</a><button class="main" id="print">Print ${list.length} tags</button></div>
    <div class="labels">${list.map((i) => html`<div class="tag"><div class="t"><b>${i.tag}</b> ${i.name}</div>${raw(barcodeSvg(i.tag))}<div class="t">${i.purity} · G ${gm(i.gross_mg)} · N ${gm(i.gross_mg - i.stone_mg)}</div></div>`)}</div>`,
        mount() {
          $("#print").onclick = () => print();
        }
      };
    };
    pages.customers = async (_, q) => {
      const list = await get("/customers", { q: q.get("q") ?? "" });
      return {
        body: html`<div class="top"><h1>Customers</h1><button class="main" id="add">Add customer</button></div>
    <form class="top" id="find"><label style="flex:1">Search<input type="search" name="q" value="${q.get("q")}" placeholder="Name or phone number"></label></form>
    <section class="panel">${table(["Name", "Phone", "State", "PAN", "#Due"], list.map((c) => html`<tr><td><a href="#/customer/${c.id}">${c.name}</a></td><td>${c.phone}</td><td>${STATES[c.state]}</td><td>${c.pan || "\u2013"}</td><td class="n">${c.due > 0 ? rs(c.due) : "\u2013"}</td></tr>`), "No customers found.")}</section>`,
        mount() {
          $("#find").onsubmit = (e) => {
            e.preventDefault();
            location.hash = `#/customers?${new URLSearchParams(formData(e.target))}`;
          };
          $("#add").onclick = () => editCustomer(null, () => done("Customer saved"));
        }
      };
    };
    pages.customer = async (id) => {
      const c = await get(`/customers/${id}`);
      return {
        body: html`<div class="top"><h1>${c.name}</h1><button id="edit">Edit</button><a class="btn main" href="#/bill?customer=${c.id}">New bill</a></div>
    <section class="panel"><div class="body grid"><div><span class="small muted">Phone</span><br>${c.phone}</div><div><span class="small muted">Address</span><br>${c.address || "\u2013"}, ${STATES[c.state]}</div><div><span class="small muted">PAN</span><br>${c.pan || "\u2013"}</div><div><span class="small muted">GSTIN</span><br>${c.gstin || "\u2013"}</div></div></section>
    <section class="panel"><header><h2>Bills</h2></header>${table(["Bill", "Customer", "#Total", "#Due"], invoiceRows(c.invoices), "No bills yet.")}</section>
    <section class="panel"><header><h2>Orders</h2></header>${table(["Order", "Delivery", "Status", "#Advance"], c.orders.map((o) => html`<tr><td>${o.description}</td><td>${day(o.due_date)}</td><td>${ORDER[o.status]}</td><td class="n">${rs(o.advance)}</td></tr>`), "No orders yet.")}</section>`,
        mount() {
          $("#edit").onclick = () => editCustomer(c, () => done("Customer saved"));
        }
      };
    };
    pages.bill = async (_, q) => {
      const bill = { customer: q.get("customer") ? await get(`/customers/${q.get("customer")}`) : null, order: q.get("order") ?? "", items: [], interstate: false };
      const num = (v, places) => {
        const n = parseDecimal(v, places);
        return Number.isNaN(n) ? 0 : n;
      };
      return {
        body: html`<div class="top"><h1>New bill</h1></div>${rateStrip()}<form id="bill" class="bill" autocomplete="off"><div>
      <section class="panel"><div class="body" id="cust"></div></section>
      <section class="panel"><header><h2>Items</h2></header><div class="body"><div class="row"><label>Tag or HUID<input id="tag" placeholder="Scan the tag, or type it and press Enter"></label><button type="button" id="addtag">Add</button></div><p class="error" id="tagerr" role="alert"></p></div><div id="lines"></div></section>
      <section class="panel"><header><h2>Old gold exchange</h2><button type="button" id="addold">Add old gold</button></header><div class="body" id="old"><p class="muted" data-none>None taken on this bill.</p></div></section>
      <section class="panel"><header><h2>Payment</h2><button type="button" id="addpay">Add payment</button></header><div class="body" id="pays"></div></section>
    </div><section class="panel sum"><header><h2>Total</h2></header><div class="body">
      <label>Discount (₹)<input name="discount" inputmode="decimal"></label><label class="check" style="margin:12px 0"><input type="checkbox" id="inter"> Out-of-state sale (IGST)</label>
      <div id="totals"></div><label id="panform" hidden style="margin-top:12px">Form 97 / 60 reference<input name="pan_form"><small>Needed because this customer has no PAN saved.</small></label>
      <p class="error" role="alert"></p><button class="main" style="width:100%;margin-top:14px">Save bill</button></div></section></form>`,
        mount(el) {
          const f = $("#bill");
          const rows2 = (sel) => [...el.querySelectorAll(`${sel} .row`)].map((r) => Object.fromEntries([...r.querySelectorAll("[name]")].map((i) => [i.name, i.value])));
          const calc = () => {
            const lines = bill.items.map((i) => priceItem(i, app.rates[i.purity]?.rate ?? 0));
            const oldGold = rows2("#old").reduce((t, g) => t + oldGoldValue({ weight_mg: num(g.weight, 3), deduction_bp: num(g.deduction, 2), rate: num(g.rate, 2) }), 0);
            const order = bill.customer?.orders.find((o) => String(o.id) === bill.order);
            return { lines, ...billTotals({ lines, discount: num(f.discount.value, 2), oldGold, advance: order?.advance ?? 0, gstBp: app.shop.gst_bp, makingGstBp: app.shop.making_gst_bp, interstate: bill.interstate }) };
          };
          const refresh = () => {
            const t = calc(), paid = rows2("#pays").reduce((s, p) => s + num(p.amount, 2), 0);
            const line = (label, v, cls = "") => html`<tr class="${cls}"><td>${label}</td><td class="n">${rs(v)}</td></tr>`;
            $("#lines").innerHTML = table(["Item", "#Net", "#Rate/g", "#Metal", "#Making", "#Stones", "#Amount"], bill.items.map((i, n) => html`<tr><td>${i.photo && html`<img class="thumb left" src="${i.photo}" alt="">`}${i.name}<span class="small muted">${i.tag}, ${i.purity}${i.wastage_bp ? `, ${pc(i.wastage_bp)} wastage` : ""}</span><button type="button" class="link" style="padding:0" data-drop="${n}">Remove</button></td><td class="n">${gm(t.lines[n].net_mg)}</td><td class="n">${rs(t.lines[n].rate)}</td><td class="n">${rs(t.lines[n].metal)}</td><td class="n">${rs(t.lines[n].making)}</td><td class="n">${rs(t.lines[n].stone)}</td><td class="n">${rs(t.lines[n].amount)}</td></tr>`), "Scan a tag to add the first item.");
            $("#totals").innerHTML = html`<table class="totals"><tbody>${line("Items", t.subtotal)}${t.discount > 0 && line("Discount", -t.discount)}${bill.interstate ? line("IGST", t.igst) : html`${line("CGST", t.cgst)}${line("SGST", t.sgst)}`}${t.roundOff !== 0 && line("Round off", t.roundOff)}
        ${line("Bill total", t.total, "big")}${t.oldGold > 0 && line("Old gold", -t.oldGold)}${t.advance > 0 && line("Order advance", -t.advance)}${paid > 0 && line("Paid now", -paid)}${line("Balance due", t.payable - paid, "big")}</tbody></table>`;
            $("#panform").hidden = !(t.total > app.shop.pan_limit && bill.customer && !bill.customer.pan);
            return t;
          };
          const setCustomer = (c) => {
            bill.customer = c;
            const box = $("#cust");
            if (!c) {
              bill.order = "";
              customerPicker(box, setCustomer);
              return refresh();
            }
            const open = c.orders.filter((o) => ["open", "ready"].includes(o.status));
            if (!open.some((o) => String(o.id) === bill.order)) bill.order = "";
            box.innerHTML = html`<div class="top" style="margin:0"><div style="margin-right:auto"><b>${c.name}</b>, ${c.phone}<span class="small muted" style="display:block">${STATES[c.state]}${c.pan ? `, PAN ${c.pan}` : ""}</span></div><button type="button" id="change">Change</button></div>
        ${open.length > 0 && html`<label style="margin-top:12px">Deliver an order<select id="order">${options([["", "No order"], ...open.map((o) => [String(o.id), `${o.description} (advance ${rs(o.advance)})`])], bill.order)}</select></label>`}`;
            $("#change").onclick = () => setCustomer(null);
            if (open.length) $("#order").onchange = (e) => {
              bill.order = e.target.value;
              refresh();
            };
            bill.interstate = $("#inter").checked = c.state !== app.shop.state;
            refresh();
          };
          const addTag = async () => {
            const input = $("#tag"), err = $("#tagerr"), tag = input.value.trim();
            err.textContent = "";
            if (!tag) return;
            try {
              const i = await get(`/tags/${encodeURIComponent(tag)}`);
              if (bill.items.some((x) => x.id === i.id)) throw new Error(`${i.tag} is already on this bill.`);
              if (app.rates[i.purity]?.date !== app.today) throw new Error(`Today's ${i.purity} rate is not set yet.`);
              bill.items.push(i);
              input.value = "";
              refresh();
            } catch (e) {
              err.textContent = e.message;
            }
            input.focus();
          };
          const drop = html`<button type="button" class="link" data-droprow>Remove</button>`;
          const addRow = (box, inner) => {
            const r = document.createElement("div");
            r.className = "row";
            r.innerHTML = html`${inner}${drop}`;
            box.append(r);
            refresh();
            return r;
          };
          const addPay = () => addRow($("#pays"), html`<label>Paid by<select name="mode">${modes()}</select></label><label>Amount (₹)<input name="amount" inputmode="decimal"></label><label>Reference<input name="ref"></label>`);
          $("#tag").onkeydown = (e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              addTag();
            }
          };
          $("#addtag").onclick = addTag;
          $("#addpay").onclick = addPay;
          $("#addold").onclick = () => {
            $("[data-none]").hidden = true;
            const r = addRow($("#old"), html`<label>Description<input name="description" value="Old gold"></label><label>Purity<select name="purity">${purityOptions()}</select></label><label>Weight (g)<input name="weight" inputmode="decimal"></label><label>Deduction (%)<input name="deduction" inputmode="decimal"></label><label>Rate/g (₹)<input name="rate" inputmode="decimal"></label>`);
            const p = $("[name=purity]", r), fill = () => {
              $("[name=rate]", r).value = plain(app.rates[p.value]?.rate, 2);
              refresh();
            };
            p.onchange = fill;
            fill();
          };
          f.addEventListener("input", refresh);
          $("#inter").onchange = (e) => {
            bill.interstate = e.target.checked;
            refresh();
          };
          f.addEventListener("click", (e) => {
            if (e.target.dataset.drop) {
              bill.items.splice(Number(e.target.dataset.drop), 1);
              refresh();
            }
            if ("droprow" in e.target.dataset) {
              e.target.closest(".row").remove();
              $("[data-none]").hidden = !!$("#old .row");
              refresh();
            }
          });
          f.addEventListener("keydown", (e) => {
            if (e.key === "Enter" && e.target.tagName === "INPUT") e.preventDefault();
          });
          f.addEventListener("submit", async (e) => {
            e.preventDefault();
            const err = $(".sum .error"), btn = $(".sum button.main");
            err.textContent = "";
            btn.disabled = true;
            try {
              if (!bill.customer) throw new Error("Choose a customer first.");
              const r = await api("POST", "/invoices", {
                customer_id: bill.customer.id,
                order_id: bill.order || null,
                items: bill.items.map((i) => i.id),
                interstate: bill.interstate,
                discount: f.discount.value,
                pan_form: f.pan_form.value,
                old_gold: rows2("#old"),
                payments: rows2("#pays").filter((p) => p.amount.trim()),
                expected_total: refresh().total
              });
              location.hash = `#/invoice/${r.id}`;
            } catch (x) {
              err.textContent = x.message;
            } finally {
              btn.disabled = false;
            }
          });
          addPay();
          setCustomer(bill.customer);
          if (q.get("tag")) {
            $("#tag").value = q.get("tag");
            addTag();
          }
        }
      };
    };
    pages.invoices = async (_, q) => {
      const list = await get("/invoices", { q: q.get("q") ?? "", due: q.get("due") ?? "" });
      return {
        body: html`<div class="top"><h1>Bills</h1><a class="btn main" href="#/bill">New bill</a></div>
    <form class="top" id="find"><label style="flex:1 1 220px">Search<input type="search" name="q" value="${q.get("q")}" placeholder="Bill number, customer or phone"></label><label>Show<select name="due">${options([["", "All bills"], ["1", "With money due"]], q.get("due") ?? "")}</select></label></form>
    <section class="panel">${table(["Bill", "Customer", "#Total", "#Due"], invoiceRows(list), "No bills found.")}</section>`,
        mount() {
          const go = () => {
            location.hash = `#/invoices?${new URLSearchParams(formData($("#find")))}`;
          };
          $("#find").onsubmit = (e) => {
            e.preventDefault();
            go();
          };
          $("#find select").onchange = go;
        }
      };
    };
    pages.invoice = async (id) => {
      const i = await get(`/invoices/${id}`), { shop, customer: c } = i;
      const line = (label, v, cls = "") => html`<tr class="${cls}"><td>${label}</td><td class="n">${rs(v)}</td></tr>`;
      const paid = i.payments.reduce((t, p) => t + p.amount, 0);
      const one = shop.gst_bp === shop.making_gst_bp, half = one ? ` ${pc(shop.gst_bp / 2)}` : "";
      return {
        body: html`<div class="top noprint"><h1>Bill ${i.number}</h1>${i.due > 0 && html`<button id="pay">Take payment</button>`}${owner() && i.status === "active" && html`<button class="danger" id="cancel">Cancel bill</button>`}<button class="main" id="print">Print</button></div>
    <article class="paper"><div class="head"><div><h2>${shop.name}</h2><div class="pre small">${shop.address}</div><div class="small">${STATES[shop.state]} (${shop.state})${shop.phone ? `, Phone ${shop.phone}` : ""}</div>${shop.gstin && html`<div class="small">GSTIN ${shop.gstin}</div>`}</div>
      <div style="text-align:right"><b>${shop.gstin ? "Tax invoice" : "Invoice"}</b><div>${i.number}</div><div>${day(i.date)}</div>${i.status === "cancelled" && html`<div class="stamp">Cancelled</div>`}</div></div>
      <div class="parties small"><div><span class="muted">Billed to</span><br><b>${c.name}</b><div class="pre">${c.address}</div>Phone ${c.phone}${c.gstin && html`<br>GSTIN ${c.gstin}`}</div><div style="text-align:right">State ${STATES[c.state]} (${c.state})${c.pan && html`<br>PAN ${c.pan}`}${i.pan_form && html`<br>Form 97 / 60 ref. ${i.pan_form}`}</div></div>
      <div class="scroll"><table class="lines"><thead><tr><th>Item</th><th>HSN</th><th>HUID</th><th class="n">Gross</th><th class="n">Net</th><th class="n">Rate/g</th><th class="n">Metal</th><th class="n">Making</th><th class="n">Stones</th><th class="n">Amount</th></tr></thead><tbody>
      ${i.lines.map((l) => html`<tr><td>${l.name}<span class="small muted">${l.tag}, ${l.purity}${l.charged_mg > l.net_mg ? `, charged on ${gm(l.charged_mg)} with wastage` : ""}</span></td><td>${l.hsn}</td><td>${l.huid ?? "\u2013"}</td><td class="n">${gm(l.gross_mg)}</td><td class="n">${gm(l.net_mg)}</td><td class="n">${rs(l.rate)}</td><td class="n">${rs(l.metal)}</td><td class="n">${rs(l.making)}</td><td class="n">${rs(l.stone)}</td><td class="n">${rs(l.amount)}</td></tr>${l.stones.length > 0 && html`<tr class="set"><td colspan="10" class="muted">Stones: ${l.stones.map(stoneText).join("; ")}</td></tr>`}`)}</tbody></table></div>
      <div class="bottom"><div class="small"><p><b>${rupeesInWords(i.total)}</b></p>
        ${i.oldGoldRows.length > 0 && html`<p style="margin-top:12px" class="muted">Old gold taken</p>${i.oldGoldRows.map((g) => html`<div>${g.description}, ${g.purity}, ${gm(g.weight_mg)}${g.deduction_bp > 0 && ` less ${pc(g.deduction_bp)}`} at ${rs(g.rate)}/g: ${rs(g.value)}</div>`)}`}
        ${i.payments.length > 0 && html`<p style="margin-top:12px" class="muted">Payments</p>${i.payments.map((p) => html`<div>${day(p.date)}, ${p.mode}${p.ref && ` (${p.ref})`}: ${rs(p.amount)}</div>`)}`}
        ${i.cancel_reason && html`<p style="margin-top:12px">Cancelled on ${day(i.cancelled_on)}: ${i.cancel_reason}</p>`}<p class="pre muted" style="margin-top:12px">${shop.terms}</p></div>
      <table class="totals"><tbody>${line("Items", i.subtotal)}${i.discount > 0 && line("Discount", -i.discount)}${line("Taxable value", i.taxable)}${i.interstate ? line(`IGST${one ? ` ${pc(shop.gst_bp)}` : ""}`, i.igst) : html`${line(`CGST${half}`, i.cgst)}${line(`SGST${half}`, i.sgst)}`}${i.round_off !== 0 && line("Round off", i.round_off)}${line("Total", i.total, "big")}
        ${i.old_gold > 0 && line("Old gold", -i.old_gold)}${i.advance > 0 && line("Order advance", -i.advance)}${paid > 0 && line("Paid", -paid)}${i.status === "active" && line("Balance due", i.due, "big")}</tbody></table></div>
      ${!one && html`<p class="small muted">GST: ${pc(shop.gst_bp)} on metal and stones, ${pc(shop.making_gst_bp)} on making charges.</p>`}
      <div class="signs"><span>Customer's signature</span><span>For ${shop.name}</span></div></article>`,
        mount() {
          $("#print").onclick = () => print();
          if ($("#pay")) $("#pay").onclick = () => dialog("Take payment", html`<label>Paid by<select name="mode">${modes()}</select></label><label>Amount (₹)<input name="amount" required inputmode="decimal" value="${plain(i.due, 2)}"></label><label>Reference<input name="ref"></label>`, "Save payment", async (b) => {
            await api("POST", `/invoices/${id}/payments`, b);
            await done("Payment saved");
          });
          if ($("#cancel")) $("#cancel").onclick = () => dialog(`Cancel bill ${i.number}`, html`<p class="wide">The items go back into stock, old gold is marked as returned, and payments on this bill are recorded as refunded. This cannot be undone.</p><label class="wide">Reason<input name="reason" required></label>`, "Cancel this bill", async (b) => {
            await api("POST", `/invoices/${id}/cancel`, b);
            await done("Bill cancelled");
          });
        }
      };
    };
    ORDER = { open: badge("Being made"), ready: badge("Ready", "good"), delivered: badge("Delivered"), cancelled: badge("Cancelled", "bad") };
    advanceFields = html`<label>Paid by<select name="mode">${modes()}</select></label><label>Reference<input name="ref"></label>`;
    pages.orders = async () => {
      const list = await get("/orders");
      return {
        body: html`<div class="top"><h1>Custom orders</h1><button class="main" id="add">New order</button></div><section class="panel">${table(["Order", "Customer", "Delivery", "#Weight", "#Estimate", "#Advance", "Status", ""], list.map((o) => {
          const live = ["open", "ready"].includes(o.status);
          return html`<tr><td>${o.description}<span class="small muted">${o.purity}, taken ${day(o.date)}</span></td><td><a href="#/customer/${o.customer_id}">${o.customer}</a><span class="small muted">${o.phone}</span></td><td>${day(o.due_date)}${live && o.due_date < app.today && html`<br>${badge("Late", "bad")}`}</td><td class="n">${o.weight_mg ? gm(o.weight_mg) : "\u2013"}</td><td class="n">${o.estimate ? rs(o.estimate) : "\u2013"}</td><td class="n">${rs(o.advance)}</td>
      <td>${ORDER[o.status]}${o.invoice_id && html`<br><a class="small" href="#/invoice/${o.invoice_id}">See bill</a>`}</td>
      <td class="actions">${live && html`${o.status === "open" ? html`<button class="link" data-ready="${o.id}">Mark ready</button>` : html`<a href="#/bill?customer=${o.customer_id}&order=${o.id}">Make bill</a>`}<button class="link" data-adv="${o.id}">Add advance</button><button class="link" data-cancel="${o.id}">Cancel</button>`}</td></tr>`;
        }), "No orders yet. Use \u201CNew order\u201D when a customer asks for a piece to be made.")}</section>`,
        mount(el) {
          $("#add").onclick = async () => {
            const people = await get("/customers");
            if (!people.length) return editCustomer(null, () => done("Customer saved. Now add the order."));
            dialog("New order", html`<label class="wide">Customer<select name="customer_id" required>${options([["", "Choose\u2026"], ...people.map((c) => [String(c.id), `${c.name}, ${c.phone}`])])}</select></label>
        <label class="wide">What to make<textarea name="description" required rows="2" placeholder="Temple design necklace, 18 inch"></textarea></label><label>Purity<select name="purity">${purityOptions()}</select></label><label>Weight (g)<input name="weight" inputmode="decimal"></label><label>Delivery date<input type="date" name="due_date" required min="${app.today}"></label>
        <label>Estimate (₹)<input name="estimate" inputmode="decimal"></label><label>Advance (₹)<input name="advance" inputmode="decimal"></label>${advanceFields}`, "Save order", async (b) => {
              await api("POST", "/orders", b);
              await done("Order saved");
            });
          };
          el.addEventListener("click", async (e) => {
            const { ready, adv, cancel } = e.target.dataset;
            if (ready) try {
              await api("POST", `/orders/${ready}/status`, { status: "ready" });
              await done("Order marked ready");
            } catch (x) {
              toast(x.message);
            }
            if (adv) dialog("Add advance", html`<label>Amount (₹)<input name="amount" required inputmode="decimal"></label>${advanceFields}`, "Save advance", async (b) => {
              await api("POST", `/orders/${adv}/advance`, b);
              await done("Advance saved");
            });
            if (cancel) dialog("Cancel this order", html`<p class="wide">Any advance is recorded as refunded to the customer. This cannot be undone.</p>`, "Cancel this order", async () => {
              await api("POST", `/orders/${cancel}/status`, { status: "cancelled" });
              await done("Order cancelled");
            });
          });
        }
      };
    };
    pages.oldgold = async () => {
      const list = await get("/oldgold"), hand = list.filter((g) => g.status === "in_hand");
      return {
        body: html`<div class="top"><h1>Old gold</h1></div><div class="figures"><div><span class="muted">In hand</span><strong>${gm(hand.reduce((t, g) => t + g.weight_mg, 0))}</strong></div><div><span class="muted">Value given for it</span><strong>${rs(hand.reduce((t, g) => t + g.value, 0))}</strong></div></div>
    <section class="panel">${table(["Date", "Description", "Customer", "Bill", "#Weight", "#Value", "Status", ""], list.map((g) => html`<tr><td>${day(g.date)}</td><td>${g.description}<span class="small muted">${g.purity}</span></td><td>${g.customer}</td><td><a href="#/invoice/${g.invoice_id}">${g.number}</a></td><td class="n">${gm(g.weight_mg)}</td><td class="n">${rs(g.value)}</td><td>${{ in_hand: badge("In hand", "good"), melted: badge("Melted"), returned: badge("Returned", "bad") }[g.status]}</td><td class="actions">${owner() && g.status === "in_hand" && html`<button class="link" data-melt="${g.id}">Mark melted</button>`}</td></tr>`), "Old gold taken on bills will show here.")}</section>`,
        mount(el) {
          el.addEventListener("click", (e) => {
            const id = e.target.dataset.melt;
            if (id) dialog("Mark as melted", html`<p class="wide">After this, the bill it came from can no longer be cancelled.</p>`, "Mark melted", async () => {
              await api("POST", `/oldgold/${id}/melt`);
              await done("Marked as melted");
            });
          });
        }
      };
    };
    pages.karigars = async () => {
      const list = await get("/karigars");
      return {
        body: html`<div class="top"><h1>Goldsmiths (karigars)</h1><button class="main" id="add">Add goldsmith</button></div>
    ${list.length ? list.map((k) => html`<section class="panel"><header><h2>${k.name}<span class="small muted" style="font-weight:400"> ${[k.speciality, k.phone].filter(Boolean).join(", ")}</span></h2><button data-issue="${k.id}">Give metal</button><button data-receive="${k.id}">Receive work</button></header>
      <div class="body">Fine gold with them: <b>${gm(k.fine_gold_mg)}</b>${k.fine_silver_mg !== 0 && html`. Fine silver: <b>${gm(k.fine_silver_mg)}</b>`}. Labour so far: <b>${rs(k.labour)}</b></div>
      ${k.entries.length > 0 && table(["Date", "Entry", "Purity", "#Weight", "#Loss allowed", "#Labour", "Note"], k.entries.map((e) => html`<tr><td>${day(e.date)}</td><td>${e.type === "issue" ? "Given" : "Received"}</td><td>${e.purity}</td><td class="n">${gm(e.weight_mg)}</td><td class="n">${e.loss_mg ? gm(e.loss_mg) : "\u2013"}</td><td class="n">${e.labour ? rs(e.labour) : "\u2013"}</td><td>${e.note}</td></tr>`))}</section>`) : html`<section class="panel"><p class="empty">Add a goldsmith to track the metal you give them and the work you get back.</p></section>`}`,
        mount(el) {
          $("#add").onclick = () => dialog("Add goldsmith", html`<label>Name<input name="name" required></label><label>Phone<input name="phone"></label><label>Speciality<input name="speciality" placeholder="Stone setting"></label>`, "Save goldsmith", async (b) => {
            await api("POST", "/karigars", b);
            await done("Goldsmith saved");
          });
          el.addEventListener("click", (e) => {
            const { issue, receive } = e.target.dataset, id = issue ?? receive;
            if (id) dialog(issue ? "Give metal" : "Receive work", html`<label>Purity<select name="purity">${purityOptions(issue ? "24K" : "22K")}</select></label><label>Weight (g)<input name="weight" required inputmode="decimal"></label>${receive && html`<label>Loss allowed (g)<input name="loss" inputmode="decimal"></label><label>Labour (₹)<input name="labour" inputmode="decimal"></label>`}<label class="wide">Note<input name="note"></label>`, "Save entry", async (b) => {
              await api("POST", `/karigars/${id}/entries`, { ...b, type: issue ? "issue" : "receive" });
              await done("Entry saved");
            });
          });
        }
      };
    };
    WEB = { new: ["New", "warn"], billed: ["Billed", "good"], sent: ["Sent", "good"], done: ["Finished", ""], cancelled: ["Cancelled", "bad"] };
    webBadge = (o) => badge(o.status === "sent" && o.delivery === "pickup" ? "Ready to collect" : WEB[o.status][0], WEB[o.status][1]);
    payBadge = (o) => o.pay_method === "shop" ? badge("Pays at the shop") : o.pay_status === "paid" ? badge("Paid", "good") : o.pay_status === "told" ? badge("Check payment", "warn") : badge("Not paid yet", "bad");
    METHOD = { upi: "UPI", bank: "Bank transfer", shop: "At the shop" };
    pages.weborders = async () => {
      const list = await get("/weborders");
      return { body: html`<div class="top"><h1>Online orders</h1></div>${!app.shop.sell_online && html`<p class="note">Online buying is off. ${owner() && html`<a href="#/settings">Turn it on in Settings</a>`}</p>`}<section class="panel">${table(["Order", "Customer", "Pieces", "#Total", "Payment", "Status"], list.map((o) => html`<tr><td><a href="#/weborder/${o.id}">${o.number}</a><span class="small muted">${day(o.date)}</span></td><td>${o.name}<span class="small muted">${o.phone}</span></td>
    <td>${o.items.map((i) => html`<div>${i.name} <span class="muted">${i.tag}</span></div>`)}</td><td class="n">${rs(o.total)}</td><td>${o.status === "cancelled" ? "" : payBadge(o)}</td><td>${webBadge(o)}</td></tr>`), "Orders placed on the website will show here.")}</section>` };
    };
    pages.weborder = async (id) => {
      const o = await get(`/weborders/${id}`), online = o.pay_method !== "shop", ship = o.delivery === "ship";
      const next = o.status === "new" ? online && o.pay_status !== "paid" ? ["paid", "Confirm payment"] : ["bill", "Make GST bill"] : o.status === "billed" ? ["sent", ship ? "Mark as sent" : "Mark ready to collect"] : o.status === "sent" ? ["done", ship ? "Mark as delivered" : "Mark as collected"] : null;
      const help = { paid: `Open your ${o.pay_method === "upi" ? "UPI app" : "bank account"} and check that ${rs(o.total)} has arrived before you confirm. Do not rely on the customer's message or a screenshot.`, bill: "The bill uses the price the customer saw when they ordered.", sent: ship ? "Pack the piece with its bill, then enter the courier and tracking number." : "The customer will see that the order is ready.", done: "Do this when the customer has the piece." };
      return {
        body: html`<div class="top"><h1>Online order ${o.number}</h1>${webBadge(o)}${o.status === "new" && html`<button class="danger" id="cancel">Cancel order</button>`}${next && html`<button class="main" id="next">${next[1]}</button>`}</div>
    ${next && html`<p class="note">${help[next[0]]}</p>`}${o.status === "cancelled" && html`<p class="note">Cancelled: ${o.cancel_reason}${o.pay_status === "paid" ? ". The customer had paid, so check that the money was returned." : ""}</p>`}
    <section class="panel"><div class="body grid"><div><span class="small muted">Customer</span><br>${o.name}<br>${o.phone}${o.pan && html`<br>PAN ${o.pan}`}</div><div><span class="small muted">${ship ? "Deliver to" : "Delivery"}</span><br><span style="white-space:pre-line">${ship ? `${o.address}
${STATES[o.state]}` : "Collects from the shop"}</span></div>
      <div><span class="small muted">Payment</span><br>${METHOD[o.pay_method]}<br>${payBadge(o)}${o.pay_ref && html`<br>Reference ${o.pay_ref}`}</div>${o.invoice && html`<div><span class="small muted">Bill</span><br><a href="#/invoice/${o.invoice_id}">${o.invoice}</a></div>`}${o.tracking && html`<div><span class="small muted">Courier</span><br>${o.tracking}</div>`}${o.note && html`<div><span class="small muted">Note</span><br>${o.note}</div>`}</div></section>
    <section class="panel">${table(["Item", "Purity", "#Gross", "#Rate/g", "#Before GST"], o.items.map((i) => html`<tr><td>${i.photo && html`<img class="thumb left" src="${i.photo}" alt="">`}${i.name}<span class="small muted">${i.tag}</span></td><td>${i.purity}</td><td class="n">${gm(i.gross_mg)}</td><td class="n">${rs(i.rate)}</td><td class="n">${rs(i.amount)}</td></tr>`))}</section>
    <div class="figures"><div><span class="muted">Order total with GST</span><strong>${rs(o.total)}</strong></div></div>`,
        mount() {
          const step = (b) => api("POST", `/weborders/${id}/step`, b);
          if ($("#next")) $("#next").onclick = async () => {
            if (next[0] === "paid") return dialog("Confirm payment", html`<p class="wide">Has ${rs(o.total)} reached your account?</p><label class="wide">Payment reference<input name="ref" required value="${o.pay_ref}"></label>`, "Yes, it is paid", async (b) => {
              await step({ ...b, step: "paid" });
              await done("Payment confirmed");
            });
            if (next[0] === "sent" && ship) return dialog("Mark as sent", html`<label class="wide">Courier and tracking number<input name="tracking" required placeholder="Courier name, 123456789"></label>`, "Mark as sent", async (b) => {
              await step({ ...b, step: "sent" });
              await done("Marked as sent");
            });
            try {
              await step({ step: next[0] });
              await done(next[0] === "bill" ? "Bill made. You can open it from this page." : "Order updated");
            } catch (x) {
              toast(x.message);
            }
          };
          if ($("#cancel")) $("#cancel").onclick = () => dialog(`Cancel order ${o.number}`, html`<p class="wide">The pieces go back on the website.${o.pay_status !== "waiting" ? " If the customer has paid, return the money yourself." : ""}</p><label class="wide">Reason<input name="reason" required></label>`, "Cancel this order", async (b) => {
            await step({ ...b, step: "cancel" });
            await done("Order cancelled");
          });
        }
      };
    };
    pages.visits = async () => {
      const list = await get("/visits");
      return {
        body: html`<div class="top"><h1>Visit requests</h1></div><section class="panel">${table(["Visit on", "Customer", "Wants to see", "Note", "Status", ""], list.map((v) => html`<tr><td>${day(v.visit_date)}<span class="small muted">Asked ${day(v.created)}</span></td><td>${v.name}<span class="small muted">${v.phone}</span></td>
    <td>${v.items.length ? v.items.map((i) => html`<div>${i.name} <span class="muted">${i.tag}</span> ${i.status !== "in_stock" && badge("Sold", "bad")}</div>`) : "Nothing chosen"}</td><td>${v.note}</td><td>${v.status === "new" ? badge("New", "warn") : badge("Done", "good")}</td>
    <td class="actions">${v.status === "new" && html`<button class="link" data-done="${v.id}">Mark done</button>`}</td></tr>`), "When someone asks on the website to visit the shop, it shows here.")}</section>`,
        mount(el) {
          el.addEventListener("click", async (e) => {
            const id = e.target.dataset.done;
            if (id) try {
              await api("POST", `/visits/${id}/done`);
              await done("Marked as done");
            } catch (x) {
              toast(x.message);
            }
          });
        }
      };
    };
    pages.reports = async (_, q) => {
      const from = q.get("from") || `${app.today.slice(0, 7)}-01`, to = q.get("to") || app.today;
      const r = await get("/report", { from, to }), t = r.totals;
      return {
        body: html`<div class="top noprint"><h1>Reports</h1><a class="btn" href="/api/report.csv?from=${from}&to=${to}">Download sales (CSV)</a><button id="print">Print</button></div>
    <form class="top noprint" id="find"><label>From<input type="date" name="from" value="${from}" required></label><label>To<input type="date" name="to" value="${to}" required></label><button class="main" style="align-self:end">Show</button></form>
    <div class="figures"><div><span class="muted">Sales with GST</span><strong>${rs(t.total)}</strong><span class="small muted">${t.bills} bills, ${day(from)} to ${day(to)}</span></div><div><span class="muted">Taxable value</span><strong>${rs(t.taxable)}</strong></div><div><span class="muted">GST collected</span><strong>${rs(t.cgst + t.sgst + t.igst)}</strong><span class="small muted">CGST ${rs(t.cgst)}, SGST ${rs(t.sgst)}, IGST ${rs(t.igst)}</span></div><div><span class="muted">Old gold taken</span><strong>${rs(t.old_gold)}</strong></div></div>
    <div class="cols"><section class="panel"><header><h2>Money received</h2></header>${table(["Paid by", "#Received", "#Refunded", "#Net"], r.collections.map((c) => html`<tr><td>${c.mode}</td><td class="n">${rs(c.received)}</td><td class="n">${rs(c.refunded)}</td><td class="n">${rs(c.net)}</td></tr>`), "No payments in these dates.")}</section>
    <section class="panel"><header><h2>Sales by category</h2></header>${table(["Category", "#Pieces", "#Net weight", "#Before GST"], r.categories.map((c) => html`<tr><td>${c.category}</td><td class="n">${c.pieces}</td><td class="n">${gm(c.net_mg)}</td><td class="n">${rs(c.amount)}</td></tr>`), "No sales in these dates.")}</section>
    <section class="panel"><header><h2>Stock now, metal and stones at latest rate</h2></header>${table(["Purity", "#Pieces", "#Net weight", "#Value"], r.stock.map((s) => html`<tr><td>${s.purity}</td><td class="n">${s.pieces}</td><td class="n">${gm(s.net_mg)}</td><td class="n">${s.value == null ? "No rate" : rs(s.value)}</td></tr>`), "No stock.")}</section>
    <section class="panel"><header><h2>Money due now</h2></header>${table(["Bill", "Customer", "#Total", "#Due"], invoiceRows(r.dues), "Nobody owes you money.")}</section></div>
    <section class="panel"><header><h2>Bills in these dates</h2></header>${table(["Bill", "Customer", "#Taxable", "#CGST", "#SGST", "#IGST", "#Total"], r.bills.map((b) => html`<tr><td><a href="#/invoice/${b.id}">${b.number}</a><span class="small muted">${day(b.date)}</span></td><td>${b.customer} ${b.status === "cancelled" && badge("Cancelled", "bad")}</td><td class="n">${rs(b.taxable)}</td><td class="n">${rs(b.cgst)}</td><td class="n">${rs(b.sgst)}</td><td class="n">${rs(b.igst)}</td><td class="n">${rs(b.total)}</td></tr>`), "No bills in these dates.")}</section>`,
        mount() {
          $("#print").onclick = () => print();
          $("#find").onsubmit = (e) => {
            e.preventDefault();
            location.hash = `#/reports?${new URLSearchParams(formData(e.target))}`;
          };
        }
      };
    };
    shopFields = (s = {}) => html`<label class="wide">Shop name<input name="name" required value="${s.name}"></label><label class="wide">Address<textarea name="address" rows="2">${s.address}</textarea></label>
  <label>State<select name="state" required>${stateOptions(s.state)}</select></label><label>Phone<input name="phone" value="${s.phone}"></label><label>GSTIN<input name="gstin" maxlength="15" value="${s.gstin}"></label>`;
    pages.settings = async () => {
      const users = await get("/users"), s = app.shop;
      return {
        body: html`<div class="top"><h1>Settings</h1><a class="btn" href="/api/backup">Download backup</a></div>
    <form class="panel" id="shop"><header><h2>Shop and billing</h2></header><div class="body"><div class="grid">${shopFields(s)}
      <label>Bill number prefix<input name="prefix" maxlength="4" value="${s.prefix}"></label><label>GST on jewellery (%)<input name="gst" inputmode="decimal" value="${s.gst_bp / 100}"></label><label>GST on making charges (%)<input name="making_gst" inputmode="decimal" value="${s.making_gst_bp / 100}"><small>Ask your accountant whether to use 3 or 5.</small></label>
      <label>PAN needed above (₹)<input name="pan_limit" inputmode="decimal" value="${s.pan_limit / 100}"></label><label>Cash must stay below (₹)<input name="cash_limit" inputmode="decimal" value="${s.cash_limit / 100}"></label><label class="wide">Opening hours, shown on the website<input name="hours" value="${s.hours}" placeholder="Monday to Saturday, 11 am to 8 pm"></label><label class="wide">Shop promises, shown on the website<textarea name="promises" rows="4" placeholder="Exchange: Bring any piece back within 7 days with its bill.">${s.promises}</textarea><small>One on each line, as “Title: details”. Only write what your shop really offers.</small></label><h3 class="wide part">Selling online</h3><label class="wide check"><input type="checkbox" name="sell_online" ${s.sell_online ? raw("checked") : ""}> Let customers buy on the website</label>
      <label>UPI ID<input name="upi_id" value="${s.upi_id}" placeholder="shopname@bank"><small>Customers pay straight to this ID. Leave blank to not offer UPI.</small></label><label class="wide">Bank details for transfers<textarea name="bank_details" rows="4" placeholder="Bank, account name, account number, IFSC">${s.bank_details}</textarea></label>
      <label class="wide">Delivery details<input name="deliver_note" value="${s.deliver_note}" placeholder="Insured delivery in 5 to 7 days. No extra charge."><small>The website does not add a delivery charge. Leave blank to offer collection from the shop only.</small></label><label class="wide">Terms printed on bills<textarea name="terms" rows="2">${s.terms}</textarea></label></div>
      <p class="error" role="alert"></p><div class="foot"><button class="main">Save settings</button></div></div></form>
    <section class="panel"><header><h2>Logins</h2><button id="add">Add login</button></header>${table(["Name", "Username", "Role", "Status", ""], users.map((u) => html`<tr><td>${u.name}</td><td>${u.username}</td><td>${u.role === "owner" ? "Owner" : "Staff"}</td><td>${u.active ? badge("Active", "good") : badge("Off")}</td><td class="actions"><button class="link" data-pass="${u.id}">Change password</button>${u.id !== app.user.id && html`<button class="link" data-toggle="${u.id}">${u.active ? "Switch off" : "Switch on"}</button>`}</td></tr>`))}</section>`,
        mount(el) {
          onSubmit($("#shop"), async (b) => {
            await api("PUT", "/settings", b);
            await done("Settings saved");
          });
          $("#add").onclick = () => dialog("Add login", html`<label>Name<input name="name" required></label><label>Username<input name="username" required autocomplete="off"></label><label>Password<input type="password" name="password" required minlength="8" autocomplete="new-password"></label><label>Role<select name="role">${options([["staff", "Staff"], ["owner", "Owner"]])}</select><small>Staff cannot change rates, cancel bills, or see reports and costs.</small></label>`, "Add login", async (b) => {
            await api("POST", "/users", b);
            await done("Login added");
          });
          el.addEventListener("click", async (e) => {
            const { pass, toggle } = e.target.dataset;
            if (pass) dialog("Change password", html`<p class="wide">This signs the person out everywhere.</p><label class="wide">New password<input type="password" name="password" required minlength="8" autocomplete="new-password"></label>`, "Change password", async (b) => {
              await api("PUT", `/users/${pass}`, b);
              await start();
              toast("Password changed");
            });
            if (toggle) try {
              await api("PUT", `/users/${toggle}`, { active: !users.find((u) => u.id === Number(toggle)).active });
              await done("Login updated");
            } catch (x) {
              toast(x.message);
            }
          });
        }
      };
    };
    MENU = [["home", "Today"], ["bill", "New bill"], ["invoices", "Bills"], ["weborders", "Online orders"], ["stock", "Stock"], ["visits", "Visit requests"], ["rates", "Gold rates"], ["customers", "Customers"], ["orders", "Custom orders"], ["oldgold", "Old gold"], ["karigars", "Goldsmiths", true], ["reports", "Reports", true], ["settings", "Settings", true]];
    COUNT = { visits: () => app.newVisits, weborders: () => app.newOrders };
    PARENT = { weborder: "weborders", invoice: "invoices", customer: "customers", labels: "stock" };
    turn = 0;
    look = (which) => ["shop", "billing"].forEach((k) => {
      $(`#css-${k}`).media = k === which ? "all" : "not all";
    });
    addEventListener("hashchange", render);
    start();
  }
});

// src/schema.js
var SCHEMA = `
CREATE TABLE IF NOT EXISTS settings (id INTEGER PRIMARY KEY CHECK (id = 1), json TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY, name TEXT NOT NULL, username TEXT NOT NULL UNIQUE COLLATE NOCASE,
  password TEXT NOT NULL, role TEXT NOT NULL CHECK (role IN ('owner','staff')), active INTEGER NOT NULL DEFAULT 1);
CREATE TABLE IF NOT EXISTS sessions (
  token_hash TEXT PRIMARY KEY, user_id INTEGER NOT NULL REFERENCES users(id), expires INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS rates (
  date TEXT NOT NULL, purity TEXT NOT NULL, rate INTEGER NOT NULL CHECK (rate > 0), PRIMARY KEY (date, purity));
CREATE TABLE IF NOT EXISTS customers (
  id INTEGER PRIMARY KEY, name TEXT NOT NULL, phone TEXT NOT NULL UNIQUE, address TEXT NOT NULL DEFAULT '',
  state TEXT NOT NULL DEFAULT '', pan TEXT NOT NULL DEFAULT '', gstin TEXT NOT NULL DEFAULT '', created TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS items (
  id INTEGER PRIMARY KEY, tag TEXT UNIQUE, name TEXT NOT NULL, category TEXT NOT NULL, purity TEXT NOT NULL,
  gross_mg INTEGER NOT NULL CHECK (gross_mg > 0), stone_mg INTEGER NOT NULL CHECK (stone_mg >= 0 AND stone_mg < gross_mg),
  wastage_bp INTEGER NOT NULL, making_type TEXT NOT NULL CHECK (making_type IN ('per_gram','percent','fixed')),
  making_value INTEGER NOT NULL, stone_value INTEGER NOT NULL, huid TEXT, hsn TEXT NOT NULL,
  supplier TEXT NOT NULL DEFAULT '', cost INTEGER NOT NULL DEFAULT 0, added TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'in_stock' CHECK (status IN ('in_stock','sold','removed')), removed_reason TEXT);
CREATE UNIQUE INDEX IF NOT EXISTS items_huid ON items(huid) WHERE huid IS NOT NULL AND status <> 'removed';
CREATE TABLE IF NOT EXISTS orders (
  id INTEGER PRIMARY KEY, customer_id INTEGER NOT NULL REFERENCES customers(id), date TEXT NOT NULL, due_date TEXT NOT NULL,
  description TEXT NOT NULL, purity TEXT NOT NULL, weight_mg INTEGER NOT NULL, estimate INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open','ready','delivered','cancelled')),
  invoice_id INTEGER REFERENCES invoices(id));
CREATE TABLE IF NOT EXISTS invoices (
  id INTEGER PRIMARY KEY, number TEXT NOT NULL UNIQUE, fy TEXT NOT NULL, seq INTEGER NOT NULL, date TEXT NOT NULL,
  customer_id INTEGER NOT NULL REFERENCES customers(id), snapshot TEXT NOT NULL, interstate INTEGER NOT NULL,
  subtotal INTEGER NOT NULL, discount INTEGER NOT NULL, taxable INTEGER NOT NULL, cgst INTEGER NOT NULL,
  sgst INTEGER NOT NULL, igst INTEGER NOT NULL, round_off INTEGER NOT NULL, total INTEGER NOT NULL,
  old_gold INTEGER NOT NULL, advance INTEGER NOT NULL, pan_form TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active','cancelled')),
  cancel_reason TEXT, cancelled_on TEXT, user_id INTEGER NOT NULL REFERENCES users(id), UNIQUE (fy, seq));
CREATE TABLE IF NOT EXISTS invoice_lines (
  id INTEGER PRIMARY KEY, invoice_id INTEGER NOT NULL REFERENCES invoices(id), item_id INTEGER NOT NULL REFERENCES items(id),
  tag TEXT NOT NULL, name TEXT NOT NULL, category TEXT NOT NULL, purity TEXT NOT NULL, huid TEXT, hsn TEXT NOT NULL,
  gross_mg INTEGER NOT NULL, stone_mg INTEGER NOT NULL, net_mg INTEGER NOT NULL, charged_mg INTEGER NOT NULL,
  rate INTEGER NOT NULL, metal INTEGER NOT NULL, making INTEGER NOT NULL, stone INTEGER NOT NULL, amount INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS old_gold (
  id INTEGER PRIMARY KEY, invoice_id INTEGER NOT NULL REFERENCES invoices(id), date TEXT NOT NULL, description TEXT NOT NULL,
  purity TEXT NOT NULL, weight_mg INTEGER NOT NULL, deduction_bp INTEGER NOT NULL, rate INTEGER NOT NULL, value INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'in_hand' CHECK (status IN ('in_hand','melted','returned')));
-- Refunds are negative amounts. A payment belongs to an invoice or to an order advance.
CREATE TABLE IF NOT EXISTS payments (
  id INTEGER PRIMARY KEY, date TEXT NOT NULL, customer_id INTEGER NOT NULL REFERENCES customers(id),
  invoice_id INTEGER REFERENCES invoices(id), order_id INTEGER REFERENCES orders(id),
  mode TEXT NOT NULL CHECK (mode IN ('Cash','UPI','Card','Bank')), amount INTEGER NOT NULL, ref TEXT NOT NULL DEFAULT '',
  user_id INTEGER NOT NULL REFERENCES users(id), CHECK ((invoice_id IS NULL) <> (order_id IS NULL)));
CREATE INDEX IF NOT EXISTS payments_customer ON payments(customer_id, date);
CREATE TABLE IF NOT EXISTS karigars (
  id INTEGER PRIMARY KEY, name TEXT NOT NULL, phone TEXT NOT NULL DEFAULT '', speciality TEXT NOT NULL DEFAULT '');
CREATE TABLE IF NOT EXISTS karigar_entries (
  id INTEGER PRIMARY KEY, karigar_id INTEGER NOT NULL REFERENCES karigars(id), date TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('issue','receive')), purity TEXT NOT NULL, weight_mg INTEGER NOT NULL,
  loss_mg INTEGER NOT NULL DEFAULT 0, labour INTEGER NOT NULL DEFAULT 0, note TEXT NOT NULL DEFAULT '');
-- Someone asked on the website to come and see pieces.
CREATE TABLE IF NOT EXISTS visits (
  id INTEGER PRIMARY KEY, created TEXT NOT NULL, name TEXT NOT NULL, phone TEXT NOT NULL, visit_date TEXT NOT NULL, tags TEXT NOT NULL,
  note TEXT NOT NULL DEFAULT '', status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new','done')));
-- Orders placed on the website. key is the secret in the customer's own order link.
CREATE TABLE IF NOT EXISTS web_orders (
  id INTEGER PRIMARY KEY, key TEXT NOT NULL UNIQUE, date TEXT NOT NULL, name TEXT NOT NULL, phone TEXT NOT NULL, pan TEXT NOT NULL DEFAULT '',
  delivery TEXT NOT NULL CHECK (delivery IN ('ship','pickup')), address TEXT NOT NULL DEFAULT '', state TEXT NOT NULL, note TEXT NOT NULL DEFAULT '',
  pay_method TEXT NOT NULL CHECK (pay_method IN ('upi','bank','shop')), pay_status TEXT NOT NULL DEFAULT 'waiting' CHECK (pay_status IN ('waiting','told','paid')),
  pay_ref TEXT NOT NULL DEFAULT '', total INTEGER NOT NULL, status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new','billed','sent','done','cancelled')),
  tracking TEXT NOT NULL DEFAULT '', cancel_reason TEXT NOT NULL DEFAULT '', invoice_id INTEGER REFERENCES invoices(id));
CREATE TABLE IF NOT EXISTS web_order_items (
  order_id INTEGER NOT NULL REFERENCES web_orders(id), item_id INTEGER NOT NULL REFERENCES items(id), rate INTEGER NOT NULL, amount INTEGER NOT NULL, PRIMARY KEY (order_id, item_id));
`;
var ADDED = {
  items: {
    description: "TEXT NOT NULL DEFAULT ''",
    stones: "TEXT NOT NULL DEFAULT '[]'",
    photo: "TEXT NOT NULL DEFAULT ''",
    photo2: "TEXT NOT NULL DEFAULT ''",
    photo3: "TEXT NOT NULL DEFAULT ''",
    photo4: "TEXT NOT NULL DEFAULT ''",
    spin: "TEXT NOT NULL DEFAULT ''",
    online: "INTEGER NOT NULL DEFAULT 0",
    colour: "TEXT NOT NULL DEFAULT ''",
    size: "TEXT NOT NULL DEFAULT ''",
    audience: "TEXT NOT NULL DEFAULT ''",
    occasion: "TEXT NOT NULL DEFAULT ''"
  },
  invoice_lines: { stones: "TEXT NOT NULL DEFAULT '[]'" }
};
function createDb(raw2) {
  raw2.exec(SCHEMA);
  for (const [table2, cols] of Object.entries(ADDED)) {
    const have = raw2.prepare(`PRAGMA table_info(${table2})`).all().map((c) => c.name);
    for (const [name, type] of Object.entries(cols)) if (!have.includes(name)) raw2.exec(`ALTER TABLE ${table2} ADD COLUMN ${name} ${type}`);
  }
  const cache = /* @__PURE__ */ new Map();
  const stmt = (sql) => {
    if (!cache.has(sql)) cache.set(sql, raw2.prepare(sql));
    return cache.get(sql);
  };
  return {
    all: (sql, ...a) => stmt(sql).all(...a),
    get: (sql, ...a) => stmt(sql).get(...a),
    run: (sql, ...a) => stmt(sql).run(...a),
    insert(table2, row) {
      const k = Object.keys(row);
      return Number(stmt(`INSERT INTO ${table2} (${k}) VALUES (${k.map(() => "?")})`).run(...Object.values(row)).lastInsertRowid);
    },
    update(table2, id, row) {
      const k = Object.keys(row);
      stmt(`UPDATE ${table2} SET ${k.map((c) => `${c} = ?`)} WHERE id = ?`).run(...Object.values(row), id);
    },
    tx(fn) {
      raw2.exec("BEGIN IMMEDIATE");
      try {
        const r = fn();
        raw2.exec("COMMIT");
        return r;
      } catch (e) {
        raw2.exec("ROLLBACK");
        throw e;
      }
    }
  };
}

// browser-demo/node-crypto.js
var Bytes = class extends Uint8Array {
  toString(kind) {
    return kind === "base64url" ? btoa(String.fromCharCode(...this)).replace(/[+]/g, "-").replace(/[/]/g, "_").replace(/=/g, "") : [...this].map((b) => b.toString(16).padStart(2, "0")).join("");
  }
};
globalThis.Buffer ??= { from: (hex) => Bytes.from(hex.match(/../g) ?? [], (h) => parseInt(h, 16)) };
var randomBytes = (n) => crypto.getRandomValues(new Bytes(n));
function scryptSync(pw, salt, n) {
  const out = new Bytes(n), src = [...new TextEncoder().encode(pw), ...salt];
  src.forEach((b, i) => {
    for (let k = 0; k < n; k++) out[k] = out[k] * 31 + b + i + k & 255;
  });
  return out;
}
var timingSafeEqual = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);
var createHash = () => {
  let s = "";
  return { update(t) {
    s += t;
    return this;
  }, digest: () => s };
};

// src/service.js
init_calc();
init_states();
var AppError = class extends Error {
  constructor(message, status = 400) {
    super(message);
    this.status = status;
  }
};
var fail = (msg, status) => {
  throw new AppError(msg, status);
};
var DEFAULTS = {
  name: "",
  address: "",
  state: "",
  phone: "",
  gstin: "",
  prefix: "GJ",
  hours: "",
  promises: "",
  sell_online: false,
  deliver_note: "",
  upi_id: "",
  bank_details: "",
  gst_bp: 300,
  making_gst_bp: 300,
  pan_limit: 2e7,
  cash_limit: 2e7,
  terms: "Please check the hallmark, weight and purity before leaving the shop."
};
var SESSION_MS = 12 * 3600 * 1e3;
var indiaDate = (d = /* @__PURE__ */ new Date()) => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(d);
function financialYear(date2) {
  const [y, m] = date2.split("-").map(Number);
  const s = m >= 4 ? y : y - 1;
  return `${String(s % 100).padStart(2, "0")}-${String((s + 1) % 100).padStart(2, "0")}`;
}
var text = (v, label, { max = 200, required = true } = {}) => {
  const s = String(v ?? "").trim();
  if (required && !s) fail(`${label} is required.`);
  if (s.length > max) fail(`${label} is too long (maximum ${max} characters).`);
  return s;
};
var decimal = (places, unit) => (v, label, { min = 0, max = Infinity } = {}) => {
  const n = parseDecimal(v, places);
  if (Number.isNaN(n)) fail(`${label} must be a number with at most ${places} decimals.`);
  if (n < min) fail(min === 1 ? `${label} must be more than zero.` : `${label} is too small.`);
  if (n > max) fail(`${label} is too large.`);
  return n;
};
var money = decimal(2);
var grams = decimal(3);
var percent = (v, label) => decimal(2)(v, label, { max: 1e4 });
var oneOf = (v, list, label) => list.includes(v) ? v : fail(`Choose a valid ${label}.`);
var purityCode = (v) => oneOf(v, PURITIES.map((p) => p.code), "purity");
var date = (v, label) => {
  const s = String(v ?? "");
  const d = /* @__PURE__ */ new Date(`${s}T00:00:00Z`);
  if (!/^\d{4}-\d\d-\d\d$/.test(s) || Number.isNaN(+d) || d.toISOString().slice(0, 10) !== s) fail(`${label} is not a valid date.`);
  return s;
};
var pattern = (v, re, msg) => {
  const s = String(v ?? "").trim().toUpperCase();
  if (s && !re.test(s)) fail(msg);
  return s;
};
var gstin = (v) => pattern(v, /^\d{2}[A-Z]{5}\d{4}[A-Z][A-Z\d]Z[A-Z\d]$/, "GSTIN must be 15 characters, like 27ABCDE1234F1Z5.");
var state = (v) => oneOf(String(v ?? ""), Object.keys(STATES), "state");
var array = (v, max) => Array.isArray(v) ? v.length > max ? fail("Too many rows.") : v : [];
var rupees = (p) => `\u20B9${(p / 100).toLocaleString("en-IN")}`;
function hashPassword(pw) {
  const salt = randomBytes(16);
  return `${salt.toString("hex")}:${scryptSync(pw, salt, 32).toString("hex")}`;
}
function checkPassword(pw, stored) {
  const [salt, hash] = stored.split(":").map((h) => Buffer.from(h, "hex"));
  return timingSafeEqual(scryptSync(pw, salt, 32), hash);
}
var DUMMY = hashPassword("no such user");
var newPassword = (v) => {
  const s = String(v ?? "");
  return s.length < 8 || s.length > 200 ? fail("Password must be at least 8 characters.") : s;
};
var tokenHash = (t) => createHash("sha256").update(t).digest("hex");
function createService(db, { today = indiaDate, demo = false } = {}) {
  const settings = () => ({ ...DEFAULTS, ...JSON.parse(db.get("SELECT json FROM settings WHERE id = 1")?.json ?? "{}") });
  const saveSettings = (s) => db.run("INSERT INTO settings (id, json) VALUES (1, ?) ON CONFLICT (id) DO UPDATE SET json = excluded.json", JSON.stringify(s));
  const find = (table2, id, label) => db.get(`SELECT * FROM ${table2} WHERE id = ?`, Number(id)) ?? fail(`${label} not found.`, 404);
  const shopFields2 = (b, old) => ({
    ...old,
    name: text(b.name, "Shop name"),
    address: text(b.address, "Address", { max: 400, required: false }),
    state: state(b.state),
    phone: text(b.phone, "Phone", { max: 30, required: false }),
    gstin: gstin(b.gstin)
  });
  const userFields = (b) => ({ name: text(b.name, "Name", { max: 80 }), username: text(b.username, "Username", { max: 40 }) });
  const isSetUp = () => !!db.get("SELECT 1 AS x FROM users LIMIT 1");
  function setup(b) {
    if (isSetUp()) fail("The shop is already set up.", 409);
    const shop = shopFields2(b.shop ?? {}, DEFAULTS);
    const user = { ...userFields(b), password: hashPassword(newPassword(b.password)), role: "owner" };
    db.tx(() => {
      saveSettings(shop);
      db.insert("users", user);
    });
  }
  function login(b) {
    const u = db.get("SELECT * FROM users WHERE username = ? AND active = 1", String(b.username ?? "").trim());
    const ok = checkPassword(String(b.password ?? "").slice(0, 200), u?.password ?? DUMMY);
    if (!u || !ok) fail("Wrong username or password.", 401);
    const token2 = randomBytes(32).toString("base64url");
    db.run("DELETE FROM sessions WHERE expires < ?", Date.now());
    db.insert("sessions", { token_hash: tokenHash(token2), user_id: u.id, expires: Date.now() + SESSION_MS });
    return token2;
  }
  const logout = (t) => db.run("DELETE FROM sessions WHERE token_hash = ?", tokenHash(t));
  const userForToken = (t) => db.get(`SELECT u.id, u.name, u.username, u.role FROM sessions s JOIN users u ON u.id = s.user_id
    WHERE s.token_hash = ? AND s.expires > ? AND u.active = 1`, tokenHash(t), Date.now());
  const users = () => db.all("SELECT id, name, username, role, active FROM users ORDER BY name");
  function addUser(b) {
    const u = userFields(b);
    if (db.get("SELECT 1 AS x FROM users WHERE username = ?", u.username)) fail("That username is taken.");
    return db.insert("users", { ...u, role: oneOf(b.role, ["owner", "staff"], "role"), password: hashPassword(newPassword(b.password)) });
  }
  function updateUser(id, b, me) {
    const u = find("users", id, "User");
    if ("active" in b) {
      if (u.id === me.id) fail("You cannot switch off your own login.");
      db.update("users", u.id, { active: b.active ? 1 : 0 });
    }
    if (b.password) db.update("users", u.id, { password: hashPassword(newPassword(b.password)) });
    db.run("DELETE FROM sessions WHERE user_id = ?", u.id);
  }
  const latestRates = () => Object.fromEntries(db.all(`SELECT purity, rate, MAX(date) AS date FROM rates WHERE date <= ? GROUP BY purity`, today()).map((r) => [r.purity, { rate: r.rate, date: r.date }]));
  function saveRates(b) {
    const rows2 = PURITIES.filter((p) => String(b[p.code] ?? "").trim()).map((p) => [p.code, money(b[p.code], `${p.code} rate`, { min: 1 })]);
    if (!rows2.length) fail("Enter at least one rate.");
    db.tx(() => rows2.forEach(([code, rate]) => db.run(`INSERT INTO rates (date, purity, rate) VALUES (?, ?, ?)
      ON CONFLICT (date, purity) DO UPDATE SET rate = excluded.rate`, today(), code, rate)));
  }
  const rateHistory = () => db.all("SELECT * FROM rates WHERE date IN (SELECT DISTINCT date FROM rates ORDER BY date DESC LIMIT 30) ORDER BY date DESC");
  function rateToday(code) {
    const r = latestRates()[code];
    if (!r || r.date !== today()) fail(`Today's ${code} rate is not set. The owner must save it on the Gold rates page first.`, 409);
    return r.rate;
  }
  const stoneRow = (r) => ({
    type: text(r?.type, "Stone", { max: 40 }),
    shape: text(r.shape, "Stone shape", { max: 40, required: false }),
    count: decimal(0)(r.count, "Number of stones", { max: 1e5 }),
    carat: decimal(3)(r.carat, "Stone carat", { max: 1e7 }),
    quality: text(r.quality, "Stone quality", { max: 60, required: false })
  });
  function photoField(v, old = "", max = 2e6) {
    if (v === void 0) return old;
    if (v === "" || /^(img\/)?[a-z-]+\.jpg$/.test(v)) return v;
    if (typeof v !== "string" || v.length > max) fail("That photo is too large.");
    return /^data:image\/(jpeg|png|webp);base64,(\/9j\/|iVBORw0KGgo|UklGR)[A-Za-z\d+/]*={0,2}$/.test(v) ? v : fail("The photo must be a JPG, PNG or WebP picture.");
  }
  function itemFields(b, user, old) {
    const stones = array(b.stones, 20).map(stoneRow), carats = stones.reduce((t, r) => t + r.carat, 0);
    const row = {
      description: text(b.description, "Description", { max: 1e3, required: false }),
      stones: JSON.stringify(stones),
      photo: photoField(b.photo, old?.photo),
      photo2: photoField(b.photo2, old?.photo2),
      photo3: photoField(b.photo3, old?.photo3),
      photo4: photoField(b.photo4, old?.photo4),
      spin: photoField(b.spin, old?.spin, 4e6),
      online: b.online ? 1 : 0,
      colour: text(b.colour, "Metal colour", { max: 40, required: false }),
      size: text(b.size, "Size", { max: 40, required: false }),
      audience: text(b.audience, "Made for", { max: 40, required: false }),
      occasion: text(b.occasion, "Occasion", { max: 40, required: false }),
      name: text(b.name, "Item name"),
      category: text(b.category, "Category", { max: 60 }),
      purity: purityCode(b.purity),
      gross_mg: grams(b.gross, "Gross weight", { min: 1 }),
      // 1 carat is 0.2 g, so a blank stone weight is worked out from the carats.
      stone_mg: String(b.stone_weight ?? "").trim() ? grams(b.stone_weight, "Stone weight") : Math.round(carats / 5),
      wastage_bp: percent(b.wastage, "Wastage"),
      making_type: oneOf(b.making_type, ["per_gram", "percent", "fixed"], "making charge type"),
      stone_value: money(b.stone_value, "Stone value"),
      hsn: pattern(b.hsn || "7113", /^\d{4,8}$/, "HSN must be 4 to 8 digits."),
      huid: pattern(b.huid, /^[A-Z\d]{6}$/, "HUID must be 6 letters or digits.") || null,
      supplier: text(b.supplier, "Supplier", { required: false }),
      cost: user.role === "owner" ? money(b.cost, "Cost") : old?.cost ?? 0
    };
    row.making_value = row.making_type === "percent" ? percent(b.making_value, "Making charge") : money(b.making_value, "Making charge");
    if (row.stone_mg >= row.gross_mg) fail("Stone weight must be less than gross weight.");
    if (row.huid && db.get(`SELECT 1 AS x FROM items WHERE huid = ? AND id <> ? AND status <> 'removed'`, row.huid, old?.id ?? 0)) fail("Another item already has this HUID.");
    return row;
  }
  const PHOTOS2 = ["photo", "photo2", "photo3", "photo4", "spin"];
  const photoLinks = (i) => Object.fromEntries(PHOTOS2.map((k, n) => [k, i[k].startsWith("data:") && !demo ? `photo/${i.id}/${n + 1}?v=${i[k].length}` : i[k]]));
  const showItem = (user) => (i) => {
    if (user.role !== "owner") delete i.cost;
    return { ...i, stones: JSON.parse(i.stones), ...photoLinks(i), held: heldBy(i.id) ?? null };
  };
  function photo(id, n) {
    const i = db.get("SELECT photo, photo2, photo3, photo4, spin FROM items WHERE id = ?", Number(id));
    const m = /^data:([^;]+);base64,(.+)$/.exec(i?.[PHOTOS2[n - 1]] ?? "");
    return m && { type: m[1], data: m[2] };
  }
  const items = (q, user) => db.all(`SELECT * FROM items WHERE status = ? AND (? = '' OR instr(lower(tag || ' ' || name || ' ' || category || ' ' || purity || ' ' || ifnull(huid,'')), lower(?)) > 0)
    ORDER BY id DESC LIMIT 1000`, oneOf(q.status ?? "in_stock", ["in_stock", "sold", "removed"], "status"), q.q ?? "", q.q ?? "").map(showItem(user));
  function addItem(b, user) {
    const row = itemFields(b, user);
    return db.tx(() => {
      const id = db.insert("items", { ...row, added: today() });
      const tag = `${purity(row.purity).metal[0]}${String(id).padStart(5, "0")}`;
      db.update("items", id, { tag });
      return { id, tag };
    });
  }
  const heldBy = (id) => db.get(`SELECT o.id FROM web_order_items w JOIN web_orders o ON o.id = w.order_id WHERE w.item_id = ? AND o.status = 'new'`, id)?.id;
  const free = (i, forOrder) => {
    if (i.status !== "in_stock") fail(`${i.tag} is no longer in stock.`, 409);
    const held = heldBy(i.id);
    return held && held !== forOrder ? fail(`${i.tag} is kept for online order ${webNumber(held)}.`, 409) : i;
  };
  const inStock = (id, forOrder) => free(find("items", id, "Item"), forOrder);
  const updateItem = (id, b, user) => {
    const i = inStock(id);
    db.update("items", i.id, itemFields(b, user, i));
  };
  const removeItem = (id, b) => db.update("items", inStock(id).id, { status: "removed", removed_reason: text(b.reason, "Reason") });
  function itemByTag(tag, user) {
    const t = String(tag).trim();
    const i = db.get("SELECT * FROM items WHERE tag = ? COLLATE NOCASE OR (huid = ? COLLATE NOCASE AND status = 'in_stock')", t, t) ?? fail(`No item with tag or HUID ${t}.`, 404);
    free(i);
    return showItem(user)(i);
  }
  function website() {
    const { name, address, state: st2, phone, hours, promises, gst_bp, making_gst_bp, ...set } = settings(), rates = latestRates();
    const products = db.all(`SELECT * FROM items WHERE status = 'in_stock' AND online = 1 ORDER BY id DESC`).filter((i) => !heldBy(i.id)).map((i) => {
      const r = rates[i.purity];
      let price = null;
      if (r) {
        const line = priceItem(i, r.rate), t = billTotals({ lines: [line], gstBp: gst_bp, makingGstBp: making_gst_bp, interstate: false });
        price = { rate: r.rate, metal: line.metal, charged_mg: line.charged_mg, making: line.making, stone: line.stone, gst: t.cgst + t.sgst, round: t.roundOff, total: t.total };
      }
      const { tag, category, purity: p, gross_mg, stone_mg, wastage_bp, huid, description, colour, size, audience, occasion } = i;
      return { tag, name: i.name, category, purity: p, gross_mg, stone_mg, wastage_bp, huid, description, colour, size, audience, occasion, stones: JSON.parse(i.stones), ...photoLinks(i), price, buy: set.sell_online && !!r && r.date >= yesterday() };
    });
    return {
      shop: { name, address, state: st2, phone, hours, promises },
      rates,
      today: today(),
      products,
      sell: set.sell_online && { state: settings().state, deliver: set.deliver_note, upi: !!set.upi_id, bank: !!set.bank_details, panLimit: set.pan_limit, gst_bp, making_gst_bp }
    };
  }
  const yesterday = () => new Date(Date.parse(`${today()}T00:00:00Z`) - 864e5).toISOString().slice(0, 10);
  const webNumber = (id) => `W${String(id).padStart(4, "0")}`;
  const phoneField = (v) => {
    const p = String(v ?? "").replace(/[\s-]/g, "").replace(/^(\+91|0)(?=\d{10}$)/, "");
    return /^\+?\d{10,15}$/.test(p) ? p : fail("Enter a valid phone number.");
  };
  const panField = (v) => pattern(v, /^[A-Z]{5}\d{4}[A-Z]$/, "PAN must look like ABCDE1234F.");
  function placeOrder(b) {
    return db.tx(() => {
      const shop = settings(), rates = latestRates();
      if (!shop.sell_online) fail("This shop is not taking online orders.", 409);
      const tags = [...new Set(array(b.tags, 20).map(String))];
      if (!tags.length) fail("Your bag is empty.");
      const lines = tags.map((tag) => {
        const i = db.get(`SELECT * FROM items WHERE tag = ? AND online = 1`, tag);
        if (!i || i.status !== "in_stock" || heldBy(i.id)) fail(`${i?.name ?? "A piece in your bag"} has just been sold. Please remove it from your bag.`, 409);
        const r = rates[i.purity];
        if (!r || r.date < yesterday()) fail("The shop has not set the latest gold rate yet. Please call the shop to order.", 409);
        return { i, rate: r.rate, price: priceItem(i, r.rate) };
      });
      const delivery = oneOf(b.delivery, shop.deliver_note ? ["ship", "pickup"] : ["pickup"], "way to get your order");
      const methods = [shop.upi_id && "upi", shop.bank_details && "bank", delivery === "pickup" && "shop"].filter(Boolean);
      const row = {
        key: randomBytes(18).toString("base64url"),
        date: today(),
        name: text(b.name, "Name", { max: 120 }),
        phone: phoneField(b.phone),
        pan: panField(b.pan),
        delivery,
        address: "",
        state: shop.state,
        note: text(b.note, "Note", { max: 500, required: false }),
        pay_method: oneOf(b.pay_method, methods, "way to pay")
      };
      if (delivery === "ship") {
        const pin = String(b.pincode ?? "").trim();
        if (!/^[1-9]\d{5}$/.test(pin)) fail("PIN code must be 6 digits.");
        row.address = `${text(b.address, "Address", { max: 250 })}
${text(b.city, "City", { max: 80 })} ${pin}`;
        row.state = state(b.state);
      }
      const t = billTotals({ lines: lines.map((l) => l.price), gstBp: shop.gst_bp, makingGstBp: shop.making_gst_bp, interstate: row.state !== shop.state });
      if (t.total > shop.pan_limit && !row.pan) fail(`Orders above ${rupees(shop.pan_limit)} need your PAN.`);
      if (b.expected_total !== t.total) fail("The gold rate has just changed. Go back to your bag to see the new price.", 409);
      const id = db.insert("web_orders", { ...row, total: t.total });
      lines.forEach((l) => db.insert("web_order_items", { order_id: id, item_id: l.i.id, rate: l.rate, amount: l.price.amount }));
      return { key: row.key };
    });
  }
  const orderItems = (id) => db.all(`SELECT i.*, w.amount, w.rate FROM web_order_items w JOIN items i ON i.id = w.item_id WHERE w.order_id = ? ORDER BY i.id`, id).map((i) => ({ id: i.id, tag: i.tag, name: i.name, purity: i.purity, gross_mg: i.gross_mg, photo: photoLinks(i).photo, amount: i.amount, rate: i.rate }));
  const byKey = (key) => db.get("SELECT * FROM web_orders WHERE key = ?", String(key)) ?? fail("We could not find that order.", 404);
  function orderForCustomer(key) {
    const o = byKey(key), shop = settings();
    const { date: d, name, delivery, address, state: st2, pay_method, pay_status, pay_ref, total, status, tracking } = o;
    const pay = pay_status === "paid" || status === "cancelled" ? null : pay_method === "upi" ? { upi: shop.upi_id } : pay_method === "bank" ? { bank: shop.bank_details } : null;
    return { number: webNumber(o.id), date: d, name, delivery, address, state: st2, pay_method, pay_status, pay_ref, total, status, tracking, pay, items: orderItems(o.id) };
  }
  function orderPaid(key, b) {
    const o = byKey(key);
    if (o.status !== "new" || o.pay_method === "shop" || o.pay_status === "paid") fail("This order does not need a payment reference.", 409);
    db.update("web_orders", o.id, { pay_status: "told", pay_ref: text(b.ref, "Payment reference", { max: 40 }) });
  }
  const webOrders = () => db.all(`SELECT * FROM web_orders ORDER BY status IN ('done','cancelled'), id DESC LIMIT 500`).map(({ key, ...o }) => ({ ...o, number: webNumber(o.id), items: orderItems(o.id) }));
  const newOrders = () => db.get(`SELECT COUNT(*) AS n FROM web_orders WHERE status = 'new'`).n;
  function webOrder(id) {
    const { key, ...o } = find("web_orders", id, "Order");
    return { ...o, number: webNumber(o.id), items: orderItems(o.id), invoice: o.invoice_id && invoice(o.invoice_id).number };
  }
  function webOrderStep(id, b, user) {
    const o = find("web_orders", id, "Order"), online = o.pay_method !== "shop";
    const need = (ok, msg) => {
      if (!ok) fail(msg, 409);
    };
    switch (b.step) {
      case "paid":
        need(o.status === "new" && online && o.pay_status !== "paid", "This payment is already recorded.");
        return db.update("web_orders", o.id, { pay_status: "paid", pay_ref: text(b.ref, "Payment reference", { max: 40 }) });
      case "bill": {
        need(o.status === "new", "This order already has a bill, or was cancelled.");
        need(!online || o.pay_status === "paid", "Check your bank and confirm the payment first.");
        const old = db.get("SELECT * FROM customers WHERE phone = ?", o.phone);
        const customer_id = old?.id ?? db.insert("customers", { name: o.name, phone: o.phone, address: o.address, state: o.state, pan: o.pan, gstin: "", created: today() });
        if (old && !old.pan && o.pan) db.update("customers", old.id, { pan: o.pan });
        const items2 = orderItems(o.id);
        return createInvoice({
          customer_id,
          items: items2.map((i) => i.id),
          interstate: o.state !== settings().state,
          expected_total: o.total,
          payments: online ? [{ mode: o.pay_method === "upi" ? "UPI" : "Bank", amount: String(o.total / 100), ref: o.pay_ref }] : []
        }, user, { id: o.id, customer: { name: o.name, ...o.pan && { pan: o.pan }, ...o.delivery === "ship" && { address: o.address.replace("\n", ", "), state: o.state } }, rates: Object.fromEntries(items2.map((i) => [i.id, i.rate])) });
      }
      case "sent":
        need(o.status === "billed", "Make the bill first.");
        return db.update("web_orders", o.id, { status: "sent", tracking: text(b.tracking, "Courier and tracking number", { required: o.delivery === "ship" }) });
      case "done":
        need(o.status === "sent", "Mark the order as sent or ready first.");
        need(invoice(o.invoice_id).due <= 0, "Take the payment on the bill first.");
        return db.update("web_orders", o.id, { status: "done" });
      case "cancel":
        need(o.status === "new", "This order has a bill. Cancel the bill instead, and the order is cancelled with it.");
        return db.update("web_orders", o.id, { status: "cancelled", cancel_reason: text(b.reason, "Reason") });
      default:
        return fail("Unknown step.");
    }
  }
  function addVisit(b) {
    const phone = phoneField(b.phone);
    const when = date(b.visit_date, "Visit date");
    if (when < today()) fail("Choose today or a later date.");
    const tags = [...new Set(array(b.tags, 20).map(String))].filter((t) => db.get(`SELECT 1 AS x FROM items WHERE tag = ? AND status = 'in_stock' AND online = 1`, t));
    db.insert("visits", { created: today(), name: text(b.name, "Name", { max: 80 }), phone, visit_date: when, tags: JSON.stringify(tags), note: text(b.note, "Note", { max: 500, required: false }) });
  }
  const visits = () => db.all(`SELECT * FROM visits ORDER BY status = 'done', visit_date, id LIMIT 500`).map((v) => ({
    ...v,
    items: JSON.parse(v.tags).map((t) => db.get("SELECT tag, name, status FROM items WHERE tag = ?", t))
  }));
  const finishVisit = (id) => db.update("visits", find("visits", id, "Visit request").id, { status: "done" });
  const newVisits = () => db.get(`SELECT COUNT(*) AS n FROM visits WHERE status = 'new'`).n;
  function customerFields2(b, id = 0) {
    const phone = String(b.phone ?? "").replace(/[\s-]/g, "").replace(/^(\+91|0)(?=\d{10}$)/, "");
    if (!/^\+?\d{10,15}$/.test(phone)) fail("Enter a valid phone number.");
    const same = db.get("SELECT name FROM customers WHERE phone = ? AND id <> ?", phone, id);
    if (same) fail(`${same.name} is already saved with this phone number.`, 409);
    return {
      name: text(b.name, "Customer name", { max: 120 }),
      phone,
      address: text(b.address, "Address", { max: 400, required: false }),
      state: state(b.state),
      pan: pattern(b.pan, /^[A-Z]{5}\d{4}[A-Z]$/, "PAN must look like ABCDE1234F."),
      gstin: gstin(b.gstin)
    };
  }
  const DUE = `(i.total - i.old_gold - i.advance - ifnull((SELECT SUM(p.amount) FROM payments p WHERE p.invoice_id = i.id), 0))`;
  const customers = (q) => db.all(`SELECT c.*, ifnull((SELECT SUM(${DUE}) FROM invoices i WHERE i.customer_id = c.id AND i.status = 'active'), 0) AS due
    FROM customers c WHERE ? = '' OR instr(lower(c.name || ' ' || c.phone), lower(?)) > 0 ORDER BY c.name LIMIT 500`, q.q ?? "", q.q ?? "");
  const addCustomer = (b) => db.insert("customers", { ...customerFields2(b), created: today() });
  const updateCustomer = (id, b) => {
    const c = find("customers", id, "Customer");
    db.update("customers", c.id, customerFields2(b, c.id));
  };
  const customer = (id) => ({ ...find("customers", id, "Customer"), invoices: invoiceList("i.customer_id = ?", Number(id)), orders: orderList("o.customer_id = ?", Number(id)) });
  const payment = (p) => ({ mode: oneOf(p?.mode, ["Cash", "UPI", "Card", "Bank"], "payment mode"), amount: money(p?.amount, "Payment amount", { min: 1 }), ref: text(p?.ref, "Payment reference", { max: 80, required: false }) });
  function checkCash(customerId, cash, { invoiceId = 0, orderId = 0 } = {}) {
    if (!cash) return;
    const { cash_limit: limit } = settings();
    const day2 = db.get(`SELECT ifnull(SUM(amount), 0) AS t FROM payments WHERE customer_id = ? AND date = ? AND mode = 'Cash' AND amount > 0`, customerId, today()).t;
    const sale = db.get(`SELECT ifnull(SUM(amount), 0) AS t FROM payments WHERE mode = 'Cash' AND (invoice_id = ? OR order_id = ?
      OR order_id IN (SELECT id FROM orders WHERE invoice_id = ?))`, invoiceId, orderId, invoiceId).t;
    if (day2 + cash >= limit) fail(`Cash from one customer in a day must stay below ${rupees(limit)}. Take the rest by UPI, card or bank.`);
    if (sale + cash >= limit) fail(`Cash for one sale must stay below ${rupees(limit)}, including earlier payments. Take the rest by UPI, card or bank.`);
  }
  const invoiceList = (where, ...a) => db.all(`SELECT i.id, i.number, i.date, i.total, i.status, c.name AS customer, c.phone,
    CASE WHEN i.status = 'active' THEN ${DUE} ELSE 0 END AS due
    FROM invoices i JOIN customers c ON c.id = i.customer_id WHERE ${where} ORDER BY i.id DESC LIMIT 1000`, ...a);
  const invoices = (q) => invoiceList(`(? = '' OR instr(lower(i.number || ' ' || c.name || ' ' || c.phone), lower(?)) > 0)`, q.q ?? "", q.q ?? "").filter((i) => q.due !== "1" || i.due > 0);
  function invoice(id) {
    const { snapshot, ...i } = find("invoices", id, "Invoice");
    const own = db.all("SELECT * FROM payments WHERE invoice_id = ? ORDER BY id", i.id);
    return {
      ...i,
      ...JSON.parse(snapshot),
      lines: db.all("SELECT * FROM invoice_lines WHERE invoice_id = ? ORDER BY id", i.id).map((l) => ({ ...l, stones: JSON.parse(l.stones) })),
      oldGoldRows: db.all("SELECT * FROM old_gold WHERE invoice_id = ? ORDER BY id", i.id),
      payments: own,
      due: i.status === "active" ? i.total - i.old_gold - i.advance - own.reduce((t, p) => t + p.amount, 0) : 0
    };
  }
  const advanceOn = (orderId) => db.get("SELECT ifnull(SUM(amount), 0) AS t FROM payments WHERE order_id = ?", orderId).t;
  function createInvoice(b, user, web) {
    return db.tx(() => {
      const shop = settings();
      const cust = { ...find("customers", b.customer_id, "Customer"), ...web?.customer };
      const ids = [...new Set(array(b.items, 100).map(Number))];
      if (!ids.length) fail("Add at least one item to the bill.");
      const sold = ids.map((id2) => inStock(id2, web?.id)).map((item2) => ({ item: item2, price: priceItem(item2, web?.rates[item2.id] ?? rateToday(item2.purity)) }));
      const old = array(b.old_gold, 20).map((g) => {
        const row = {
          description: text(g.description, "Old gold description"),
          purity: purityCode(g.purity),
          weight_mg: grams(g.weight, "Old gold weight", { min: 1 }),
          deduction_bp: percent(g.deduction, "Melting deduction"),
          rate: money(g.rate, "Old gold rate", { min: 1 })
        };
        return { ...row, value: oldGoldValue(row) };
      });
      let order = null;
      if (b.order_id) {
        order = find("orders", b.order_id, "Order");
        if (order.customer_id !== cust.id) fail("That order belongs to another customer.");
        if (!["open", "ready"].includes(order.status)) fail("That order is already closed.", 409);
      }
      const discount = money(b.discount, "Discount");
      const lines = sold.map((s) => s.price);
      if (discount > lines.reduce((t2, l) => t2 + l.amount, 0)) fail("Discount is more than the bill.");
      const t = billTotals({
        lines,
        discount,
        oldGold: old.reduce((s, g) => s + g.value, 0),
        advance: order ? advanceOn(order.id) : 0,
        gstBp: shop.gst_bp,
        makingGstBp: shop.making_gst_bp,
        interstate: !!b.interstate
      });
      if (b.expected_total !== void 0 && b.expected_total !== t.total) fail("Prices changed while you were billing. Refresh the page and check the bill again.", 409);
      if (t.payable < 0) fail("Old gold and advance come to more than the bill. Add items, or take less old gold on this bill.");
      const panForm = text(b.pan_form, "Form 97 / 60 reference", { max: 60, required: false });
      if (t.total > shop.pan_limit && !cust.pan && !panForm) fail(`Bills above ${rupees(shop.pan_limit)} need the customer's PAN, or a Form 97 / 60 reference.`);
      const pays = array(b.payments, 10).map(payment);
      if (pays.reduce((s, p) => s + p.amount, 0) > t.payable) fail("Payments are more than the amount payable.");
      const cash = pays.filter((p) => p.mode === "Cash").reduce((s, p) => s + p.amount, 0);
      checkCash(cust.id, cash, { orderId: order?.id });
      const d = today(), fy = financialYear(d);
      const seq = db.get("SELECT ifnull(MAX(seq), 0) + 1 AS n FROM invoices WHERE fy = ?", fy).n;
      const { name, address, state: st2, phone, gstin: gst, terms, gst_bp, making_gst_bp } = shop;
      const id = db.insert("invoices", {
        number: `${shop.prefix}/${fy}/${String(seq).padStart(5, "0")}`,
        fy,
        seq,
        date: d,
        customer_id: cust.id,
        snapshot: JSON.stringify({ shop: { name, address, state: st2, phone, gstin: gst, terms, gst_bp, making_gst_bp }, customer: cust }),
        interstate: b.interstate ? 1 : 0,
        subtotal: t.subtotal,
        discount,
        taxable: t.taxable,
        cgst: t.cgst,
        sgst: t.sgst,
        igst: t.igst,
        round_off: t.roundOff,
        total: t.total,
        old_gold: t.oldGold,
        advance: t.advance,
        pan_form: panForm,
        user_id: user.id
      });
      for (const { item: i, price } of sold) {
        db.insert("invoice_lines", {
          invoice_id: id,
          item_id: i.id,
          tag: i.tag,
          name: i.name,
          category: i.category,
          purity: i.purity,
          huid: i.huid,
          hsn: i.hsn,
          gross_mg: i.gross_mg,
          stone_mg: i.stone_mg,
          stones: i.stones,
          ...price
        });
        db.update("items", i.id, { status: "sold" });
      }
      old.forEach((g) => db.insert("old_gold", { invoice_id: id, date: d, ...g }));
      pays.forEach((p) => db.insert("payments", { date: d, customer_id: cust.id, invoice_id: id, ...p, user_id: user.id }));
      if (order) db.update("orders", order.id, { status: "delivered", invoice_id: id });
      if (web) db.update("web_orders", web.id, { status: "billed", invoice_id: id });
      return { id };
    });
  }
  function payInvoice(id, b, user) {
    return db.tx(() => {
      const i = invoice(id);
      if (i.status !== "active") fail("This invoice is cancelled.", 409);
      const p = payment(b);
      if (p.amount > i.due) fail(`Only ${rupees(i.due)} is due.`);
      if (p.mode === "Cash") checkCash(i.customer_id, p.amount, { invoiceId: i.id });
      db.insert("payments", { date: today(), customer_id: i.customer_id, invoice_id: i.id, ...p, user_id: user.id });
    });
  }
  function refund(column, id, user) {
    for (const r of db.all(`SELECT customer_id, mode, SUM(amount) AS t FROM payments WHERE ${column} = ? GROUP BY customer_id, mode HAVING t > 0`, id))
      db.insert("payments", { date: today(), customer_id: r.customer_id, [column]: id, mode: r.mode, amount: -r.t, ref: "Refund", user_id: user.id });
  }
  function cancelInvoice(id, b, user) {
    db.tx(() => {
      const i = find("invoices", id, "Invoice");
      if (i.status !== "active") fail("This invoice is already cancelled.", 409);
      if (db.get(`SELECT 1 AS x FROM old_gold WHERE invoice_id = ? AND status = 'melted'`, i.id)) fail("The old gold from this bill was already melted, so it cannot be returned.", 409);
      db.update("invoices", i.id, { status: "cancelled", cancel_reason: text(b.reason, "Reason"), cancelled_on: today() });
      db.run(`UPDATE items SET status = 'in_stock' WHERE id IN (SELECT item_id FROM invoice_lines WHERE invoice_id = ?)`, i.id);
      db.run(`UPDATE old_gold SET status = 'returned' WHERE invoice_id = ?`, i.id);
      db.run(`UPDATE orders SET status = 'ready', invoice_id = NULL WHERE invoice_id = ?`, i.id);
      db.run(`UPDATE web_orders SET status = 'cancelled', cancel_reason = 'The bill was cancelled' WHERE invoice_id = ?`, i.id);
      refund("invoice_id", i.id, user);
    });
  }
  const oldGold = () => db.all(`SELECT g.*, i.number, c.name AS customer FROM old_gold g JOIN invoices i ON i.id = g.invoice_id
    JOIN customers c ON c.id = i.customer_id ORDER BY g.id DESC LIMIT 1000`);
  function meltOldGold(id) {
    const g = find("old_gold", id, "Old gold");
    if (g.status !== "in_hand") fail("This old gold is not in hand.", 409);
    db.update("old_gold", g.id, { status: "melted" });
  }
  const orderList = (where, ...a) => db.all(`SELECT o.*, c.name AS customer, c.phone,
    (SELECT ifnull(SUM(amount), 0) FROM payments p WHERE p.order_id = o.id) AS advance
    FROM orders o JOIN customers c ON c.id = o.customer_id WHERE ${where} ORDER BY o.status IN ('delivered','cancelled'), o.due_date, o.id LIMIT 1000`, ...a);
  const orders = () => orderList("1 = 1");
  function addOrder(b, user) {
    return db.tx(() => {
      const c = find("customers", b.customer_id, "Customer");
      const id = db.insert("orders", {
        customer_id: c.id,
        date: today(),
        due_date: date(b.due_date, "Delivery date"),
        description: text(b.description, "Description", { max: 500 }),
        purity: purityCode(b.purity),
        weight_mg: grams(b.weight, "Weight"),
        estimate: money(b.estimate, "Estimate")
      });
      if (money(b.advance, "Advance")) takeAdvance(id, { mode: b.mode, amount: b.advance, ref: b.ref }, user);
      return { id };
    });
  }
  function takeAdvance(id, b, user) {
    const o = find("orders", id, "Order");
    if (!["open", "ready"].includes(o.status)) fail("This order is closed.", 409);
    const p = payment(b);
    if (p.mode === "Cash") checkCash(o.customer_id, p.amount, { orderId: o.id });
    db.insert("payments", { date: today(), customer_id: o.customer_id, order_id: o.id, ...p, user_id: user.id });
  }
  function setOrderStatus(id, b, user) {
    db.tx(() => {
      const o = find("orders", id, "Order");
      if (!["open", "ready"].includes(o.status)) fail("This order is closed.", 409);
      db.update("orders", o.id, { status: oneOf(b.status, ["open", "ready", "cancelled"], "status") });
      if (b.status === "cancelled") refund("order_id", o.id, user);
    });
  }
  const withBalance = (k) => {
    const entries = db.all("SELECT * FROM karigar_entries WHERE karigar_id = ? ORDER BY id DESC", k.id);
    const fine = { Gold: 0, Silver: 0 };
    for (const e of entries) {
      const p = purity(e.purity);
      fine[p.metal] += (e.type === "issue" ? e.weight_mg : -(e.weight_mg + e.loss_mg)) * p.fineness / 1e3;
    }
    return { ...k, fine_gold_mg: Math.round(fine.Gold), fine_silver_mg: Math.round(fine.Silver), labour: entries.reduce((t, e) => t + e.labour, 0), entries };
  };
  const karigars = () => db.all("SELECT * FROM karigars ORDER BY name").map(withBalance);
  const addKarigar = (b) => db.insert("karigars", { name: text(b.name, "Name", { max: 120 }), phone: text(b.phone, "Phone", { max: 30, required: false }), speciality: text(b.speciality, "Speciality", { required: false }) });
  function addKarigarEntry(id, b) {
    const k = find("karigars", id, "Goldsmith");
    const type = oneOf(b.type, ["issue", "receive"], "entry type");
    db.insert("karigar_entries", {
      karigar_id: k.id,
      date: today(),
      type,
      purity: purityCode(b.purity),
      weight_mg: grams(b.weight, "Weight", { min: 1 }),
      loss_mg: type === "receive" ? grams(b.loss, "Loss") : 0,
      labour: type === "receive" ? money(b.labour, "Labour") : 0,
      note: text(b.note, "Note", { required: false })
    });
  }
  const stockSummary = () => {
    const rates = latestRates();
    return db.all(`SELECT purity, COUNT(*) AS pieces, SUM(gross_mg) AS gross_mg, SUM(gross_mg - stone_mg) AS net_mg, SUM(stone_value) AS stones
      FROM items WHERE status = 'in_stock' GROUP BY purity ORDER BY purity DESC`).map((r) => ({ ...r, value: rates[r.purity] ? Math.round(r.net_mg * rates[r.purity].rate / 1e3) + r.stones : null }));
  };
  const salesTotals = (from, to) => db.get(`SELECT COUNT(*) AS bills, ifnull(SUM(taxable),0) AS taxable, ifnull(SUM(cgst),0) AS cgst, ifnull(SUM(sgst),0) AS sgst,
    ifnull(SUM(igst),0) AS igst, ifnull(SUM(total),0) AS total, ifnull(SUM(discount),0) AS discount, ifnull(SUM(old_gold),0) AS old_gold
    FROM invoices WHERE status = 'active' AND date BETWEEN ? AND ?`, from, to);
  const dues = () => invoiceList(`i.status = 'active' AND ${DUE} > 0`);
  function dashboard(user) {
    const d = today();
    const days = [...Array(14)].map((_, n) => indiaDate(new Date(Date.parse(`${d}T12:00:00+05:30`) - (13 - n) * 864e5)));
    const byDay = Object.fromEntries(db.all(`SELECT date, SUM(total) AS t FROM invoices WHERE status = 'active' AND date >= ? GROUP BY date`, days[0]).map((r) => [r.date, r.t]));
    const due = dues();
    if (user.role !== "owner") return { today: salesTotals(d, d), orders: orderList(`o.status IN ('open','ready')`).slice(0, 6), recent: invoiceList("1 = 1").slice(0, 6) };
    return {
      today: salesTotals(d, d),
      month: salesTotals(`${d.slice(0, 7)}-01`, d),
      stock: stockSummary(),
      days: days.map((x) => ({ date: x, total: byDay[x] ?? 0 })),
      due: { total: due.reduce((t, i) => t + i.due, 0), bills: due.length },
      orders: orderList(`o.status IN ('open','ready')`).slice(0, 6),
      recent: invoiceList("1 = 1").slice(0, 6)
    };
  }
  function report(q) {
    const from = date(q.from, "From date"), to = date(q.to, "To date");
    return {
      from,
      to,
      totals: salesTotals(from, to),
      stock: stockSummary(),
      dues: dues(),
      collections: db.all("SELECT mode, SUM(CASE WHEN amount > 0 THEN amount ELSE 0 END) AS received, -SUM(CASE WHEN amount < 0 THEN amount ELSE 0 END) AS refunded, SUM(amount) AS net FROM payments WHERE date BETWEEN ? AND ? GROUP BY mode ORDER BY mode", from, to),
      categories: db.all(`SELECT l.category, COUNT(*) AS pieces, SUM(l.net_mg) AS net_mg, SUM(l.amount) AS amount FROM invoice_lines l JOIN invoices i ON i.id = l.invoice_id
        WHERE i.status = 'active' AND i.date BETWEEN ? AND ? GROUP BY l.category ORDER BY amount DESC`, from, to),
      bills: db.all(`SELECT i.id, i.number, i.date, c.name AS customer, c.gstin, i.taxable, i.cgst, i.sgst, i.igst, i.total, i.status FROM invoices i
        JOIN customers c ON c.id = i.customer_id WHERE i.date BETWEEN ? AND ? ORDER BY i.id`, from, to)
    };
  }
  const csvCell = (v) => {
    let s = String(v ?? "");
    if (typeof v !== "number" && /^[=+\-@\t\r]/.test(s)) s = `'${s}`;
    return `"${s.replaceAll('"', '""')}"`;
  };
  function salesCsv(q) {
    const rows2 = [
      ["Invoice", "Date", "Customer", "GSTIN", "Taxable", "CGST", "SGST", "IGST", "Total", "Status"],
      ...report(q).bills.map((b) => [b.number, b.date, b.customer, b.gstin, b.taxable / 100, b.cgst / 100, b.sgst / 100, b.igst / 100, b.total / 100, b.status])
    ];
    return `\uFEFF${rows2.map((r) => r.map(csvCell).join(",")).join("\r\n")}\r
`;
  }
  function updateSettings(b) {
    saveSettings({
      ...shopFields2(b, settings()),
      prefix: pattern(b.prefix, /^[A-Z\d]{1,4}$/, "Invoice prefix must be 1 to 4 letters or digits.") || "GJ",
      gst_bp: percent(b.gst, "GST rate"),
      making_gst_bp: percent(b.making_gst, "GST on making charges"),
      pan_limit: money(b.pan_limit, "PAN limit", { min: 1 }),
      cash_limit: money(b.cash_limit, "Cash limit", { min: 1 }),
      sell_online: !!b.sell_online,
      deliver_note: text(b.deliver_note, "Delivery details", { required: false }),
      bank_details: text(b.bank_details, "Bank details", { max: 400, required: false }),
      upi_id: /^([\w.-]{2,}@[A-Za-z][A-Za-z\d]+)?$/.test(String(b.upi_id ?? "").trim()) ? String(b.upi_id ?? "").trim() : fail("UPI ID must look like shopname@bank."),
      hours: text(b.hours, "Opening hours", { required: false }),
      promises: text(b.promises, "Shop promises", { max: 1500, required: false }),
      terms: text(b.terms, "Terms", { max: 600, required: false })
    });
  }
  return {
    demo,
    website,
    photo,
    addVisit,
    visits,
    finishVisit,
    newVisits,
    placeOrder,
    orderForCustomer,
    orderPaid,
    webOrders,
    webOrder,
    webOrderStep,
    newOrders,
    today,
    settings,
    updateSettings,
    isSetUp,
    setup,
    login,
    logout,
    userForToken,
    users,
    addUser,
    updateUser,
    latestRates,
    saveRates,
    rateHistory,
    items,
    addItem,
    updateItem,
    removeItem,
    itemByTag,
    customers,
    customer,
    addCustomer,
    updateCustomer,
    invoices,
    invoice,
    createInvoice,
    payInvoice,
    cancelInvoice,
    oldGold,
    meltOldGold,
    orders,
    addOrder,
    takeAdvance,
    setOrderStatus,
    karigars,
    addKarigar,
    addKarigarEntry,
    dashboard,
    report,
    salesCsv
  };
}

// src/api.js
function routes(s, extra) {
  return [
    ["GET", "/api/shop", "public", () => s.website()],
    ["POST", "/api/visits", "public", ({ body }) => s.addVisit(body)],
    ["POST", "/api/checkout", "public", ({ body }) => s.placeOrder(body)],
    ["GET", "/api/myorder/:id", "public", ({ id }) => s.orderForCustomer(id)],
    ["POST", "/api/myorder/:id/paid", "public", ({ id, body }) => s.orderPaid(id, body)],
    ["GET", "/api/weborders", "any", () => s.webOrders()],
    ["GET", "/api/weborders/:id", "any", ({ id }) => s.webOrder(id)],
    ["POST", "/api/weborders/:id/step", "any", ({ id, body, user }) => s.webOrderStep(id, body, user)],
    ["GET", "/api/visits", "any", () => s.visits()],
    ["POST", "/api/visits/:id/done", "any", ({ id }) => s.finishVisit(id)],
    ["POST", "/api/setup", "public", ({ body }) => {
      s.setup(body);
      return { token: s.login(body) };
    }],
    ["POST", "/api/logout", "any", ({ token: token2 }) => {
      s.logout(token2);
      return { token: "" };
    }],
    ["GET", "/api/dashboard", "any", ({ user }) => s.dashboard(user)],
    ["GET", "/api/rates", "any", () => s.rateHistory()],
    ["POST", "/api/rates", "owner", ({ body }) => s.saveRates(body)],
    ["GET", "/api/items", "any", ({ query, user }) => s.items(query, user)],
    ["POST", "/api/items", "any", ({ body, user }) => s.addItem(body, user)],
    ["GET", "/api/tags/:id", "any", ({ id, user }) => s.itemByTag(id, user)],
    ["PUT", "/api/items/:id", "any", ({ id, body, user }) => s.updateItem(id, body, user)],
    ["POST", "/api/items/:id/remove", "owner", ({ id, body }) => s.removeItem(id, body)],
    ["GET", "/api/customers", "any", ({ query }) => s.customers(query)],
    ["POST", "/api/customers", "any", ({ body }) => ({ id: s.addCustomer(body) })],
    ["GET", "/api/customers/:id", "any", ({ id }) => s.customer(id)],
    ["PUT", "/api/customers/:id", "any", ({ id, body }) => s.updateCustomer(id, body)],
    ["GET", "/api/invoices", "any", ({ query }) => s.invoices(query)],
    ["POST", "/api/invoices", "any", ({ body, user }) => s.createInvoice(body, user)],
    ["GET", "/api/invoices/:id", "any", ({ id }) => s.invoice(id)],
    ["POST", "/api/invoices/:id/payments", "any", ({ id, body, user }) => s.payInvoice(id, body, user)],
    ["POST", "/api/invoices/:id/cancel", "owner", ({ id, body, user }) => s.cancelInvoice(id, body, user)],
    ["GET", "/api/oldgold", "any", () => s.oldGold()],
    ["POST", "/api/oldgold/:id/melt", "owner", ({ id }) => s.meltOldGold(id)],
    ["GET", "/api/orders", "any", () => s.orders()],
    ["POST", "/api/orders", "any", ({ body, user }) => s.addOrder(body, user)],
    ["POST", "/api/orders/:id/advance", "any", ({ id, body, user }) => s.takeAdvance(id, body, user)],
    ["POST", "/api/orders/:id/status", "any", ({ id, body, user }) => s.setOrderStatus(id, body, user)],
    ["GET", "/api/karigars", "owner", () => s.karigars()],
    ["POST", "/api/karigars", "owner", ({ body }) => ({ id: s.addKarigar(body) })],
    ["POST", "/api/karigars/:id/entries", "owner", ({ id, body }) => s.addKarigarEntry(id, body)],
    ["GET", "/api/report", "owner", ({ query }) => s.report(query)],
    ["GET", "/api/report.csv", "owner", ({ query }) => ({ file: s.salesCsv(query), type: "text/csv; charset=utf-8", name: `sales-${query.from}-to-${query.to}.csv` })],
    ["PUT", "/api/settings", "owner", ({ body }) => s.updateSettings(body)],
    ["GET", "/api/users", "owner", () => s.users()],
    ["POST", "/api/users", "owner", ({ body }) => ({ id: s.addUser(body) })],
    ["PUT", "/api/users/:id", "owner", ({ id, body, user }) => s.updateUser(id, body, user)],
    ...extra
  ].map(([method, path, who, run]) => ({ method, who, run, re: new RegExp(`^${path.replaceAll(".", "\\.").replace(":id", "([^/]+)")}$`) }));
}
function createApi(s, extra = []) {
  const table2 = routes(s, extra);
  return async ({ method, path, query, body, token: token2 }) => {
    const user = token2 ? s.userForToken(token2) : void 0;
    if (method === "GET" && path === "/api/state") {
      const base = { setUp: s.isSetUp(), today: s.today(), demo: s.demo };
      return user ? { ...base, user, shop: s.settings(), rates: s.latestRates(), newVisits: s.newVisits(), newOrders: s.newOrders() } : base;
    }
    if (method === "POST" && path === "/api/login") return { token: s.login(body) };
    let id;
    const route = table2.find((r) => {
      const m = r.method === method && r.re.exec(path);
      if (m) id = m[1] && decodeURIComponent(m[1]);
      return m;
    });
    if (!route) throw new AppError("Not found.", 404);
    if (route.who !== "public" && !user) throw new AppError("Please sign in.", 401);
    if (route.who === "owner" && user.role !== "owner") throw new AppError("Only the owner can do this.", 403);
    return route.run({ id, body, query, user, token: token2 });
  };
}

// src/demo-data.js
var st = (type, shape, count, carat, quality = "") => ({ type, shape, count, carat, quality });
var WEBSITE = [
  {
    name: "Satin band ring",
    category: "Ring",
    purity: "22K",
    gross: "6.250",
    wastage: "3",
    making_type: "per_gram",
    making_value: "700",
    colour: "Yellow gold",
    size: "Ring size 18",
    occasion: "Daily wear",
    audience: "Men",
    photo: "band-ring",
    stones: [],
    description: "A wide band with a soft satin centre and two polished edges. The inside is smooth, so it sits comfortably all day."
  },
  {
    name: "Oval link chain",
    category: "Chain",
    purity: "22K",
    gross: "12.340",
    wastage: "4",
    making_type: "per_gram",
    making_value: "560",
    colour: "Yellow gold",
    size: "20 inches",
    occasion: "Daily wear",
    audience: "Unisex",
    photo: "cable-chain",
    stones: [],
    description: "Closely linked ovals that catch the light as you move. Strong enough to wear alone or with a pendant."
  },
  {
    name: "Ruby and diamond eternity ring",
    category: "Ring",
    purity: "18K",
    gross: "3.900",
    wastage: "4",
    making_type: "per_gram",
    making_value: "1200",
    stone_value: "88000",
    colour: "Rose gold",
    size: "Ring size 12",
    occasion: "Gift",
    audience: "Women",
    photo: "eternity-ring",
    stones: [st("Ruby", "Round", 13, "1.04", "AA"), st("Diamond", "Round", 13, "0.78", "VS, F-G colour")],
    description: "Rubies and diamonds take turns all the way round a rose gold band, so it looks the same from every side. This style cannot be resized."
  },
  {
    name: "Three ruby bangles",
    category: "Bangle",
    purity: "22K",
    gross: "38.500",
    wastage: "4",
    making_type: "percent",
    making_value: "9",
    stone_value: "24000",
    colour: "Yellow gold",
    size: "Bangle size 2.6",
    occasion: "Wedding",
    audience: "Women",
    photo: "ruby-bangles",
    stones: [st("Ruby", "Round", 20, "1.60", "A")],
    description: "A set of three: two with raised gold beads and one set with rubies. Wear them together, or mix them with your own."
  },
  {
    name: "Diamond line bracelet",
    category: "Bracelet",
    purity: "18K",
    gross: "11.200",
    wastage: "4",
    making_type: "per_gram",
    making_value: "1400",
    stone_value: "385000",
    colour: "White gold",
    size: "7 inches",
    occasion: "Party",
    audience: "Women",
    photo: "tennis-bracelet",
    stones: [st("Diamond", "Round", 41, "3.28", "VS, F-G colour")],
    description: "Forty-one matched diamonds in one flexible line. Each stone has its own claw setting, and the clasp closes flat."
  },
  {
    name: "Sapphire drop pendant",
    category: "Pendant",
    purity: "18K",
    gross: "6.100",
    wastage: "4",
    making_type: "per_gram",
    making_value: "1300",
    stone_value: "142000",
    colour: "White gold",
    size: "With 18 inch chain",
    occasion: "Party",
    audience: "Women",
    photo: "sapphire-pendant",
    stones: [st("Sapphire", "Pear", 1, "2.40", "AAA, deep blue"), st("Diamond", "Round", 27, "0.54", "VS, F-G colour")],
    description: "A deep blue pear-shaped sapphire inside a ring of small diamonds. The weight shown includes the white gold chain."
  },
  {
    name: "Diamond vati mangalsutra",
    category: "Mangalsutra",
    purity: "22K",
    gross: "19.800",
    wastage: "5",
    making_type: "per_gram",
    making_value: "850",
    stone_value: "16500",
    colour: "Yellow gold",
    size: "22 inches",
    occasion: "Wedding",
    audience: "Women",
    photo: "mangalsutra",
    stones: [st("Black bead", "Round", 124, "24.80"), st("Pearl", "Round", 2, "1.50", "Freshwater"), st("Diamond", "Round", 2, "0.10", "SI, G-H colour"), st("Ruby", "Round", 1, "0.08", "A")],
    description: "Two strands of black beads broken by gold, meeting at a pair of gold vatis. Each vati has a diamond at its centre and a pearl below."
  },
  {
    name: "Diamond halo studs",
    category: "Earrings",
    purity: "18K",
    gross: "4.100",
    wastage: "4",
    making_type: "per_gram",
    making_value: "1300",
    stone_value: "192000",
    colour: "White gold",
    size: "9 mm across",
    occasion: "Gift",
    audience: "Women",
    photo: "diamond-studs",
    stones: [st("Diamond", "Round", 2, "1.00", "VS1, G colour"), st("Diamond", "Round", 36, "0.36", "VS, F-G colour")],
    description: "A half-carat diamond in each ear, circled by eighteen smaller ones. Price and weight are for the pair."
  },
  {
    name: "Emerald halo ring",
    category: "Ring",
    purity: "18K",
    gross: "4.280",
    wastage: "4",
    making_type: "per_gram",
    making_value: "1200",
    stone_value: "96000",
    colour: "Yellow gold",
    size: "Ring size 13",
    occasion: "Party",
    audience: "Women",
    photo: "emerald-ring",
    stones: [st("Emerald", "Emerald cut", 1, "1.60", "AA, minor oil"), st("Diamond", "Round", 20, "0.30", "VS, F-G colour")],
    description: "A step-cut emerald framed by twenty small diamonds and held above a slim yellow gold band."
  },
  {
    name: "Pearl and ruby jhumkas",
    category: "Earrings",
    purity: "22K",
    gross: "32.400",
    wastage: "6",
    making_type: "percent",
    making_value: "14",
    stone_value: "118000",
    colour: "Yellow gold",
    size: "48 mm long",
    occasion: "Wedding",
    audience: "Women",
    photo: "pearl-jhumka",
    stones: [st("Ruby", "Round", 16, "2.10", "AA"), st("Diamond", "Round", 38, "0.95", "SI, G-H colour"), st("Pearl", "Round", 44, "22.00", "Freshwater")],
    description: "Bell-shaped jhumkas with rows of raised gold beads and a fringe of pearls. A ruby sits in a ring of diamonds at the top. Price and weight are for the pair."
  },
  {
    name: "Six-claw solitaire ring",
    category: "Ring",
    purity: "18K",
    gross: "3.460",
    wastage: "4",
    making_type: "per_gram",
    making_value: "1400",
    stone_value: "185000",
    colour: "Yellow gold",
    size: "Ring size 12",
    occasion: "Wedding",
    audience: "Women",
    photo: "solitaire-ring",
    stones: [st("Diamond", "Round", 1, "0.70", "VS1, G colour"), st("Diamond", "Round", 10, "0.10", "VS, F-G colour")],
    description: "One round diamond held high by six claws, with five small diamonds on each shoulder."
  },
  {
    name: "Bridal gemstone necklace",
    category: "Necklace",
    purity: "22K",
    gross: "48.600",
    wastage: "7",
    making_type: "percent",
    making_value: "16",
    stone_value: "465000",
    colour: "Yellow gold",
    size: "16 inches, adjustable",
    occasion: "Wedding",
    audience: "Women",
    photo: "temple-necklace",
    stones: [st("Ruby", "Round", 17, "5.10", "AA"), st("Ruby", "Pear", 6, "4.80", "AA"), st("Emerald", "Pear", 6, "4.50", "AA, minor oil"), st("Diamond", "Round", 18, "3.60", "SI, G-H colour"), st("Pearl", "Round", 12, "9.00", "Freshwater")],
    description: "Rubies and diamonds follow the neckline, with pear-shaped ruby and emerald drops that grow towards the centre. Each drop ends in a pearl."
  }
];
function seedDemo(s, onDay, dayAgo2) {
  const rates = (k) => s.saveRates(Object.fromEntries([["24K", 12700], ["22K", 11650], ["18K", 9530], ["14K", 7430], ["S925", 210]].map(([p, r]) => [p, String(Math.round(r * k))])));
  if (!s.isSetUp()) {
    let serial = 0;
    const huid = () => `DEM${String(++serial).padStart(3, "0")}`;
    onDay(13);
    s.setup({ shop: { name: "Kesar & Moti Jewellers", address: "12 Sample Road, Mumbai 400001", state: "27", phone: "022 5550 0100" }, name: "Demo Owner", username: "owner", password: "demo1234" });
    const me = s.userForToken(s.login({ username: "owner", password: "demo1234" }));
    s.updateSettings({
      ...s.settings(),
      prefix: "KM",
      gst: "3",
      making_gst: "3",
      pan_limit: "200000",
      cash_limit: "200000",
      sell_online: true,
      deliver_note: "Insured delivery across India in 5 to 7 days. No extra charge.",
      upi_id: "sample@demo",
      bank_details: "Sample Bank, Demo branch\nAccount name: Kesar & Moti Jewellers\nAccount number: 0000 0000 0000\nIFSC: DEMO0000000",
      hours: "Monday to Saturday, 11 am to 8 pm",
      promises: "Hallmarked gold: Every gold piece carries its purity mark and HUID, and both are printed on your bill.\nExchange: Bring a piece back within 7 days with its bill and choose another.\nOld gold: We test and weigh it in front of you, and take its value off your bill.\nCare: Free cleaning and a check of the stone settings, once a year."
    });
    s.addUser({ name: "Demo Staff", username: "staff", password: "demo1234", role: "staff" });
    const people = [["Asha Example", "9800000001", "ABCDE1234F", "27"], ["Ravi Sample", "9800000002", "", "27"], ["Meena Demo", "9800000003", "FGHIJ5678K", "24"], ["Kiran Test", "9800000004", "", "27"]].map(([name, phone, pan, state2]) => s.addCustomer({ name, phone, pan, state: state2, address: "Sample address" }));
    const add = (name, category, purity2, gross, wastage, making_type, making_value, extra = {}) => s.addItem({ name, category, purity: purity2, gross, wastage, making_type, making_value, huid: huid(), supplier: "Sample Supplier", ...extra }, me).id;
    const sale = [
      add("Plain band ring", "Ring", "22K", "4.120", "3", "per_gram", "650"),
      add("Rope chain 20 inch", "Chain", "22K", "10.450", "4", "per_gram", "550"),
      add("Diamond cut studs", "Earrings", "18K", "3.300", "5", "per_gram", "900"),
      add("Kada bangle", "Bangle", "22K", "14.860", "4", "percent", "9"),
      add("Leaf pendant", "Pendant", "18K", "2.750", "3", "fixed", "2200")
    ];
    add("Box chain 18 inch", "Chain", "22K", "8.210", "3", "per_gram", "520");
    add("Daily wear bracelet", "Bracelet", "14K", "6.420", "3", "per_gram", "750");
    s.addItem({ name: "Silver leaf toe rings", category: "Ring", purity: "S925", gross: "9.400", making_type: "fixed", making_value: "650", supplier: "Sample Supplier", online: true, colour: "Silver" }, me);
    add("Silver anklets", "Anklet", "S925", "62.500", "0", "per_gram", "25", { huid: "" });
    for (const p of WEBSITE) s.addItem({ ...p, photo: `${p.photo}.jpg`, photo2: `${p.photo}-close.jpg`, photo3: `${p.photo}-side.jpg`, photo4: `${p.photo}-dark.jpg`, spin: `${p.photo}-spin.jpg`, huid: huid(), supplier: "Sample Supplier", online: true }, me);
    [[12, 0.985, 0, 1], [9, 0.99, 2, 0], [6, 1.005, 1, 3], [3, 0.997, 4, 2]].forEach(([ago, k2, item2, person], n) => {
      onDay(ago);
      rates(k2);
      s.createInvoice({
        customer_id: people[person],
        items: [sale[item2]],
        interstate: person === 2,
        payments: [{ mode: ["UPI", "Card", "Cash", "UPI"][n], amount: ["40000", "30000", "60000", "25000"][n] }],
        old_gold: n === 2 ? [{ description: "Old chain", purity: "22K", weight: "5.200", deduction: "4", rate: "11400" }] : []
      }, me);
    });
    onDay(2);
    s.addOrder({ customer_id: people[0], due_date: dayAgo2(-12), description: "Antique finish choker", purity: "22K", weight: "32", estimate: "480000", advance: "75000", mode: "UPI" }, me);
    s.addVisit({ name: "Ravi Sample", phone: "9800000002", visit_date: dayAgo2(-2), tags: ["G00018", "G00015"], note: "Coming with family after 5 pm" });
    const k = s.addKarigar({ name: "Sample Karigar", phone: "9800000009", speciality: "Necklaces" });
    s.addKarigarEntry(k, { type: "issue", purity: "24K", weight: "50", note: "For choker order" });
    s.addKarigarEntry(k, { type: "receive", purity: "22K", weight: "21.500", loss: "0.300", labour: "9500", note: "First half" });
  }
  const first = !s.webOrders().length;
  onDay(0);
  if (s.latestRates()["22K"]?.date !== s.today()) rates(1);
  if (first) {
    const chain = s.website().products.find((p) => p.name === "Silver leaf toe rings");
    if (chain) s.orderPaid(s.placeOrder({ tags: [chain.tag], name: "Meena Demo", phone: "9800000003", delivery: "ship", address: "4 Example Lane", city: "Surat", pincode: "395001", state: "24", pay_method: "upi", expected_total: chain.price.total }).key, { ref: "DEMO-SAMPLE-1" });
  }
}

// browser-demo/boot.js
var adapter = (sql) => ({
  exec: (q) => {
    sql.run(q);
  },
  prepare(q) {
    const st2 = sql.prepare(q);
    const all2 = (...a) => {
      st2.bind(a);
      const rows2 = [];
      while (st2.step()) rows2.push(st2.getAsObject());
      st2.reset();
      return rows2;
    };
    return { all: all2, get: (...a) => all2(...a)[0], run(...a) {
      all2(...a);
      return { lastInsertRowid: sql.exec("SELECT last_insert_rowid()")[0].values[0][0] };
    } };
  }
});
var SQL = await self.initSqlJs();
var dayAgo = (n) => indiaDate(new Date(Date.now() - n * 864e5));
var back = 0;
var service = createService(createDb(adapter(new SQL.Database())), { today: () => dayAgo(back), demo: true });
seedDemo(service, (n) => {
  back = n;
}, dayAgo);
var handle = createApi(service);
var token = "";
var realFetch = self.fetch;
self.fetch = async (url, init = {}) => {
  if (!String(url).startsWith("/api/")) return realFetch(url, init);
  const u = new URL(url, "http://demo");
  let status = 200, data;
  try {
    data = await handle({ method: init.method ?? "GET", path: u.pathname, query: Object.fromEntries(u.searchParams), body: init.body ? JSON.parse(init.body) : {}, token });
    if (data && "token" in data) {
      token = data.token;
      data = null;
    }
  } catch (e) {
    if (!(e instanceof AppError)) console.error(e);
    status = e.status ?? 500;
    data = { error: e instanceof AppError ? e.message : "Something went wrong." };
  }
  const text2 = JSON.stringify(data ?? { ok: true });
  return { ok: status < 400, status, json: async () => JSON.parse(text2) };
};
document.documentElement.classList.add("browser-demo");
if (self !== self.top) document.documentElement.classList.add("framed");
await Promise.resolve().then(() => (init_app(), app_exports));

})();
