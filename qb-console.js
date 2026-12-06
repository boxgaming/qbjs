function _QB() {
    // mininimal console-only implementation of the qb.js runtime library
    // initially used only for the qbc.js command line compiler
    var _rndSeed;
    var _vfs = {
        tokenizePath: function(path) {
            path = path.replaceAll("\\","/");
            let parts = path.split("/");
            parts.isFullpath = false;
            if (path.indexOf("/") == 0) {
                parts.isFullpath = true;
            }
            if (parts[0].match(/[A-Z|a-z]:/)) {
                parts.shift();
                parts.isFullpath = true;
            }
            if (parts[0] == "") {
                while (parts.length > 0 && parts[0] == "") {
                    parts.shift();
                }
            }
            if (parts.isFullpath && parts.length == 0) {
                parts.isRoot = true;
            }
            else {
                parts.isRoot = false;
            }
            return parts;
        },
        getParentPath: function(path) {
            var parts = this.tokenizePath(path);
            var path = "";
            if (parts.length < 2) {
                if (parts.isFullpath) { return "/"; }
                else { return ""; }
            }
            for (var i=0; i < parts.length-1; i++) {
                path += "/" + parts[i];
            }
            return path;
        },
        getFileName: function(path) {
            var parts = this.tokenizePath(path);
            return parts[parts.length-1];
        }
    }

    // Runtime Assertions
    function _assertParam(param, arg) {
        if (arg == undefined) { arg = 1; }
        if (param == undefined) { throw new Error("Method argument " + arg + " is required"); }
    }

    function _assertNumber(param, arg) {
        if (arg == undefined) { arg = 1; }
        if (param && param.rgba && typeof param.rgba == "function") {
            param = QB.func_Val(param);
        }
        if (isNaN(param)) { throw new Error("Number required for method argument " + arg); }
        return param;
    }

    // Array handling methods
    // ----------------------------------------------------
    function initArray(dimensions, obj) {
        var a = {};
        if (dimensions && dimensions.length > 0) {
            a._dimensions = dimensions;
        }
        else {
            // default to single dimension to support Dim myArray() syntax
            // for convenient hashtable declaration
            a._dimensions = [{l:0,u:1}];
        }
        a._newObj = { value: obj };
        return a;
    };

    function resizeArray (a, dimensions, obj, preserve) {
       if (!preserve) {
            var props = Object.getOwnPropertyNames(a);
            for (var i = 0; i < props.length; i++) {
                if (props[i] != "_newObj") {
                    delete a[props[i]];
                }
            }
        }
        if (dimensions && dimensions.length > 0) {
            a._dimensions = dimensions;
        }
        else {
            // default to single dimension to support Dim myArray() syntax
            // for convenient hashtable declaration
            a._dimensions = [{l:0,u:1}];
        }
    }

    function arrayValue(a, indexes) {
        var value = a;
        for (var i=0; i < indexes.length; i++) {
            if (value[indexes[i]] == undefined) {
                if (i == indexes.length-1) {
                    value[indexes[i]] = JSON.parse(JSON.stringify(a._newObj));
                }
                else {
                    value[indexes[i]] = {};
                }
            }
            value = value[indexes[i]];
        }

        return value;
    }

    function toBoolean (value) {
        return value ? -1 : 0;
    }

    function halt() {
        /*_haltedFlag = true;
        _runningFlag = false;
        _inputMode = false;
        GX.soundStopAll();
        toggleCursor(true);*/
    }

    function halted() {
        return false;
        //return _haltedFlag;
    };

    function autoLimit() {
        /*var timeElapsed = new Date() - _lastLimitTime;
        if (timeElapsed > 1000) { 
            _flushAllScreenCache();
            await GX.sleep(1);
            _lastLimitTime = new Date();
        }*/
    }

    function func_Abs(value) {
        value = _assertNumber(value);
        return Math.abs(value);
    }

    function func_Asc(value, pos) {
        _assertParam(value);
        if (pos == undefined) {
            pos = 0;
        }
        else {
            pos = _assertNumber(pos, 2);
            pos--; 
        }

        var c = String(value).charCodeAt(pos);
        return c;
    }

    function func_Chr(charCode) {
        charCode = _assertNumber(charCode);
        return String.fromCharCode(charCode);
    }

    function func_Command() {
        return "";
    }

    async function sub_Fetch (url, fetchRes) {
        const path = require("path");
        const fs = require("fs");
        try {
            // attempt to find file in local project directory
            const data = fs.readFileSync(url, 'utf8');
            fetchRes.ok = true;
            fetchRes.status = 200;
            fetchRes.text = data;
        }
        catch (e) {
            try {
                // look for the file in the standard lib location
                const data = fs.readFileSync(__dirname + path.sep + url, 'utf8');
                fetchRes.ok = true;
                fetchRes.status = 200;
                fetchRes.text = data;
            }
            catch (e2) {
                try {
                    // try to load from url
                    var response = await fetch(url);
                    var responseText = await(response.text());
                    fetchRes.ok = response.ok;
                    fetchRes.status = response.status;
                    fetchRes.statusText = response.statusText;
                    fetchRes.text = responseText;
                }
                catch (e3) {}
            }
        }
    }

    async function func_Fetch(url) {
        var fetchRes = {};
        await QB.sub_Fetch(url, fetchRes);
        return fetchRes;
    }

    function func_Hex(n) {
        n = _assertNumber(n);
        return Math.round(n).toString(16).toUpperCase();
    }

    function func_Left(value, n) {
        _assertParam(value, 1);
        n = _assertNumber(n, 2);
        return String(value).substring(0, n);
    }

    function func_InStr(arg1, arg2, arg3) {
        _assertParam(arg1, 1);
        _assertParam(arg2, 2);
        var startIndex = 0;
        var strSource = "";
        var strSearch = "";
        if (arg3 != undefined) {
            startIndex = arg1-1;
            strSource = String(arg2);
            strSearch = String(arg3);
        }
        else {
            strSource = String(arg1);
            strSearch = String(arg2);
        }
        return strSource.indexOf(strSearch, startIndex)+1;
    }

    function func__InStrRev(arg1, arg2, arg3) {
        _assertParam(arg1, 1);
        _assertParam(arg2, 2);
        var startIndex = +Infinity;
        var strSource = "";
        var strSearch = "";
        if (arg3 != undefined) {
            startIndex = arg1-1;
            strSource = String(arg2);
            strSearch = String(arg3);
        }
        else {
            strSource = String(arg1);
            strSearch = String(arg2);
        }
        return strSource.lastIndexOf(strSearch, startIndex)+1;
    }
    
    function func_LCase(value) {
        _assertParam(value);
        return String(value).toLowerCase();
    };

    function func_Left(value, n) {
        _assertParam(value, 1);
        n = _assertNumber(n, 2);
        return String(value).substring(0, n);
    }

    function func_Len(value) {
        _assertParam(value);
        return String(value).length;
    }

    function func_LTrim(value) {
        _assertParam(value);
        return String(value).trimStart();
    }

    function func_Mid(value, n, len) {
        _assertParam(value, 1);
        n = _assertNumber(n, 2);
        if (len == undefined) {
            return String(value).substring(n-1);
        }
        else {
            return String(value).substring(n-1, n+len-1);
        }
    }
 
    function func_Right(value, n) {
        _assertParam(value, 1);
        n = _assertNumber(n, 2);
        if (value == undefined) {
            return "";
        }
        var s = String(value);
        return s.substring(s.length-n, s.length);
    }

    function func__Round(value) {
        value = _assertNumber(value);
        if (value < 0) {
            return -Math.round(-value);
        } else {
            return Math.round(value);
        }
    }

    function func_Rnd(n) {
        if (n == undefined) {n = 1;}
        if (n != 0) {
            if (n < 0) {
                const buffer = new ArrayBuffer(8);
                const view = new DataView(buffer);  
                view.setFloat32(0, n, false);
                var m = view.getUint32(0);
                _rndSeed = (m & 0xFFFFFF) + ((m & 0xFF000000) >>> 24);
            }
            _rndSeed = (_rndSeed * 16598013 + 12820163) & 0xFFFFFF;
        }
        return _rndSeed / 0x1000000;
    }

    function func_RTrim(value) {
        _assertParam(value);
        return String(value).trimEnd();
    }

    function func_Str(value) {
        return String(value);
    }

    function func_Space(ccount) {
        ccount = _assertNumber(ccount);
        return QB.func_String(ccount, " ");
    }

    function func_String(ccount, s) {
        ccount = _assertNumber(ccount, 1);
        _assertParam(s, 2);
        if (typeof s === "string") {
            s = s.substring(0, 1);
        }
        else {
            s = String.fromCharCode(s);
        }
        return "".padStart(ccount, s);
    }

    function func__Trim(value) {
        _assertParam(value);
        return value.trim();
    }

    function func_UBound(a, dimension) {
        _assertParam(a);
        if (dimension == undefined) {
            dimension = 1;
        }
        else {
            dimension = _assertNumber(dimension, 2);
        }
        return a._dimensions[dimension-1].u;
    }

    function func_UCase(value) {
        _assertParam(value);
        return String(value).toUpperCase();
    }

    return {
        initArray: initArray,
        resizeArray: resizeArray,
        arrayValue: arrayValue,
        autoLimit: autoLimit,
        halt: halt,
        halted: halted,
        toBoolean: toBoolean,
        vfs: function() { return _vfs; },
        func_Abs: func_Abs,
        func_Asc: func_Asc,
        func_Chr: func_Chr,
        func_Command: func_Command,
        func_Fetch: func_Fetch,
        sub_Fetch: sub_Fetch,
        func_Hex: func_Hex,
        func_InStr: func_InStr,
        func__InStrRev: func__InStrRev,
        func_LCase: func_LCase,
        func_Left: func_Left,
        func_Len: func_Len,
        func_LTrim: func_LTrim,
        func_Mid: func_Mid,
        func_Right: func_Right,
        func__Round: func__Round,
        func_Rnd: func_Rnd,
        func_RTrim: func_RTrim,
        func_Space: func_Space,
        func_Str: func_Str,
        func_String: func_String,
        func__Trim: func__Trim,
        func_UBound: func_UBound,
        func_UCase: func_UCase
    };
}

module.exports.QB = _QB;