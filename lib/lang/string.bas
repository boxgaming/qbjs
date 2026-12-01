Import Sys From "./system.bas"
Import JSArray From "./array.bas"
Option Explicit

Export FormatUsing, EndsWith, Includes, Match, PadEnd, PadStart
Export Replace, Search, Split, StartsWith, Trim, TrimEnd, TrimStart

Function EndsWith (ByVal s As String, searchStr As String)
    s = Sys.ToString(s)
    EndsWith = Sys.ToBoolean(Sys.Call(s.endsWith, s, searchStr))
End Function

Function FormatUsing
$If Javascript Then
    return QB.formatUsing.apply(QB, arguments);
$End If
End Function

Function Includes (ByVal s As String, searchStr As String)
    s = Sys.ToString(s)
    Includes = Sys.ToBoolean(Sys.Call(s.includes, s, searchStr))
End Function

Function Match (ByVal s As String, regex As String, g As Object)
    s = Sys.ToString(s)
    Dim jsresult As Object
    $If Javascript Then
        if (g == undefined) { g = 0; }
        jsresult = [];
        var matches = s.matchAll(new RegExp(regex, "g"));
        for (m of matches) {
            var value = null;
            if (typeof g == "string") { value = m.groups[g]; }
            else { value = m[g]; }
            if (value) { jsresult.push(value); }
        }
    $End If
    Match = JSArray.ToQBArray(jsresult)
End Function

Sub Match (ByVal s As String, regex As String, result() As String, g As Object)
    s = Sys.ToString(s)
    result = Match(s, regex, g)
End Function

Function PadEnd (ByVal s As String, targetLength As Integer, padStr As String)
    s = Sys.ToString(s)
    PadEnd = Sys.Call(s.padEnd, s, targetLength, padStr)
End Function

Function PadStart (ByVal s As String, targetLength As Integer, padStr As String)
    s = Sys.ToString(s)
    PadStart = Sys.Call(s.padStart, s, targetLength, padStr)
End Function

Function Replace (ByVal s As String, searchStr As String, replaceStr As String, regex As Integer)
    s = Sys.ToString(s)
    If regex Then
        Replace = Sys.Call(s.replace, s, Sys.Construct("RegExp", , searchStr, "g"), replaceStr)
    Else
        Replace = Sys.Call(s.replaceAll, s, searchStr, replaceStr)
    End If
End Function

Function Search (ByVal s As String, regex As String)
    s = Sys.ToString(s)
    Search = Sys.Call(s.search, s, Sys.Construct("RegExp", , regex, "g")) + 1
End Function

Function Split (ByVal s As String, delimiter As String, regex As Integer)
    s = Sys.ToString(s)
    If delimiter = undefined Then delimiter = ","
    Dim jsresult As Object
    If regex Then
        jsresult = Sys.Call(s.split, s, Sys.Construct("RegExp", , delimiter, "g"))
    Else
        jsresult = Sys.Call(s.split, s, delimiter)
    End If
    Split = JSArray.ToQBArray(jsresult)
End Function

Sub Split (ByVal s As String, delimiter As String, result() As String, regex As Integer)
    ReDim temp(0)
    temp = Split(s, delimiter, regex)

    Dim i As Integer
    ReDim result(UBound(temp))
    For i = 1 To UBound(temp)
        result(i) = temp(i)
    Next i
End Sub

Function StartsWith (ByVal s As String, searchStr As String)
    s = Sys.ToString(s)
    StartsWith = Sys.ToBoolean(Sys.Call(s.startsWith, s, searchStr))
End Function

Function Trim (ByVal s As String)
    s = Sys.ToString(s)
    Trim = Sys.Call(s.trim, s)
End Function

Function TrimEnd (ByVal s As String)
    s = Sys.ToString(s)
    TrimEnd = Sys.Call(s.trimEnd, s)
End Function

Function TrimStart (ByVal s As String)
    s = Sys.ToString(s)
    TrimStart = Sys.Call(s.trimStart, s)
End Function