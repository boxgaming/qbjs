async function __qblib_lib_lang_system_bas() {
/* global constants: */ 
/* shared variables: */ 
/* static method variables: */ 
async function main() {

/* implicit variables: */ 
//// Option|Explicit
//// Export|Await|,||Call|,||Construct|,||IsRunning|,||SetTimeout|,||TypeOf|,||TimeInMillis
//// Export|ToFloat|,||ToInteger|,||ToBoolean|,||ToString
/* implicit variables: */ 
} await main();

async function func_Await(fn/*SINGLE*/,thisArg/*SINGLE*/) {
if (QB.halted()) { return; }; 
var Await = null;
/* implicit variables: */ 
//// $If|Javascript|Then
   //-------- BEGIN JS native code block --------
//// return|await|fn.apply(thisArg|,||Array.prototype.slice.call(arguments|,||2));
       return await fn.apply(thisArg, Array.prototype.slice.call(arguments, 2));
//// $End|If
   //-------- END JS native code block --------
return Await;
}
async function sub_Await(fn/*SINGLE*/,thisArg/*SINGLE*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
//// $If|Javascript|Then
   //-------- BEGIN JS native code block --------
//// await|fn.apply(thisArg|,||Array.prototype.slice.call(arguments|,||2));
       await fn.apply(thisArg, Array.prototype.slice.call(arguments, 2));
//// $End|If
   //-------- END JS native code block --------
}
async function func_Call(fn/*SINGLE*/,thisArg/*SINGLE*/) {
if (QB.halted()) { return; }; 
var Call = null;
/* implicit variables: */ 
//// $If|Javascript|Then
   //-------- BEGIN JS native code block --------
//// return|fn.apply(thisArg|,||Array.prototype.slice.call(arguments|,||2));
       return fn.apply(thisArg, Array.prototype.slice.call(arguments, 2));
//// $End|If
   //-------- END JS native code block --------
return Call;
}
async function sub_Call(fn/*SINGLE*/,thisArg/*SINGLE*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
//// $If|Javascript|Then
   //-------- BEGIN JS native code block --------
//// fn.apply(thisArg|,||Array.prototype.slice.call(arguments|,||2));
       fn.apply(thisArg, Array.prototype.slice.call(arguments, 2));
//// $End|If
   //-------- END JS native code block --------
}
async function func_Construct(className/*SINGLE*/,thisArg/*SINGLE*/) {
if (QB.halted()) { return; }; 
var Construct = null;
/* implicit variables: */ 
//// $If|Javascript|Then
   //-------- BEGIN JS native code block --------
//// if|(thisArg|=|=||undefined)|{|thisArg|=||globalThis;|}
       if (thisArg == undefined) { thisArg = globalThis; }
//// return|Reflect.construct(thisArg[className]|,||Array.prototype.slice.call(arguments|,||2));
       return Reflect.construct(thisArg[className], Array.prototype.slice.call(arguments, 2));
//// $End|If
   //-------- END JS native code block --------
return Construct;
}
async function func_TypeOf(o/*SINGLE*/) {
if (QB.halted()) { return; }; 
var TypeOf = null;
/* implicit variables: */ 
//// $If|Javascript|Then
   //-------- BEGIN JS native code block --------
//// return|typeof|o;
       return typeof o;
//// $End|If
   //-------- END JS native code block --------
return TypeOf;
}
async function func_IsRunning() {
if (QB.halted()) { return; }; 
var IsRunning = null;
/* implicit variables: */ 
//// $If|Javascript|Then
   //-------- BEGIN JS native code block --------
//// return|QB.toBoolean(QB.running());
       return QB.toBoolean(QB.running());
//// $End|If
   //-------- END JS native code block --------
return IsRunning;
}
async function sub_SetTimeout(fnCallback/*SUB*/,millis/*INTEGER*/) {
if (QB.halted()) { return; }; millis = Math.round(millis); 
/* implicit variables: */ 
//// $If|Javascript|Then
   //-------- BEGIN JS native code block --------
//// setTimeout(fnCallback|,||millis);
           setTimeout(fnCallback, millis);
//// $End|If
   //-------- END JS native code block --------
}
async function func_TimeInMillis() {
if (QB.halted()) { return; }; 
var TimeInMillis = null;
/* implicit variables: */ 
//// $If|Javascript|Then
   //-------- BEGIN JS native code block --------
//// return|Date.now();
       return Date.now();
//// $End|If
   //-------- END JS native code block --------
return TimeInMillis;
}
async function func_ToInteger(value/*SINGLE*/) {
if (QB.halted()) { return; }; 
var ToInteger = null;
/* implicit variables: */ 
//// $If|Javascript|Then
   //-------- BEGIN JS native code block --------
//// var|result|=||parseInt(value);
       var result = parseInt(value);
//// if|(isNaN(result))|{
       if (isNaN(result)) {
//// result|=||0;
           result = 0;
//// }
       }
//// return|result;
       return result;
//// $End|If
   //-------- END JS native code block --------
return ToInteger;
}
async function func_ToFloat(value/*SINGLE*/) {
if (QB.halted()) { return; }; 
var ToFloat = null;
/* implicit variables: */ 
//// $If|Javascript|Then
   //-------- BEGIN JS native code block --------
//// var|result|=||parseFloat(value);
       var result = parseFloat(value);
//// if|(isNaN(result))|{
       if (isNaN(result)) {
//// result|=||0;
           result = 0;
//// }
       }
//// return|result;
       return result;
//// $End|If
   //-------- END JS native code block --------
return ToFloat;
}
async function func_ToBoolean(value/*SINGLE*/) {
if (QB.halted()) { return; }; 
var ToBoolean = null;
/* implicit variables: */ 
//// $If|Javascript|Then
   //-------- BEGIN JS native code block --------
//// return|value|?|-|1|:|0;
       return value ? -1 : 0;
//// $End|If
   //-------- END JS native code block --------
return ToBoolean;
}
async function func_ToString(value/*SINGLE*/) {
if (QB.halted()) { return; }; 
var ToString = null;
/* implicit variables: */ 
//// $If|Javascript|Then
   //-------- BEGIN JS native code block --------
//// return|`${value}`;
       return `${value}`;
//// $End|If
   //-------- END JS native code block --------
return ToString;
}
return {
sub_Await: sub_Await,
func_Await: func_Await,
sub_Call: sub_Call,
func_Call: func_Call,
func_Construct: func_Construct,
func_IsRunning: func_IsRunning,
sub_SetTimeout: sub_SetTimeout,
func_TypeOf: func_TypeOf,
func_TimeInMillis: func_TimeInMillis,
func_ToFloat: func_ToFloat,
func_ToInteger: func_ToInteger,
func_ToBoolean: func_ToBoolean,
func_ToString: func_ToString,
};
}
async function __qblib_lib_io_fs_bas() {
/* global constants: */ const ALL  =    0; const   FILE  =    1; const   DIRECTORY  =    2; 
/* shared variables: */ 
/* static method variables: */ 
async function main() {

/* implicit variables: */ 
//// Option|Explicit
//// Const|ALL|=||0|,||FILE|=||1|,||DIRECTORY|=||2
//// Export|ALL|,||FILE|,||DIRECTORY
//// Export|ListDirectory|,||DownloadFile|,||UploadFile|,||ReadText|,||WriteText|,||GetFilename|,||GetParentPath|,||NormalizePath
/* implicit variables: */ 
} await main();

async function func_ListDirectory(dirpath/*STRING*/,listMode/*INTEGER*/) {
if (QB.halted()) { return; }; listMode = Math.round(listMode); 
var ListDirectory = null;
/* implicit variables: */ 
//// If|dirpath|=||undefined|Then
   if ( dirpath ==   undefined) {
//// dirpath|=||""
      dirpath = "";
//// End|If
   }
//// If|listMode|=||undefined|Then
   if ( listMode ==   undefined) {
//// listMode|=||ALL
      listMode = Math.round(  ALL );
//// End|If
   }
//// Dim|children|As|Object
   var children = {};  /* OBJECT */ 
//// $If|Javascript|Then
   //-------- BEGIN JS native code block --------
//// var|vfs|=||QB.vfs();
           var vfs = QB.vfs();
//// var|pnode|=||null;
           var pnode = null;
//// if|(dirpath|=|=||"")|{
           if (dirpath == "") {
//// pnode|=||QB.vfsCwd();
               pnode = QB.vfsCwd();
//// }
           }
//// else|{
           else {
//// pnode|=||vfs.getNode(dirpath|,||QB.vfsCwd());
               pnode = vfs.getNode(dirpath, QB.vfsCwd());
//// }
           }
//// if|(!pnode)|{
           if (!pnode) {
//// throw|Object.assign(new|Error("Path not found: ["|+||dirpath|+||"]")|,||{|_stackDepth:|1|});
               throw Object.assign(new Error("Path not found: [" + dirpath + "]"), { _stackDepth: 1 });
//// }
           }
//// var|mode|=||null;
           var mode = null;
//// if|(listMode|=|=||DIRECTORY)|{
           if (listMode == DIRECTORY) {
//// mode|=||vfs.DIRECTORY;
               mode = vfs.DIRECTORY;
//// }
           }
//// else|if|(listMode|=|=||FILE)|{
           else if (listMode == FILE) {
//// mode|=||vfs.FILE;
               mode = vfs.FILE;
//// }
           }
//// children|=||vfs.getChildren(pnode|,||mode);
           children = vfs.getChildren(pnode, mode);
//// $End|If
   //-------- END JS native code block --------
//// Dim|type|,||i|As|Integer
   var type = 0;  /* SINGLE */ var i = 0;  /* INTEGER */ 
//// Dim|results(children.length)|As|Object
   var results = QB.initArray([{l:0,u: children.length}], {});  /* OBJECT */ 
//// For|i|=||0|To|children.length|-||1
   var ___v0000000002 = 0; ___l0000000001: for ( i=  0; (1 > 0) ? ( i <=  children.length -  1) : ( i >=  children.length -  1);  i+=1) { if (QB.halted()) { return; } ___v0000000002++;   if (___v0000000002 % 100 == 0) { await QB.autoLimit(); }
//// results(i|+|1).name|=||children[i].name
      QB.arrayValue(results, [ i + 1]).value .name =  children[i].name;
//// $If|Javascript|Then
      //-------- BEGIN JS native code block --------
//// if|(children[i].type|=|=||vfs.FILE)|{
                  if (children[i].type == vfs.FILE) { 
//// type|=||FILE;
                      type = FILE;
//// }
                  }
//// else|{
                  else {
//// type|=||DIRECTORY;
                      type = DIRECTORY;
//// }
                  }
//// $End|If
      //-------- END JS native code block --------
//// results(i|+|1).type|=||type
      QB.arrayValue(results, [ i + 1]).value .type =  type;
//// Next|i
   } 
//// ListDirectory|=||results
   ListDirectory =  results;
return ListDirectory;
}
async function sub_DownloadFile(filepath/*STRING*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
//// $If|Javascript|Then
   //-------- BEGIN JS native code block --------
//// var|vfs|=||QB.vfs();
           var vfs = QB.vfs();
//// var|file|=||vfs.getNode(filepath|,||QB.vfsCwd());
           var file = vfs.getNode(filepath, QB.vfsCwd());
//// if|(!file||||file.type|!|=||vfs.FILE)|{
           if (!file || file.type != vfs.FILE) {
//// throw|Object.assign(new|Error("File not found: ["|+||filepath|+||"]")|,||{|_stackDepth:|1|});
               throw Object.assign(new Error("File not found: [" + filepath + "]"), { _stackDepth: 1 });
//// }
           }
//// await|QB.downloadFile(new|Blob([file.data])|,||file.name);
           await QB.downloadFile(new Blob([file.data]), file.name);
//// $End|If
   //-------- END JS native code block --------
}
async function sub_UploadFile(destpath/*STRING*/,filter/*STRING*/,fnCallback/*OBJECT*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
//// $If|Javascript|Then
   //-------- BEGIN JS native code block --------
//// var|vfs|=||QB.vfs();
           var vfs = QB.vfs();
//// var|parentDir|=||null;
           var parentDir = null;
//// if|(destpath|=|=||"/")|{
           if (destpath == "/") {
//// parentDir|=||QB.vfs().rootDirectory();
               parentDir = QB.vfs().rootDirectory();
//// destpath|=||"";
               destpath = "";
//// }
           }
//// else|if|(destpath|=|=||undefined||||destpath|=|=||"")|{
           else if (destpath == undefined || destpath == "") {
//// parentDir|=||QB.vfsCwd();
               parentDir = QB.vfsCwd();
//// }
           }
//// else|{
           else {
//// parentDir|=||vfs.getNode(destpath|,||QB.vfsCwd());
               parentDir = vfs.getNode(destpath, QB.vfsCwd());
//// if|(!parentDir)|{
               if (!parentDir) {
//// throw|Object.assign(new|Error("Path not found: ["|+||destpath|+||"]")|,||{|_stackDepth:|1|});
                   throw Object.assign(new Error("Path not found: [" + destpath + "]"), { _stackDepth: 1 });
//// }
               }
//// else|if|(parentDir|&&|parentDir.type|!|=||vfs.DIRECTORY)|{
               else if (parentDir && parentDir.type != vfs.DIRECTORY) {
//// throw|Object.assign(new|Error("Path is not a directory: ["|+||destpath|+||"]")|,||{|_stackDepth:|1|});
                   throw Object.assign(new Error("Path is not a directory: [" + destpath + "]"), { _stackDepth: 1 });
//// }
               }
//// }
           }
//// var|fileInput|=||document.getElementById("upload-file-input");
           var fileInput = document.getElementById("upload-file-input");
//// if|(fileInput|=|=||null)|{
           if (fileInput == null) {
//// fileInput|=||document.createElement("input");
               fileInput = document.createElement("input");
//// fileInput.id|=||"upload-file-input";
               fileInput.id = "upload-file-input";
//// fileInput.type|=||"file";
               fileInput.type = "file";
//// }
           }
//// fileInput.value|=||null;
           fileInput.value = null;
//// if|(filter|!|=||undefined)|{
           if (filter != undefined) {
//// fileInput.accept|=||filter;
               fileInput.accept = filter;
//// }
           }
//// fileInput.onchange|=||function(event)|{
           fileInput.onchange = function(event) {
//// if|(event.target.files.length|>|0)|{
               if (event.target.files.length > 0) {
//// var|f|=||event.target.files[0];
                   var f = event.target.files[0];
//// var|fr|=||new|FileReader();
                   var fr = new FileReader();
//// fr.onload|=||function()|{
                   fr.onload = function() {
//// var|file|=||vfs.createFile(f.name|,||parentDir);
                       var file = vfs.createFile(f.name, parentDir);
//// vfs.writeData(file|,||fr.result);
                       vfs.writeData(file, fr.result);
//// if|(fnCallback)|{
                       if (fnCallback) {
//// fnCallback(vfs.fullPath(file));
                           fnCallback(vfs.fullPath(file));
//// }
                       }
//// }
                   }
//// fr.readAsArrayBuffer(f);
                   fr.readAsArrayBuffer(f);
//// }
               }
//// };
           };
//// fileInput.click();
           fileInput.click();
//// $End|If
   //-------- END JS native code block --------
}
async function func_ReadText(filename/*STRING*/) {
if (QB.halted()) { return; }; 
var ReadText = null;
/* implicit variables: */ 
//// If|FileExists(filename)|Then
   if ((await QB.func__FileExists(  filename)) ) {
//// Dim|fh|As|Integer
      var fh = 0;  /* INTEGER */ 
//// fh|=||FreeFile
      fh = Math.round( QB.func_FreeFile() );
//// Open|filename|For|Binary|As|#fh
      await QB.sub_Open(filename, QB.BINARY, fh);
//// Dim|text|As|String
      var text = '';  /* STRING */ 
//// text|=||Space$(LOF(fh))
      text = (QB.func_Space( (QB.func_LOF(  fh))));
//// Get|#fh|,||,||text
      var ___v0000000003 = { value: text }; QB.sub_Get(fh, undefined, 'STRING', ___v0000000003); text = ___v0000000003.value;
//// Close|#fh
      QB.sub_Close(fh);
//// End|if
   }
//// ReadText|=||text
   ReadText =  text;
return ReadText;
}
async function sub_WriteText(filename/*STRING*/,text/*STRING*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
//// Dim|fh|As|Integer
   var fh = 0;  /* INTEGER */ 
//// fh|=||FreeFile
   fh = Math.round( QB.func_FreeFile() );
//// Open|filename|For|Binary|As|#fh
   await QB.sub_Open(filename, QB.BINARY, fh);
//// Put|#fh|,||,||text
   QB.sub_Put(fh, undefined, 'STRING', text);
//// Close|#fh
   QB.sub_Close(fh);
}
async function func_GetFilename(filepath/*STRING*/) {
if (QB.halted()) { return; }; 
var GetFilename = null;
/* implicit variables: */ 
//// $If|Javascript|Then
   //-------- BEGIN JS native code block --------
//// var|vfs|=||QB.vfs();
           var vfs = QB.vfs();
//// return|vfs.getFileName(filepath);
           return vfs.getFileName(filepath);
//// $End|If
   //-------- END JS native code block --------
return GetFilename;
}
async function func_GetParentPath(filepath/*STRING*/) {
if (QB.halted()) { return; }; 
var GetParentPath = null;
/* implicit variables: */ 
//// $If|Javascript|Then
   //-------- BEGIN JS native code block --------
//// var|vfs|=||QB.vfs();
           var vfs = QB.vfs();
//// return|vfs.getParentPath(filepath);
           return vfs.getParentPath(filepath);
//// $End|If
   //-------- END JS native code block --------
return GetParentPath;
}
async function func_NormalizePath(filepath/*STRING*/) {
if (QB.halted()) { return; }; 
var NormalizePath = null;
/* implicit variables: */ 
//// $If|Javascript|Then
   //-------- BEGIN JS native code block --------
//// filepath|=||filepath.replaceAll("\\\\"|,||"/");
           filepath = filepath.replaceAll("\\", "/"); 
//// var|prefix|=||"";
           var prefix = "";
//// if|(filepath.startsWith("http://"))|{|prefix|=||"http://"|}
           if      (filepath.startsWith("http://"))  { prefix = "http://" }
//// else|if|(filepath.startsWith("https://"))|{|prefix|=||"https://"|}
           else if (filepath.startsWith("https://")) { prefix = "https://" }
//// else|if|(filepath.startsWith("//"))|{|prefix|=||"//"|}
           else if (filepath.startsWith("//"))       { prefix = "//" }
//// else|if|(filepath.startsWith("/"))|{|prefix|=||"/"|}
           else if (filepath.startsWith("/"))        { prefix = "/" }
//// filepath|=||filepath.substring(prefix.length);
           filepath = filepath.substring(prefix.length);
//// var|parts|=||filepath.split("/");
           var parts = filepath.split("/"); 
//// var|stack|=||[];
           var stack = [];
//// for|(var|part|of|parts)|{
           for (var part of parts) {
//// if|(part|=|=|=||""||||part|=|=|=||".")|{
               if (part === "" || part === ".") {
//// continue;
                   continue;
//// }
               }
//// if|(part|=|=|=||"..")|{
               if (part === "..") {
//// if|(stack.length|>|0)|{
                   if (stack.length > 0) {
//// stack.pop();
                       stack.pop();
//// }
                   }
//// }|else|{
               } else {
//// stack.push(part);
                   stack.push(part);
//// }
               }
//// }
           }
//// return|prefix|+||stack.join("/");
           return prefix + stack.join("/");
//// $End|If
   //-------- END JS native code block --------
return NormalizePath;
}
return {
ALL: ALL,
FILE: FILE,
DIRECTORY: DIRECTORY,
func_ListDirectory: func_ListDirectory,
sub_DownloadFile: sub_DownloadFile,
sub_UploadFile: sub_UploadFile,
func_ReadText: func_ReadText,
sub_WriteText: sub_WriteText,
func_GetFilename: func_GetFilename,
func_GetParentPath: func_GetParentPath,
func_NormalizePath: func_NormalizePath,
};
}
async function __qblib_lib_lang_object_bas() {
/* global constants: */ 
/* shared variables: */ 
/* static method variables: */ 
async function main() {

/* implicit variables: */ 
//// Option|Explicit
//// Export|Assign|,||GetProperty|,||HasProperty|,||Keys|,||SetProperty|,||RemoveProperty
/* implicit variables: */ 
} await main();

async function sub_Assign(target/*OBJECT*/,source/*OBJECT*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
//// $If|Javascript|Then
   //-------- BEGIN JS native code block --------
//// Object.assign(target|,||source);
       Object.assign(target, source);
//// $End|If
   //-------- END JS native code block --------
}
async function func_GetProperty(obj/*OBJECT*/,pname/*STRING*/) {
if (QB.halted()) { return; }; 
var GetProperty = null;
/* implicit variables: */ 
//// $If|Javascript|Then
   //-------- BEGIN JS native code block --------
//// return|obj[pname];
       return obj[pname];
//// $End|If
   //-------- END JS native code block --------
return GetProperty;
}
async function func_HasProperty(obj/*OBJECT*/,pname/*STRING*/) {
if (QB.halted()) { return; }; 
var HasProperty = null;
/* implicit variables: */ 
//// $If|Javascript|Then
   //-------- BEGIN JS native code block --------
//// return|(obj[pname]|!|=||undefined)|?|-|1|:|0;
       return (obj[pname] != undefined) ? -1 : 0;
//// $End|If
   //-------- END JS native code block --------
return HasProperty;
}
async function func_Keys(obj/*OBJECT*/) {
if (QB.halted()) { return; }; 
var Keys = null;
/* implicit variables: */ 
//// Dim|k|As|Object
   var k = {};  /* OBJECT */ 
//// $If|Javascript|Then
   //-------- BEGIN JS native code block --------
//// k|=||Object.keys(obj);
       k = Object.keys(obj);
//// $End|If
   //-------- END JS native code block --------
//// Dim|i|As|Integer
   var i = 0;  /* INTEGER */ 
//// Dim|results(k.length)|As|Object
   var results = QB.initArray([{l:0,u: k.length}], {});  /* OBJECT */ 
//// For|i|=||0|To|k.length|-||1
   var ___v0000000005 = 0; ___l0000000004: for ( i=  0; (1 > 0) ? ( i <=  k.length -  1) : ( i >=  k.length -  1);  i+=1) { if (QB.halted()) { return; } ___v0000000005++;   if (___v0000000005 % 100 == 0) { await QB.autoLimit(); }
//// results(i|+|1)|=||k[i]
      QB.arrayValue(results, [ i + 1]).value =  k[i];
//// Next|i
   } 
//// Keys|=||results
   Keys =  results;
return Keys;
}
async function sub_SetProperty(obj/*OBJECT*/,pname/*STRING*/,pvalue/*OBJECT*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
//// $If|Javascript|Then
   //-------- BEGIN JS native code block --------
//// obj[pname]|=||pvalue;
       obj[pname] = pvalue;
//// $End|If
   //-------- END JS native code block --------
}
async function sub_RemoveProperty(obj/*OBJECT*/,pname/*STRING*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
//// $If|Javascript|Then
   //-------- BEGIN JS native code block --------
//// delete|obj[pname];
       delete obj[pname];
//// $End|If
   //-------- END JS native code block --------
}
return {
sub_Assign: sub_Assign,
func_GetProperty: func_GetProperty,
func_HasProperty: func_HasProperty,
func_Keys: func_Keys,
sub_SetProperty: sub_SetProperty,
sub_RemoveProperty: sub_RemoveProperty,
};
}
async function __qblib_lib_lang_array_bas() {
/* global constants: */ 
/* shared variables: */ 
/* static method variables: */ 
async function main() {

/* implicit variables: */ 
//// Export|At|,||Clear|,||Concat|,||Create|,||Every|,||Fill|,||Filter|,||IndexOf|,
//// Export|Insert|,||Item|,||IsJSArray|,||IsQBArray|,||Join|,||LastIndexOf|,||Length
//// Export|Pop|,||Push|As|Add|,||Push|,||Reduce|,||ReduceRight|,||Remove|,||Reverse
//// Export|Shift|,||Slice|,||Sort|,||Splice|,||Unshift|,||ToQBArray
/* implicit variables: */ 
} await main();

async function func_At(a/*OBJECT*/,index/*INTEGER*/) {
if (QB.halted()) { return; }; index = Math.round(index); 
var At = null;
/* implicit variables: */ 
//// $If|Javascript|Then
   //-------- BEGIN JS native code block --------
//// return|a.at(index);
       return a.at(index);
//// $End|If
   //-------- END JS native code block --------
return At;
}
async function sub_Clear(a/*OBJECT*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
//// a.length|=||0
   a.length =  0;
}
async function func_Concat(a/*OBJECT*/) {
if (QB.halted()) { return; }; 
var Concat = null;
/* implicit variables: */ var a2 = 0;  /* SINGLE */ var a2 = QB.initArray([{l:0,u: 10}], 0);  /* SINGLE */ 
//// Dim|As|Integer|i|,||j|,||isArray
   var i = 0;  /* INTEGER */ var j = 0;  /* INTEGER */ var isArray = 0;  /* INTEGER */ 
//// For|j|=||1|To|arguments.length|-||1
   var ___v0000000007 = 0; ___l0000000006: for ( j=  1; (1 > 0) ? ( j <=  arguments.length -  1) : ( j >=  arguments.length -  1);  j+=1) { if (QB.halted()) { return; } ___v0000000007++;   if (___v0000000007 % 100 == 0) { await QB.autoLimit(); }
//// a2|=||arguments[j]
      a2 =  arguments[j];
//// If|IsJSArray(a2)|Then
      if ((await func_IsJSArray(  a2)) ) {
//// $If|Javascript|Then
         //-------- BEGIN JS native code block --------
//// a|=||a.concat(a2);
                     a = a.concat(a2);
//// $End|If
         //-------- END JS native code block --------
//// ElseIf|a2._dimensions|Then
      } else if ( a2._dimensions) {
//// Dim|i|As|Integer
         var i = 0;  /* INTEGER */ 
//// For|i|=||1|To|UBound(a2)
         var ___v0000000009 = 0; ___l0000000008: for ( i=  1; (1 > 0) ? ( i <= (QB.func_UBound(  a2))) : ( i >= (QB.func_UBound(  a2)));  i+=1) { if (QB.halted()) { return; } ___v0000000009++;   if (___v0000000009 % 100 == 0) { await QB.autoLimit(); }
//// Push|a|,||a2(i)
            await sub_Push(  a,   QB.arrayValue(a2, [ i]).value);
//// Next|i
         } 
//// Else
      } else {
//// Push|a|,||a2
         await sub_Push(  a,    a2);
//// End|If
      }
//// Next|i
   } 
//// Concat|=||a
   Concat =  a;
return Concat;
}
async function func_Create() {
if (QB.halted()) { return; }; 
var Create = null;
/* implicit variables: */ var a2 = 0;  /* SINGLE */ 
//// Dim|i|As|Integer
   var i = 0;  /* INTEGER */ 
//// Dim|a|As|Object
   var a = {};  /* OBJECT */ 
//// a|=||[]
   a =  [];
//// For|i|=||0|To|arguments.length|-|1
   var ___v000000000B = 0; ___l000000000A: for ( i=  0; (1 > 0) ? ( i <=  arguments.length - 1) : ( i >=  arguments.length - 1);  i+=1) { if (QB.halted()) { return; } ___v000000000B++;   if (___v000000000B % 100 == 0) { await QB.autoLimit(); }
//// a2|=||arguments[i];
      a2 =  arguments[i];;
//// a|=||Concat(a|,||a2)
      a = (await func_Concat(  a,    a2));
//// Next|i
   } 
//// Create|=||a
   Create =  a;
return Create;
}
async function func_Every(a/*OBJECT*/,fn/*FUNCTION*/) {
if (QB.halted()) { return; }; 
var Every = null;
/* implicit variables: */ 
//// fn|=||PrepareCallback(fn)
   fn = (await func_PrepareCallback(  fn));
//// $If|Javascript|Then
   //-------- BEGIN JS native code block --------
//// return|QB.toBoolean(a.every(fn));
       return QB.toBoolean(a.every(fn));    
//// $End|If
   //-------- END JS native code block --------
return Every;
}
async function func_Fill(a/*OBJECT*/,value/*SINGLE*/,start/*SINGLE*/,end/*SINGLE*/) {
if (QB.halted()) { return; }; 
var Fill = null;
/* implicit variables: */ 
//// $If|Javascript|Then
   //-------- BEGIN JS native code block --------
//// return|a.fill(value|,||start|,||end);
       return a.fill(value, start, end);
//// $End|If
   //-------- END JS native code block --------
return Fill;
}
async function func_Filter(a/*OBJECT*/,fn/*FUNCTION*/) {
if (QB.halted()) { return; }; 
var Filter = null;
/* implicit variables: */ 
//// fn|=||PrepareCallback(fn)
   fn = (await func_PrepareCallback(  fn));
//// $If|Javascript|Then
   //-------- BEGIN JS native code block --------
//// return|a.filter(fn);
       return a.filter(fn);
//// $End|If
   //-------- END JS native code block --------
return Filter;
}
async function func_IndexOf(a/*OBJECT*/,searchElement/*SINGLE*/,fromIndex/*SINGLE*/) {
if (QB.halted()) { return; }; 
var IndexOf = null;
/* implicit variables: */ 
//// $If|Javascript|Then
   //-------- BEGIN JS native code block --------
//// return|a.indexOf(searchElement|,||fromIndex);
       return a.indexOf(searchElement, fromIndex);
//// $End|If
   //-------- END JS native code block --------
return IndexOf;
}
async function func_IsJSArray(a/*SINGLE*/) {
if (QB.halted()) { return; }; 
var IsJSArray = null;
/* implicit variables: */ 
//// $If|Javascript|Then
   //-------- BEGIN JS native code block --------
//// return|QB.toBoolean(Array.isArray(a));
       return QB.toBoolean(Array.isArray(a));
//// $End|If
   //-------- END JS native code block --------
return IsJSArray;
}
async function func_IsQBArray(a/*SINGLE*/) {
if (QB.halted()) { return; }; 
var IsQBArray = null;
/* implicit variables: */ 
//// Dim|result|As|Integer
   var result = 0;  /* INTEGER */ 
//// If|a._dimensions|Then
   if ( a._dimensions) {
//// result|=||-||1
      result = Math.round(  -  1 );
//// End|If
   }
//// IsQBArray|=||result
   IsQBArray =  result;
return IsQBArray;
}
async function sub_Insert(a/*OBJECT*/,index/*INTEGER*/) {
if (QB.halted()) { return; }; index = Math.round(index); 
/* implicit variables: */ 
//// $If|Javascript|Then
   //-------- BEGIN JS native code block --------
//// var|values|=||Array.from(arguments).slice(2);
       var values = Array.from(arguments).slice(2);
//// a.splice(index|,||0|,||values);
       a.splice(index, 0, values);
//// $End|If
   //-------- END JS native code block --------
}
async function func_Item(a/*OBJECT*/,index/*INTEGER*/) {
if (QB.halted()) { return; }; index = Math.round(index); 
var Item = null;
/* implicit variables: */ 
//// $If|Javascript|Then
   //-------- BEGIN JS native code block --------
//// return|a[index];
       return a[index];
//// $End|If
   //-------- END JS native code block --------
return Item;
}
async function func_Join(a/*OBJECT*/,separator/*SINGLE*/) {
if (QB.halted()) { return; }; 
var Join = null;
/* implicit variables: */ 
//// $If|Javascript|Then
   //-------- BEGIN JS native code block --------
//// return|a.join(separator);
       return a.join(separator);
//// $End|If
   //-------- END JS native code block --------
return Join;
}
async function func_LastIndexOf(a/*OBJECT*/,searchElement/*SINGLE*/,fromIndex/*SINGLE*/) {
if (QB.halted()) { return; }; 
var LastIndexOf = null;
/* implicit variables: */ 
//// $If|Javascript|Then
   //-------- BEGIN JS native code block --------
//// if|(fromIndex|=|=||undefined)|{|fromIndex|=||a.length;|}
       if (fromIndex == undefined) { fromIndex = a.length; }
//// return|a.lastIndexOf(searchElement|,||fromIndex);
       return a.lastIndexOf(searchElement, fromIndex);
//// $End|If
   //-------- END JS native code block --------
return LastIndexOf;
}
async function func_Length(a/*OBJECT*/) {
if (QB.halted()) { return; }; 
var Length = null;
/* implicit variables: */ 
//// Length|=||0
   Length =  0;
//// If|a.length|Then
   if ( a.length) {
//// Length|=||a.length
      Length =  a.length;
//// End|If
   }
return Length;
}
async function func_Pop(a/*OBJECT*/) {
if (QB.halted()) { return; }; 
var Pop = null;
/* implicit variables: */ 
//// $If|Javascript|Then
   //-------- BEGIN JS native code block --------
//// return|a.pop();
       return a.pop();
//// $End|If
   //-------- END JS native code block --------
return Pop;
}
async function sub_Push(a/*OBJECT*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
//// Dim|i|As|Integer
   var i = 0;  /* INTEGER */ 
//// For|i|=||1|To|arguments.length|-||1
   var ___v000000000D = 0; ___l000000000C: for ( i=  1; (1 > 0) ? ( i <=  arguments.length -  1) : ( i >=  arguments.length -  1);  i+=1) { if (QB.halted()) { return; } ___v000000000D++;   if (___v000000000D % 100 == 0) { await QB.autoLimit(); }
//// $If|Javascript|Then
      //-------- BEGIN JS native code block --------
//// a.push(arguments[i]);
              a.push(arguments[i]);
//// $End|If
      //-------- END JS native code block --------
//// Next|i
   } 
}
async function func_Reduce(a/*OBJECT*/,fn/*FUNCTION*/,initialValue/*SINGLE*/) {
if (QB.halted()) { return; }; 
var Reduce = null;
/* implicit variables: */ 
//// fn|=||PrepareCallback(fn)
   fn = (await func_PrepareCallback(  fn));
//// $If|Javascript|Then
   //-------- BEGIN JS native code block --------
//// if|(initialValue|=|=||undefined)|{
       if (initialValue == undefined) { 
//// return|a.reduce(fn);
           return a.reduce(fn);
//// }
       }
//// else|{
       else {
//// return|a.reduce(fn|,||initialValue);
           return a.reduce(fn, initialValue);
//// }
       }
//// $End|If
   //-------- END JS native code block --------
return Reduce;
}
async function func_ReduceRight(a/*OBJECT*/,fn/*FUNCTION*/,initialValue/*SINGLE*/) {
if (QB.halted()) { return; }; 
var ReduceRight = null;
/* implicit variables: */ 
//// fn|=||PrepareCallback(fn)
   fn = (await func_PrepareCallback(  fn));
//// $If|Javascript|Then
   //-------- BEGIN JS native code block --------
//// if|(initialValue|=|=||undefined)|{
       if (initialValue == undefined) { 
//// return|a.reduceRight(fn);
           return a.reduceRight(fn);
//// }
       }
//// else|{
       else {
//// return|a.reduceRight(fn|,||initialValue);
           return a.reduceRight(fn, initialValue);
//// }
       }
//// $End|If
   //-------- END JS native code block --------
return ReduceRight;
}
async function sub_Remove(a/*OBJECT*/,start/*SINGLE*/,deleteCount/*SINGLE*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
//// If|deleteCount|=||undefined|Then
   if ( deleteCount ==   undefined) {
//// deleteCount|=||1
      deleteCount =  1;
//// End|If
   }
//// $If|Javascript|Then
   //-------- BEGIN JS native code block --------
//// a.splice(start|,||deleteCount);
       a.splice(start, deleteCount);
//// $End|If
   //-------- END JS native code block --------
}
async function sub_Reverse(a/*OBJECT*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
//// $If|Javascript|Then
   //-------- BEGIN JS native code block --------
//// a.reverse();
       a.reverse();
//// $End|If
   //-------- END JS native code block --------
}
async function func_Shift(a/*OBJECT*/) {
if (QB.halted()) { return; }; 
var Shift = null;
/* implicit variables: */ 
//// $If|Javascript|Then
   //-------- BEGIN JS native code block --------
//// return|a.shift();
       return a.shift();
//// $End|If
   //-------- END JS native code block --------
return Shift;
}
async function func_Slice(a/*SINGLE*/,start/*SINGLE*/,end/*SINGLE*/) {
if (QB.halted()) { return; }; 
var Slice = null;
/* implicit variables: */ 
//// $If|Javascript|Then
   //-------- BEGIN JS native code block --------
//// return|a.slice(start|,||end);
       return a.slice(start, end);
//// $End|If
   //-------- END JS native code block --------
return Slice;
}
async function sub_Sort(a/*OBJECT*/,sortFn/*FUNCTION*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
//// If|sortFn|<>||undefined|Then
   if ( sortFn !=   undefined) {
//// sortFn|=||PrepareCallback(sortFn)
      sortFn = (await func_PrepareCallback(  sortFn));
//// End|If
   }
//// $If|Javascript|Then
   //-------- BEGIN JS native code block --------
//// a.sort(sortFn);
       a.sort(sortFn);
//// $End|If
   //-------- END JS native code block --------
}
async function sub_Splice(a/*OBJECT*/,index/*INTEGER*/,deleteCount/*SINGLE*/) {
if (QB.halted()) { return; }; index = Math.round(index); 
/* implicit variables: */ 
//// $If|Javascript|Then
   //-------- BEGIN JS native code block --------
//// var|values|=||Array.from(arguments).slice(3);
       var values = Array.from(arguments).slice(3);
//// a.splice(index|,||deleteCount|,||values);
       a.splice(index, deleteCount, values);
//// $End|If
   //-------- END JS native code block --------
}
async function sub_Unshift(a/*OBJECT*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
//// Dim|i|As|Integer
   var i = 0;  /* INTEGER */ 
//// For|i|=||arguments.length|-||1|To|1|Step|-|1
   var ___v000000000F = 0; ___l000000000E: for ( i=  arguments.length -  1; ( - 1 > 0) ? ( i <=  1) : ( i >=  1);  i+= - 1) { if (QB.halted()) { return; } ___v000000000F++;   if (___v000000000F % 100 == 0) { await QB.autoLimit(); }
//// $If|Javascript|Then
      //-------- BEGIN JS native code block --------
//// a.unshift(arguments[i]);
              a.unshift(arguments[i]);
//// $End|If
      //-------- END JS native code block --------
//// Next|i
   } 
}
async function func_ToQBArray(a/*OBJECT*/) {
if (QB.halted()) { return; }; 
var ToQBArray = null;
/* implicit variables: */ 
//// Dim|qbArray(a.length)
   var qbArray = QB.initArray([{l:0,u: a.length}], 0);  /* SINGLE */ 
//// Dim|i|As|Integer
   var i = 0;  /* INTEGER */ 
//// For|i|=||1|To|a.length
   var ___v0000000011 = 0; ___l0000000010: for ( i=  1; (1 > 0) ? ( i <=  a.length) : ( i >=  a.length);  i+=1) { if (QB.halted()) { return; } ___v0000000011++;   if (___v0000000011 % 100 == 0) { await QB.autoLimit(); }
//// qbArray(i)|=||a[i|-|1]
      QB.arrayValue(qbArray, [ i]).value =  a[i - 1];
//// Next|i
   } 
//// ToQBArray|=||qbArray
   ToQBArray =  qbArray;
return ToQBArray;
}
async function func_PrepareCallback(fn/*FUNCTION*/) {
if (QB.halted()) { return; }; 
var PrepareCallback = null;
/* implicit variables: */ 
//// $If|Javascript|Then
   //-------- BEGIN JS native code block --------
//// var|fs|=||fn.toString();
       var fs = fn.toString();
//// var|pstart|=||fs.indexOf("(")
       var pstart = fs.indexOf("(")
//// var|pend|=||fs.indexOf(")")
       var pend = fs.indexOf(")")
//// var|paramstr|=||fs.substring(pstart|+|1|,||pend|-|1);
       var paramstr = fs.substring(pstart+1, pend-1);
//// var|params|=||paramstr.split(",");
       var params = paramstr.split(",");
//// for|(var|i|=|0;|i|<|params.length;|i|+|+|)|{
       for (var i=0; i < params.length; i++) {
//// var|idx|=||params[i].indexOf("/");
           var idx = params[i].indexOf("/");
//// params[i]|=||params[i].substring(0|,||idx);
           params[i] = params[i].substring(0, idx);
//// }
       }
//// var|bstart|=||fs.indexOf("{");
       var bstart = fs.indexOf("{");
//// var|bend|=||fs.lastIndexOf("}");
       var bend = fs.lastIndexOf("}");
//// var|body|=||fs.substring(bstart|+|1|,||bend|-|1);
       var body = fs.substring(bstart+1, bend-1);
//// if|(params.length|=|=||1)|{|return|new|Function(params[0]|,||body);|}
       if      (params.length == 1) { return new Function(params[0], body); }
//// else|if|(params.length|=|=||2)|{|return|new|Function(params[0]|,||params[1]|,||body);|}
       else if (params.length == 2) { return new Function(params[0], params[1], body); }
//// else|if|(params.length|=|=||3)|{|return|new|Function(params[0]|,||params[1]|,||params[2]|,||body);|}
       else if (params.length == 3) { return new Function(params[0], params[1], params[2], body); }
//// else|if|(params.length|=|=||4)|{|return|new|Function(params[0]|,||params[1]|,||params[2]|,||params[3]|,||body);|}
       else if (params.length == 4) { return new Function(params[0], params[1], params[2], params[3], body); }
//// $End|If
   //-------- END JS native code block --------
return PrepareCallback;
}
return {
func_At: func_At,
sub_Clear: sub_Clear,
func_Concat: func_Concat,
func_Create: func_Create,
func_Every: func_Every,
func_Fill: func_Fill,
func_Filter: func_Filter,
func_IndexOf: func_IndexOf,
sub_Insert: sub_Insert,
func_Item: func_Item,
func_IsJSArray: func_IsJSArray,
func_IsQBArray: func_IsQBArray,
func_Join: func_Join,
func_LastIndexOf: func_LastIndexOf,
func_Length: func_Length,
func_Pop: func_Pop,
sub_Add: sub_Push,
sub_Push: sub_Push,
func_Reduce: func_Reduce,
func_ReduceRight: func_ReduceRight,
sub_Remove: sub_Remove,
sub_Reverse: sub_Reverse,
func_Shift: func_Shift,
func_Slice: func_Slice,
sub_Sort: sub_Sort,
sub_Splice: sub_Splice,
sub_Unshift: sub_Unshift,
func_ToQBArray: func_ToQBArray,
};
}
async function __qblib_lib_lang_string_bas() {
var Sys = await __qblib_lib_lang_system_bas();
var JSArray = await __qblib_lib_lang_array_bas();
/* global constants: */ 
/* shared variables: */ 
/* static method variables: */ 
async function main() {

/* implicit variables: */ 
//// Option|Explicit
//// Export|FormatUsing|,||EndsWith|,||Includes|,||Match|,||PadEnd|,||PadStart
//// Export|Replace|,||Search|,||Split|,||StartsWith|,||Trim|,||TrimEnd|,||TrimStart
/* implicit variables: */ 
} await main();

async function func_EndsWith(s/*STRING*/,searchStr/*STRING*/) {
if (QB.halted()) { return; }; 
var EndsWith = null;
/* implicit variables: */ 
//// s|=||Sys.ToString(s)
   s = (await Sys.func_ToString(  s));
//// EndsWith|=||Sys.ToBoolean(Sys.Call(s.endsWith|,||s|,||searchStr))
   EndsWith = (await Sys.func_ToBoolean( (await Sys.func_Call(  s.endsWith,    s,    searchStr))));
return EndsWith;
}
async function func_FormatUsing() {
if (QB.halted()) { return; }; 
var FormatUsing = null;
/* implicit variables: */ 
//// $If|Javascript|Then
   //-------- BEGIN JS native code block --------
//// return|QB.formatUsing.apply(QB|,||arguments);
       return QB.formatUsing.apply(QB, arguments);
//// $End|If
   //-------- END JS native code block --------
return FormatUsing;
}
async function func_Includes(s/*STRING*/,searchStr/*STRING*/) {
if (QB.halted()) { return; }; 
var Includes = null;
/* implicit variables: */ 
//// s|=||Sys.ToString(s)
   s = (await Sys.func_ToString(  s));
//// Includes|=||Sys.ToBoolean(Sys.Call(s.includes|,||s|,||searchStr))
   Includes = (await Sys.func_ToBoolean( (await Sys.func_Call(  s.includes,    s,    searchStr))));
return Includes;
}
async function func_Match(s/*STRING*/,regex/*STRING*/,g/*OBJECT*/) {
if (QB.halted()) { return; }; 
var Match = null;
/* implicit variables: */ 
//// s|=||Sys.ToString(s)
   s = (await Sys.func_ToString(  s));
//// Dim|jsresult|As|Object
   var jsresult = {};  /* OBJECT */ 
//// $If|Javascript|Then
   //-------- BEGIN JS native code block --------
//// if|(g|=|=||undefined)|{|g|=||0;|}
           if (g == undefined) { g = 0; }
//// jsresult|=||[];
           jsresult = [];
//// var|matches|=||s.matchAll(new|RegExp(regex|,||"g"));
           var matches = s.matchAll(new RegExp(regex, "g"));
//// for|(m|of|matches)|{
           for (m of matches) {
//// var|value|=||null;
               var value = null;
//// if|(typeof|g|=|=||"string")|{|value|=||m.groups[g];|}
               if (typeof g == "string") { value = m.groups[g]; }
//// else|{|value|=||m[g];|}
               else { value = m[g]; }
//// if|(value)|{|jsresult.push(value);|}
               if (value) { jsresult.push(value); }
//// }
           }
//// $End|If
   //-------- END JS native code block --------
//// Match|=||JSArray.ToQBArray(jsresult)
   Match = (await JSArray.func_ToQBArray(  jsresult));
return Match;
}
async function sub_Match(s/*STRING*/,regex/*STRING*/,result/*STRING*/,g/*OBJECT*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
//// s|=||Sys.ToString(s)
   s = (await Sys.func_ToString(  s));
//// result|=||Match(s|,||regex|,||g)
   result = (await func_Match(  s,    regex,    g));
}
async function func_PadEnd(s/*STRING*/,targetLength/*INTEGER*/,padStr/*STRING*/) {
if (QB.halted()) { return; }; targetLength = Math.round(targetLength); 
var PadEnd = null;
/* implicit variables: */ 
//// s|=||Sys.ToString(s)
   s = (await Sys.func_ToString(  s));
//// PadEnd|=||Sys.Call(s.padEnd|,||s|,||targetLength|,||padStr)
   PadEnd = (await Sys.func_Call(  s.padEnd,    s,    targetLength,    padStr));
return PadEnd;
}
async function func_PadStart(s/*STRING*/,targetLength/*INTEGER*/,padStr/*STRING*/) {
if (QB.halted()) { return; }; targetLength = Math.round(targetLength); 
var PadStart = null;
/* implicit variables: */ 
//// s|=||Sys.ToString(s)
   s = (await Sys.func_ToString(  s));
//// PadStart|=||Sys.Call(s.padStart|,||s|,||targetLength|,||padStr)
   PadStart = (await Sys.func_Call(  s.padStart,    s,    targetLength,    padStr));
return PadStart;
}
async function func_Replace(s/*STRING*/,searchStr/*STRING*/,replaceStr/*STRING*/,regex/*INTEGER*/) {
if (QB.halted()) { return; }; regex = Math.round(regex); 
var Replace = null;
/* implicit variables: */ 
//// s|=||Sys.ToString(s)
   s = (await Sys.func_ToString(  s));
//// If|regex|Then
   if ( regex) {
//// Replace|=||Sys.Call(s.replace|,||s|,||Sys.Construct("RegExp"|,||,||searchStr|,||"g")|,||replaceStr)
      Replace = (await Sys.func_Call(  s.replace,    s,   (await Sys.func_Construct( "RegExp" , undefined,    searchStr,   "g")) ,    replaceStr));
//// Else
   } else {
//// Replace|=||Sys.Call(s.replaceAll|,||s|,||searchStr|,||replaceStr)
      Replace = (await Sys.func_Call(  s.replaceAll,    s,    searchStr,    replaceStr));
//// End|If
   }
return Replace;
}
async function func_Search(s/*STRING*/,regex/*STRING*/) {
if (QB.halted()) { return; }; 
var Search = null;
/* implicit variables: */ 
//// s|=||Sys.ToString(s)
   s = (await Sys.func_ToString(  s));
//// Search|=||Sys.Call(s.search|,||s|,||Sys.Construct("RegExp"|,||,||regex|,||"g"))|+||1
   Search = (await Sys.func_Call(  s.search,    s,   (await Sys.func_Construct( "RegExp" , undefined,    regex,   "g"))))  +  1;
return Search;
}
async function func_Split(s/*STRING*/,delimiter/*STRING*/,regex/*INTEGER*/) {
if (QB.halted()) { return; }; regex = Math.round(regex); 
var Split = null;
/* implicit variables: */ 
//// s|=||Sys.ToString(s)
   s = (await Sys.func_ToString(  s));
//// If|delimiter|=||undefined|Then
   if ( delimiter ==   undefined) {
//// delimiter|=||","
      delimiter = ",";
//// End|If
   }
//// Dim|jsresult|As|Object
   var jsresult = {};  /* OBJECT */ 
//// If|regex|Then
   if ( regex) {
//// jsresult|=||Sys.Call(s.split|,||s|,||Sys.Construct("RegExp"|,||,||delimiter|,||"g"))
      jsresult = (await Sys.func_Call(  s.split,    s,   (await Sys.func_Construct( "RegExp" , undefined,    delimiter,   "g"))));
//// Else
   } else {
//// jsresult|=||Sys.Call(s.split|,||s|,||delimiter)
      jsresult = (await Sys.func_Call(  s.split,    s,    delimiter));
//// End|If
   }
//// Split|=||JSArray.ToQBArray(jsresult)
   Split = (await JSArray.func_ToQBArray(  jsresult));
return Split;
}
async function sub_Split(s/*STRING*/,delimiter/*STRING*/,result/*STRING*/,regex/*INTEGER*/) {
if (QB.halted()) { return; }; regex = Math.round(regex); 
/* implicit variables: */ 
//// ReDim|temp(0)
   var temp = QB.initArray([{l:0,u: 0}], 0);  /* SINGLE */ 
//// temp|=||Split(s|,||delimiter|,||regex)
   temp = (await func_Split(  s,    delimiter,    regex));
//// Dim|i|As|Integer
   var i = 0;  /* INTEGER */ 
//// ReDim|result(UBound(temp))
   QB.resizeArray(result, [{l:0,u:(QB.func_UBound(  temp))}], 0, false);  /* SINGLE */ 
//// For|i|=||1|To|UBound(temp)
   var ___v0000000013 = 0; ___l0000000012: for ( i=  1; (1 > 0) ? ( i <= (QB.func_UBound(  temp))) : ( i >= (QB.func_UBound(  temp)));  i+=1) { if (QB.halted()) { return; } ___v0000000013++;   if (___v0000000013 % 100 == 0) { await QB.autoLimit(); }
//// result(i)|=||temp(i)
      QB.arrayValue(result, [ i]).value = QB.arrayValue(temp, [ i]).value;
//// Next|i
   } 
}
async function func_StartsWith(s/*STRING*/,searchStr/*STRING*/) {
if (QB.halted()) { return; }; 
var StartsWith = null;
/* implicit variables: */ 
//// s|=||Sys.ToString(s)
   s = (await Sys.func_ToString(  s));
//// StartsWith|=||Sys.ToBoolean(Sys.Call(s.startsWith|,||s|,||searchStr))
   StartsWith = (await Sys.func_ToBoolean( (await Sys.func_Call(  s.startsWith,    s,    searchStr))));
return StartsWith;
}
async function func_Trim(s/*STRING*/) {
if (QB.halted()) { return; }; 
var Trim = null;
/* implicit variables: */ 
//// s|=||Sys.ToString(s)
   s = (await Sys.func_ToString(  s));
//// Trim|=||Sys.Call(s.trim|,||s)
   Trim = (await Sys.func_Call(  s.trim,    s));
return Trim;
}
async function func_TrimEnd(s/*STRING*/) {
if (QB.halted()) { return; }; 
var TrimEnd = null;
/* implicit variables: */ 
//// s|=||Sys.ToString(s)
   s = (await Sys.func_ToString(  s));
//// TrimEnd|=||Sys.Call(s.trimEnd|,||s)
   TrimEnd = (await Sys.func_Call(  s.trimEnd,    s));
return TrimEnd;
}
async function func_TrimStart(s/*STRING*/) {
if (QB.halted()) { return; }; 
var TrimStart = null;
/* implicit variables: */ 
//// s|=||Sys.ToString(s)
   s = (await Sys.func_ToString(  s));
//// TrimStart|=||Sys.Call(s.trimStart|,||s)
   TrimStart = (await Sys.func_Call(  s.trimStart,    s));
return TrimStart;
}
return {
func_FormatUsing: func_FormatUsing,
func_EndsWith: func_EndsWith,
func_Includes: func_Includes,
sub_Match: sub_Match,
func_Match: func_Match,
func_PadEnd: func_PadEnd,
func_PadStart: func_PadStart,
func_Replace: func_Replace,
func_Search: func_Search,
sub_Split: sub_Split,
func_Split: func_Split,
func_StartsWith: func_StartsWith,
func_Trim: func_Trim,
func_TrimEnd: func_TrimEnd,
func_TrimStart: func_TrimStart,
};
}
if (typeof QB == 'undefined' && module) { QB = require('./qb-console.js').QB(); }
async function _QBCompiler() {
var Sys = await __qblib_lib_lang_system_bas();
var FS = await __qblib_lib_io_fs_bas();
var OBJ = await __qblib_lib_lang_object_bas();
var JSArray = await __qblib_lib_lang_array_bas();
var String = await __qblib_lib_lang_string_bas();
/* global constants: */ const FILE  =    1; const   TEXT  =    2; const MWARNING  =    0; const   MERROR  =    1; const False  =    0; const True  =   ~ False; const LF  =   (QB.func_Chr(  10)); const CR  =   (QB.func_Chr(  13)); const CRLF  =    CR +  LF; const PrintDataTypes  =    True; const PrintLineMapping  =    False; const PrintTokenizedLine  =    True; 
/* shared variables: */ var moduleMap = QB.initArray([0], {name:'',path:'',source:'',exportMethods:{},exportConsts:{},imports:{},processed:0}); var modules = QB.initArray([0], {name:'',path:'',source:'',exportMethods:{},exportConsts:{},imports:{},processed:0}); var lines = QB.initArray([0], {line:0,text:'',mtype:0,moduleId:0,module:0}); var jsLines = QB.initArray([0], {line:0,text:'',mtype:0,moduleId:0,module:0}); var methods = QB.initArray([0], {line:0,lastLine:0,type:'',returnType:'',name:'',uname:'',argc:0,args:'',jsname:'',sync:0,builtin:0,dynamic:0}); var localMethods = QB.initArray([0], {line:0,lastLine:0,type:'',returnType:'',name:'',uname:'',argc:0,args:'',jsname:'',sync:0,builtin:0,dynamic:0}); var types = QB.initArray([0], {line:0,name:'',argc:0,args:''}); var typeVars = QB.initArray([0], {type:'',name:'',jsname:'',isConst:0,isArray:0,arraySize:0,typeId:0}); var globalVars = QB.initArray([0], {type:'',name:'',jsname:'',isConst:0,isArray:0,arraySize:0,typeId:0}); var localVars = QB.initArray([0], {type:'',name:'',jsname:'',isConst:0,isArray:0,arraySize:0,typeId:0}); var warnings = QB.initArray([0], {line:0,text:'',mtype:0,moduleId:0,module:0}); var importLines = QB.initArray([0], ''); var exportLines = QB.initArray([0], ''); var exportConsts = QB.initArray([0], {type:'',name:'',jsname:'',isConst:0,isArray:0,arraySize:0,typeId:0}); var exportMethods = QB.initArray([0], {line:0,lastLine:0,type:'',returnType:'',name:'',uname:'',argc:0,args:'',jsname:'',sync:0,builtin:0,dynamic:0}); var dataArray = QB.initArray([0], ''); var dataLabels = QB.initArray([0], {text:'',index:0}); var includeOnceMap = QB.initArray([0], 0); var jsReservedWords = QB.initArray([0], ''); var modLevel = 0; var currentMethod = ''; var activeModule = {name:'',path:'',source:'',exportMethods:{},exportConsts:{},imports:{},processed:0}; var currentModule = ''; var currentModuleId = 0; var programMethods = 0; var constVarLine = 0; var sharedVarLine = 0; var staticVarLine = 0; var implicitVarLine = 0; var condWords = QB.initArray([0], ''); var forceSelfConvert = 0; var optionExplicit = 0; var optionExplicitArray = 0; var gotoMode = 0; 
/* static method variables: */ var $GenJSName__i = 0;  /* INTEGER */ 
async function main() {

/* implicit variables: */ 
//// Option|_Explicit
//// Const|FILE|=||1|,||TEXT|=||2
//// Const|MWARNING|=||0|,||MERROR|=||1
//// Const|False|=||0
//// Const|True|=||Not|False
//// Const|LF|=||Chr$(10)
//// Const|CR|=||Chr$(13)
//// Const|CRLF|=||CR|+||LF
//// Const|PrintDataTypes|=||True
//// Const|PrintLineMapping|=||False
//// Const|PrintTokenizedLine|=||True
//// Type|Module
//// name|As|String
//// path|As|String
//// source|As|String
//// exportMethods|As|Object
//// exportConsts|As|Object
//// imports|As|Object
//// processed|As|Integer
//// End|Type
//// Type|CodeLine
//// line|As|Integer
//// text|As|String
//// mtype|As|Integer
//// moduleId|As|Integer
//// module|As|Single
//// End|Type
//// Type|Method
//// line|As|Integer
//// lastLine|As|Integer
//// type|As|String
//// returnType|As|String
//// name|As|String
//// uname|As|String
//// argc|As|Integer
//// args|As|String
//// jsname|As|String
//// sync|As|Integer
//// builtin|As|Integer
//// dynamic|As|Integer
//// End|Type
//// Type|Argument
//// name|As|String
//// type|As|String
//// End|Type
//// Type|QBType
//// line|As|Integer
//// name|As|String
//// argc|As|Integer
//// args|As|String
//// End|Type
//// Type|Variable
//// type|As|String
//// name|As|String
//// jsname|As|String
//// isConst|As|Integer
//// isArray|As|Integer
//// arraySize|As|Integer
//// typeId|As|Integer
//// End|Type
//// Type|Label
//// text|As|String
//// index|As|Integer
//// End|Type
//// Type|Container
//// mode|As|Integer
//// type|As|String
//// label|As|String
//// line|As|Integer
//// caseCount|As|Integer
//// caseVar|As|String
//// everyCase|As|Integer
//// End|Type
//// ReDim|Shared|As|Module|moduleMap()
   QB.resizeArray(moduleMap, [], {name:'',path:'',source:'',exportMethods:{},exportConsts:{},imports:{},processed:0}, false);  /* MODULE */ 
//// ReDim|Shared|As|Module|modules(0)
   QB.resizeArray(modules, [{l:0,u: 0}], {name:'',path:'',source:'',exportMethods:{},exportConsts:{},imports:{},processed:0}, false);  /* MODULE */ 
//// ReDim|Shared|As|CodeLine|lines(0)
   QB.resizeArray(lines, [{l:0,u: 0}], {line:0,text:'',mtype:0,moduleId:0,module:0}, false);  /* CODELINE */ 
//// ReDim|Shared|As|CodeLine|jsLines(0)
   QB.resizeArray(jsLines, [{l:0,u: 0}], {line:0,text:'',mtype:0,moduleId:0,module:0}, false);  /* CODELINE */ 
//// ReDim|Shared|As|Method|methods(0)
   QB.resizeArray(methods, [{l:0,u: 0}], {line:0,lastLine:0,type:'',returnType:'',name:'',uname:'',argc:0,args:'',jsname:'',sync:0,builtin:0,dynamic:0}, false);  /* METHOD */ 
//// ReDim|Shared|As|Method|localMethods(0)
   QB.resizeArray(localMethods, [{l:0,u: 0}], {line:0,lastLine:0,type:'',returnType:'',name:'',uname:'',argc:0,args:'',jsname:'',sync:0,builtin:0,dynamic:0}, false);  /* METHOD */ 
//// ReDim|Shared|As|QBType|types(0)
   QB.resizeArray(types, [{l:0,u: 0}], {line:0,name:'',argc:0,args:''}, false);  /* QBTYPE */ 
//// ReDim|Shared|As|Variable|typeVars(0)
   QB.resizeArray(typeVars, [{l:0,u: 0}], {type:'',name:'',jsname:'',isConst:0,isArray:0,arraySize:0,typeId:0}, false);  /* VARIABLE */ 
//// ReDim|Shared|As|Variable|globalVars(0)
   QB.resizeArray(globalVars, [{l:0,u: 0}], {type:'',name:'',jsname:'',isConst:0,isArray:0,arraySize:0,typeId:0}, false);  /* VARIABLE */ 
//// ReDim|Shared|As|Variable|localVars(0)
   QB.resizeArray(localVars, [{l:0,u: 0}], {type:'',name:'',jsname:'',isConst:0,isArray:0,arraySize:0,typeId:0}, false);  /* VARIABLE */ 
//// ReDim|Shared|As|CodeLine|warnings(0)
   QB.resizeArray(warnings, [{l:0,u: 0}], {line:0,text:'',mtype:0,moduleId:0,module:0}, false);  /* CODELINE */ 
//// ReDim|Shared|As|String|importLines(0)
   QB.resizeArray(importLines, [{l:0,u: 0}], '', false);  /* STRING */ 
//// ReDim|Shared|As|String|exportLines(0)
   QB.resizeArray(exportLines, [{l:0,u: 0}], '', false);  /* STRING */ 
//// ReDim|Shared|As|Variable|exportConsts(0)
   QB.resizeArray(exportConsts, [{l:0,u: 0}], {type:'',name:'',jsname:'',isConst:0,isArray:0,arraySize:0,typeId:0}, false);  /* VARIABLE */ 
//// ReDim|Shared|As|Method|exportMethods(0)
   QB.resizeArray(exportMethods, [{l:0,u: 0}], {line:0,lastLine:0,type:'',returnType:'',name:'',uname:'',argc:0,args:'',jsname:'',sync:0,builtin:0,dynamic:0}, false);  /* METHOD */ 
//// ReDim|Shared|As|String|dataArray(0)
   QB.resizeArray(dataArray, [{l:0,u: 0}], '', false);  /* STRING */ 
//// ReDim|Shared|As|Label|dataLabels(0)
   QB.resizeArray(dataLabels, [{l:0,u: 0}], {text:'',index:0}, false);  /* LABEL */ 
//// ReDim|Shared|As|Integer|includeOnceMap()
   QB.resizeArray(includeOnceMap, [], 0, false);  /* INTEGER */ 
//// Dim|Shared|As|String|jsReservedWords(55)
   QB.resizeArray(jsReservedWords, [{l:0,u: 55}], '', false);  /* STRING */ 
//// Dim|Shared|modLevel|As|Integer
   modLevel = 0;  /* INTEGER */ 
//// Dim|Shared|As|String|currentMethod
   currentMethod = '';  /* STRING */ 
//// Dim|Shared|As|Module|activeModule
   activeModule = {name:'',path:'',source:'',exportMethods:{},exportConsts:{},imports:{},processed:0};  /* MODULE */ 
//// Dim|Shared|As|String|currentModule
   currentModule = '';  /* STRING */ 
//// Dim|Shared|As|Integer|currentModuleId
   currentModuleId = 0;  /* INTEGER */ 
//// Dim|Shared|As|Integer|programMethods
   programMethods = 0;  /* INTEGER */ 
//// Dim|Shared|As|Integer|constVarLine
   constVarLine = 0;  /* INTEGER */ 
//// Dim|Shared|As|Integer|sharedVarLine
   sharedVarLine = 0;  /* INTEGER */ 
//// Dim|Shared|As|Integer|staticVarLine
   staticVarLine = 0;  /* INTEGER */ 
//// Dim|Shared|As|Integer|implicitVarLine
   implicitVarLine = 0;  /* INTEGER */ 
//// Dim|Shared|As|String|condWords(4)
   QB.resizeArray(condWords, [{l:0,u: 4}], '', false);  /* STRING */ 
//// Dim|Shared|As|Integer|forceSelfConvert
   forceSelfConvert = 0;  /* INTEGER */ 
//// Dim|Shared|As|Integer|optionExplicit
   optionExplicit = 0;  /* INTEGER */ 
//// Dim|Shared|As|Integer|optionExplicitArray
   optionExplicitArray = 0;  /* INTEGER */ 
//// Dim|Shared|As|Integer|gotoMode
   gotoMode = 0;  /* INTEGER */ 
/* implicit variables: */ 
} await main();

async function sub_QBToJS(source/*STRING*/,sourceType/*INTEGER*/,moduleName/*STRING*/) {
if (QB.halted()) { return; }; sourceType = Math.round(sourceType); 
/* implicit variables: */ 
//// condWords(1)|=||"IF"
   QB.arrayValue(condWords, [ 1]).value = "IF";
//// condWords(2)|=||"ELSEIF"
   QB.arrayValue(condWords, [ 2]).value = "ELSEIF";
//// condWords(3)|=||"WHILE"
   QB.arrayValue(condWords, [ 3]).value = "WHILE";
//// condWords(4)|=||"UNTIL"
   QB.arrayValue(condWords, [ 4]).value = "UNTIL";
//// ReDim|As|CodeLine|jsLines(0)
   QB.resizeArray(jsLines, [{l:0,u: 0}], {line:0,text:'',mtype:0,moduleId:0,module:0}, false);  /* CODELINE */ 
//// ReDim|As|Module|moduleMap()
   QB.resizeArray(moduleMap, [], {name:'',path:'',source:'',exportMethods:{},exportConsts:{},imports:{},processed:0}, false);  /* MODULE */ 
//// ReDim|As|Integer|includeOnceMap()
   QB.resizeArray(includeOnceMap, [], 0, false);  /* INTEGER */ 
//// ReDim|As|CodeLine|warnings(0)
   QB.resizeArray(warnings, [{l:0,u: 0}], {line:0,text:'',mtype:0,moduleId:0,module:0}, false);  /* CODELINE */ 
//// RegisterImports|source
   await sub_RegisterImports(  source);
//// Dim|i|As|Integer
   var i = 0;  /* INTEGER */ 
//// Dim|keys(0)|As|Method
   var keys = QB.initArray([{l:0,u: 0}], {line:0,lastLine:0,type:'',returnType:'',name:'',uname:'',argc:0,args:'',jsname:'',sync:0,builtin:0,dynamic:0});  /* METHOD */ 
//// Dim|m|As|Module
   var m = {name:'',path:'',source:'',exportMethods:{},exportConsts:{},imports:{},processed:0};  /* MODULE */ 
//// keys|=||GetMapKeys(SortModules)
   keys = (await func_GetMapKeys( await func_SortModules()));
//// For|i|=||1|To|UBound(keys)
   var ___v0000000015 = 0; ___l0000000014: for ( i=  1; (1 > 0) ? ( i <= (QB.func_UBound(  keys))) : ( i >= (QB.func_UBound(  keys)));  i+=1) { if (QB.halted()) { return; } ___v0000000015++;   if (___v0000000015 % 100 == 0) { await QB.autoLimit(); }
//// m|=||moduleMap(keys(i))
      m = QB.arrayValue(moduleMap, [QB.arrayValue(keys, [ i]).value]).value;
//// activeModule|=||m
      activeModule =  m;
//// Compile|m.source|,||m.name
      await sub_Compile(  m.source,    m.name);
//// Next|i
   } 
//// activeModule|=||undefined
   activeModule =  undefined;
//// Compile|source|,||""|,||forceSelfConvert
   await sub_Compile(  source,   "" ,    forceSelfConvert);
}
async function func_SortModules() {
if (QB.halted()) { return; }; 
var SortModules = null;
/* implicit variables: */ 
//// Dim|results()|As|Object
   var results = QB.initArray([], {});  /* OBJECT */ 
//// ReDim|moduleNames(0)|As|String
   var moduleNames = QB.initArray([{l:0,u: 0}], '');  /* STRING */ 
//// moduleNames|=||GetMapKeys(moduleMap)
   moduleNames = (await func_GetMapKeys(  moduleMap));
//// Dim|As|Integer|i|,||skipCount|,||lastSkipCount
   var i = 0;  /* INTEGER */ var skipCount = 0;  /* INTEGER */ var lastSkipCount = 0;  /* INTEGER */ 
//// skipCount|=||UBound(moduleNames)
   skipCount = Math.round( (QB.func_UBound(  moduleNames)) );
//// Do
   var ___v0000000017 = 0; ___l0000000016: do { if (QB.halted()) { return; }___v0000000017++;   if (___v0000000017 % 100 == 0) { await QB.autoLimit(); }
//// lastSkipCount|=||skipCount
      lastSkipCount = Math.round(  skipCount );
//// skipCount|=||0
      skipCount = Math.round(  0 );
//// For|i|=||1|To|UBound(moduleNames)
      var ___v0000000019 = 0; ___l0000000018: for ( i=  1; (1 > 0) ? ( i <= (QB.func_UBound(  moduleNames))) : ( i >= (QB.func_UBound(  moduleNames)));  i+=1) { if (QB.halted()) { return; } ___v0000000019++;   if (___v0000000019 % 100 == 0) { await QB.autoLimit(); }
//// Dim|m|As|Module
         var m = {name:'',path:'',source:'',exportMethods:{},exportConsts:{},imports:{},processed:0};  /* MODULE */ 
//// m|=||moduleMap(moduleNames(i))
         m = QB.arrayValue(moduleMap, [QB.arrayValue(moduleNames, [ i]).value]).value;
//// If|m.processed|Then
         if ( m.processed) {
//// _Continue
            continue;
//// End|If
         }
//// Dim|As|Integer|importCount
         var importCount = 0;  /* INTEGER */ 
//// Dim|ikeys(0)|As|String
         var ikeys = QB.initArray([{l:0,u: 0}], '');  /* STRING */ 
//// ikeys|=||OBJ.Keys(m.imports)
         ikeys = (await OBJ.func_Keys(  m.imports));
//// importCount|=||UBound(ikeys)
         importCount = Math.round( (QB.func_UBound(  ikeys)) );
//// If|importCount|=||0|Then
         if ( importCount ==   0) {
//// results(m.path)|=||m
            QB.arrayValue(results, [ m.path]).value =  m;
//// m.processed|=||-|1
            m.processed = Math.round(  - 1 );
//// Dim|k|As|Integer
            var k = 0;  /* INTEGER */ 
//// Dim|mm|As|Module
            var mm = {name:'',path:'',source:'',exportMethods:{},exportConsts:{},imports:{},processed:0};  /* MODULE */ 
//// For|k|=||1|To|UBound(moduleNames)
            var ___v000000001B = 0; ___l000000001A: for ( k=  1; (1 > 0) ? ( k <= (QB.func_UBound(  moduleNames))) : ( k >= (QB.func_UBound(  moduleNames)));  k+=1) { if (QB.halted()) { return; } ___v000000001B++;   if (___v000000001B % 100 == 0) { await QB.autoLimit(); }
//// mm|=||moduleMap(moduleNames(k))
               mm = QB.arrayValue(moduleMap, [QB.arrayValue(moduleNames, [ k]).value]).value;
//// If|Not|mm.processed|Then
               if (~ mm.processed) {
//// If|OBJ.HasProperty(mm.imports|,||m.path)|Then
                  if ((await OBJ.func_HasProperty(  mm.imports,    m.path)) ) {
//// OBJ.RemoveProperty|mm.imports|,||m.path
                     await OBJ.sub_RemoveProperty(  mm.imports,    m.path);
//// End|If
                  }
//// End|If
               }
//// Next|k
            } 
//// Else
         } else {
//// skipCount|=||skipCount|+||1
            skipCount = Math.round(  skipCount +  1 );
//// End|If
         }
//// Next|i
      } 
//// Loop|While|skipCount|>|0|And|lastSkipCount|>|skipCount
   } while ( skipCount > 0 &  lastSkipCount > skipCount);
//// If|skipCount|>|0|Then
   if ( skipCount > 0) {
//// AddError|0|,||"Circular import dependency"
      await sub_AddError(  0,   "Circular import dependency");
//// End|If
   }
//// SortModules|=||results
   SortModules =  results;
return SortModules;
}
async function sub_Compile(source/*STRING*/,moduleName/*STRING*/,selfConvert/*SINGLE*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
//// ResetDataStructures
   await sub_ResetDataStructures();
//// ReadLinesFromText|source
   await sub_ReadLinesFromText(  source);
//// FindMethods
   await sub_FindMethods();
//// programMethods|=||UBound(methods)
   programMethods = Math.round( (QB.func_UBound(  methods)) );
//// InitGX
   await sub_InitGX();
//// InitQBMethods
   await sub_InitQBMethods();
//// InitJSReservedWords
   await sub_InitJSReservedWords();
//// Dim|isGX|As|Integer
   var isGX = 0;  /* INTEGER */ 
//// isGX|=||False
   isGX = Math.round(  False );
//// If|selfConvert|And|moduleName|=||""|Then
   if ( selfConvert &  moduleName ==  "" ) {
//// AddJSLine|0|,||"if (typeof QB == 'undefined' && module) { QB = require('./qb-console.js').QB(); }"
      await sub_AddJSLine(  0,   "if (typeof QB == 'undefined' && module) { QB = require('./qb-console.js').QB(); }");
//// AddJSLine|0|,||"async function _QBCompiler() {"
      await sub_AddJSLine(  0,   "async function _QBCompiler() {");
//// End|If
   }
//// If|moduleName|<>||""|Then
   if ( moduleName !=  "" ) {
//// AddJSLine|0|,||"async function __qblib_"|+||moduleName|+||"() {"
      await sub_AddJSLine(  0,   "async function __qblib_"  +  moduleName + "() {");
//// End|If
   }
//// Dim|i|As|Integer
   var i = 0;  /* INTEGER */ 
//// For|i|=||1|To|UBound(importLines)
   var ___v000000001D = 0; ___l000000001C: for ( i=  1; (1 > 0) ? ( i <= (QB.func_UBound(  importLines))) : ( i >= (QB.func_UBound(  importLines)));  i+=1) { if (QB.halted()) { return; } ___v000000001D++;   if (___v000000001D % 100 == 0) { await QB.autoLimit(); }
//// AddJSLine|i|,||importLines(i)
      await sub_AddJSLine(  i,   QB.arrayValue(importLines, [ i]).value);
//// Next|i
   } 
//// ReDim|As|String|importLines(0)
   QB.resizeArray(importLines, [{l:0,u: 0}], '', false);  /* STRING */ 
//// AddJSLine|0|,||"/* global constants: */ "
   await sub_AddJSLine(  0,   "/* global constants: */ ");
//// constVarLine|=||UBound(jsLines)
   constVarLine = Math.round( (QB.func_UBound(  jsLines)) );
//// AddJSLine|0|,||"/* shared variables: */ "
   await sub_AddJSLine(  0,   "/* shared variables: */ ");
//// sharedVarLine|=||UBound(jsLines)
   sharedVarLine = Math.round( (QB.func_UBound(  jsLines)) );
//// AddJSLine|0|,||"/* static method variables: */ "
   await sub_AddJSLine(  0,   "/* static method variables: */ ");
//// staticVarLine|=||UBound(jsLines)
   staticVarLine = Math.round( (QB.func_UBound(  jsLines)) );
//// AddJSLine|0|,||"async function main() {"
   await sub_AddJSLine(  0,   "async function main() {");
//// If|Not|selfConvert|And|moduleName|=||""|Then
   if (~ selfConvert &  moduleName ==  "" ) {
//// AddJSLine|0|,||"QB.start();"
      await sub_AddJSLine(  0,   "QB.start();");
//// End|If
   }
//// If|Not|selfConvert|And|moduleName|=||""|Then
   if (~ selfConvert &  moduleName ==  "" ) {
//// Dim|mtest|As|Method
      var mtest = {line:0,lastLine:0,type:'',returnType:'',name:'',uname:'',argc:0,args:'',jsname:'',sync:0,builtin:0,dynamic:0};  /* METHOD */ 
//// If|FindMethod("GXOnGameEvent"|,||mtest|,||"SUB"|,||True)|Then
      if ((await func_FindMethod( "GXOnGameEvent" ,    mtest,   "SUB" ,    True)) ) {
//// AddJSLine|0|,||"    await GX.registerGameEvents(sub_GXOnGameEvent);"
         await sub_AddJSLine(  0,   "    await GX.registerGameEvents(sub_GXOnGameEvent);");
//// isGX|=||True
         isGX = Math.round(  True );
//// Else
      } else {
//// AddJSLine|0|,||"    await GX.registerGameEvents(function(e){});"
         await sub_AddJSLine(  0,   "    await GX.registerGameEvents(function(e){});");
//// AddJSLine|0|,||"    QB.sub_Screen(0);"
         await sub_AddJSLine(  0,   "    QB.sub_Screen(0);");
//// End|If
      }
//// End|If
   }
//// AddJSLine|0|,||""
   await sub_AddJSLine(  0,   "");
//// InitData
   await sub_InitData();
//// ConvertLines|1|,||MainEnd|,||""
   await sub_ConvertLines(  1,   await func_MainEnd(),   "");
//// Dim|As|Object|mlist
   var mlist = {};  /* OBJECT */ 
//// mlist|=||JSArray.Create
   mlist = await JSArray.func_Create();
//// Dim|As|Integer|i|,||j|,||startLine|,||endLine
   var i = 0;  /* INTEGER */ var j = 0;  /* INTEGER */ var startLine = 0;  /* INTEGER */ var endLine = 0;  /* INTEGER */ 
//// For|i|=||1|To|UBound(methods)
   var ___v000000001F = 0; ___l000000001E: for ( i=  1; (1 > 0) ? ( i <= (QB.func_UBound(  methods))) : ( i >= (QB.func_UBound(  methods)));  i+=1) { if (QB.halted()) { return; } ___v000000001F++;   if (___v000000001F % 100 == 0) { await QB.autoLimit(); }
//// If|methods(i).line|<>||0|Then
      if (QB.arrayValue(methods, [ i]).value .line !=   0) {
//// JSArray.Push|mlist|,||methods(i)
         await JSArray.sub_Push(  mlist,   QB.arrayValue(methods, [ i]).value);
//// End|If
      }
//// Next|i
   } 
//// Dim|as|Object|pm|,||m
   var pm = {};  /* OBJECT */ var m = {};  /* OBJECT */ 
//// For|i|=||1|To|mlist.length|-||1
   var ___v0000000021 = 0; ___l0000000020: for ( i=  1; (1 > 0) ? ( i <=  mlist.length -  1) : ( i >=  mlist.length -  1);  i+=1) { if (QB.halted()) { return; } ___v0000000021++;   if (___v0000000021 % 100 == 0) { await QB.autoLimit(); }
//// pm|=||JSArray.Item(mlist|,||i|-|1)
      pm = (await JSArray.func_Item(  mlist,    i - 1));
//// m|=||JSArray.Item(mlist|,||i)
      m = (await JSArray.func_Item(  mlist,    i));
//// startLine|=||pm.lastLine|+||1
      startLine = Math.round(  pm.lastLine +  1 );
//// endLine|=||m.line|-||1
      endLine = Math.round(  m.line -  1 );
//// If|endLine|>=||startLine|Then
      if ( endLine >=  startLine) {
//// ConvertLines|startLine|,||endLine|,||""
         await sub_ConvertLines(  startLine,    endLine,   "");
//// End|If
      }
//// Next|i
   } 
//// If|mlist.length|>|0|Then
   if ( mlist.length > 0) {
//// m|=||JSArray.Item(mlist|,||mlist.length|-|1)
      m = (await JSArray.func_Item(  mlist,    mlist.length - 1));
//// ConvertLines|m.lastLine|+||1|,||UBound(lines)|,||""
      await sub_ConvertLines(  m.lastLine +  1,   (QB.func_UBound(  lines)) ,   "");
//// End|If
   }
//// If|Not|selfConvert|And|Not|isGX|And|moduleName|=||""|Then
   if (~ selfConvert & ~ isGX &  moduleName ==  "" ) {
//// AddJSLine|0|,||"QB.end();"
      await sub_AddJSLine(  0,   "QB.end();");
//// End|If
   }
//// AddJSLine|0|,||"} await main();"
   await sub_AddJSLine(  0,   "} await main();");
//// ConvertMethods
   await sub_ConvertMethods();
//// If|Not|selfConvert|And|moduleName|=||""|Then
   if (~ selfConvert &  moduleName ==  "" ) {
//// InitTypes
      await sub_InitTypes();
//// End|If
   }
//// If|selfConvert|Then
   if ( selfConvert) {
//// AddJSLine|0|,||"async function compile(src) {"
      await sub_AddJSLine(  0,   "async function compile(src) {");
//// AddJSLine|0|,||"   await sub_QBToJS(src, TEXT, '');"
      await sub_AddJSLine(  0,   "   await sub_QBToJS(src, TEXT, '');");
//// AddJSLine|0|,||"   var js = '';"
      await sub_AddJSLine(  0,   "   var js = '';");
//// AddJSLine|0|,||"   for (var i=1; i<= QB.func_UBound(jsLines); i++) {"
      await sub_AddJSLine(  0,   "   for (var i=1; i<= QB.func_UBound(jsLines); i++) {");
//// If|PrintLineMapping|Then
      if ( PrintLineMapping) {
//// AddJSLine|0|,||"      js += '/* ' + i + ':' + this.getSourceLine(i) + ' */ ' + QB.arrayValue(jsLines, [i]).value.text + '\\n';"
         await sub_AddJSLine(  0,   "      js += '/* ' + i + ':' + this.getSourceLine(i) + ' */ ' + QB.arrayValue(jsLines, [i]).value.text + '\\n';");
//// Else
      } else {
//// AddJSLine|0|,||"      js += QB.arrayValue(jsLines, [i]).value.text + '\\n';"
         await sub_AddJSLine(  0,   "      js += QB.arrayValue(jsLines, [i]).value.text + '\\n';");
//// End|If
      }
//// AddJSLine|0|,||"   }"
      await sub_AddJSLine(  0,   "   }");
//// AddJSLine|0|,||"   return js;"
      await sub_AddJSLine(  0,   "   return js;");
//// AddJSLine|0|,||"}"
      await sub_AddJSLine(  0,   "}");
//// AddJSLine|0|,||"function getWarnings() {"
      await sub_AddJSLine(  0,   "function getWarnings() {");
//// AddJSLine|0|,||"   var w = [];"
      await sub_AddJSLine(  0,   "   var w = [];");
//// AddJSLine|0|,||"   for (var i=1; i <= QB.func_UBound(warnings); i++) {"
      await sub_AddJSLine(  0,   "   for (var i=1; i <= QB.func_UBound(warnings); i++) {");
//// AddJSLine|0|,||"      w.push({"
      await sub_AddJSLine(  0,   "      w.push({");
//// AddJSLine|0|,||"         line: QB.arrayValue(warnings, [i]).value.line,"
      await sub_AddJSLine(  0,   "         line: QB.arrayValue(warnings, [i]).value.line,");
//// AddJSLine|0|,||"         text: QB.arrayValue(warnings, [i]).value.text,"
      await sub_AddJSLine(  0,   "         text: QB.arrayValue(warnings, [i]).value.text,");
//// AddJSLine|0|,||"         mtype: QB.arrayValue(warnings, [i]).value.mtype,"
      await sub_AddJSLine(  0,   "         mtype: QB.arrayValue(warnings, [i]).value.mtype,");
//// AddJSLine|0|,||"         moduleId: QB.arrayValue(warnings, [i]).value.moduleId,"
      await sub_AddJSLine(  0,   "         moduleId: QB.arrayValue(warnings, [i]).value.moduleId,");
//// AddJSLine|0|,||"         module: QB.arrayValue(warnings, [i]).value.module,"
      await sub_AddJSLine(  0,   "         module: QB.arrayValue(warnings, [i]).value.module,");
//// AddJSLine|0|,||"      });"
      await sub_AddJSLine(  0,   "      });");
//// AddJSLine|0|,||"   }"
      await sub_AddJSLine(  0,   "   }");
//// AddJSLine|0|,||"   return w;"
      await sub_AddJSLine(  0,   "   return w;");
//// AddJSLine|0|,||"}"
      await sub_AddJSLine(  0,   "}");
//// AddJSLine|0|,||"function _getMethods(methods) {"
      await sub_AddJSLine(  0,   "function _getMethods(methods) {");
//// AddJSLine|0|,||"   var m = [];"
      await sub_AddJSLine(  0,   "   var m = [];");
//// AddJSLine|0|,||"   for (var i=1; i <= QB.func_UBound(methods); i++) {"
      await sub_AddJSLine(  0,   "   for (var i=1; i <= QB.func_UBound(methods); i++) {");
//// AddJSLine|0|,||"      var lidx = QB.arrayValue(methods, [i]).value.line;"
      await sub_AddJSLine(  0,   "      var lidx = QB.arrayValue(methods, [i]).value.line;");
//// AddJSLine|0|,||"      m.push({"
      await sub_AddJSLine(  0,   "      m.push({");
//// AddJSLine|0|,||"         line: QB.arrayValue(lines, [lidx]).value.line,"
      await sub_AddJSLine(  0,   "         line: QB.arrayValue(lines, [lidx]).value.line,");
//// AddJSLine|0|,||"         type: QB.arrayValue(methods, [i]).value.type,"
      await sub_AddJSLine(  0,   "         type: QB.arrayValue(methods, [i]).value.type,");
//// AddJSLine|0|,||"         returnType: QB.arrayValue(methods, [i]).value.returnType,"
      await sub_AddJSLine(  0,   "         returnType: QB.arrayValue(methods, [i]).value.returnType,");
//// AddJSLine|0|,||"         name: QB.arrayValue(methods, [i]).value.name,"
      await sub_AddJSLine(  0,   "         name: QB.arrayValue(methods, [i]).value.name,");
//// AddJSLine|0|,||"         uname: QB.arrayValue(methods, [i]).value.uname,"
      await sub_AddJSLine(  0,   "         uname: QB.arrayValue(methods, [i]).value.uname,");
//// AddJSLine|0|,||"         jsname: QB.arrayValue(methods, [i]).value.jsname,"
      await sub_AddJSLine(  0,   "         jsname: QB.arrayValue(methods, [i]).value.jsname,");
//// AddJSLine|0|,||"         argc: QB.arrayValue(methods, [i]).value.argc,"
      await sub_AddJSLine(  0,   "         argc: QB.arrayValue(methods, [i]).value.argc,");
//// AddJSLine|0|,||"         args: QB.arrayValue(methods, [i]).value.args"
      await sub_AddJSLine(  0,   "         args: QB.arrayValue(methods, [i]).value.args");
//// AddJSLine|0|,||"      });"
      await sub_AddJSLine(  0,   "      });");
//// AddJSLine|0|,||"   }"
      await sub_AddJSLine(  0,   "   }");
//// AddJSLine|0|,||"   return m;"
      await sub_AddJSLine(  0,   "   return m;");
//// AddJSLine|0|,||"}"
      await sub_AddJSLine(  0,   "}");
//// AddJSLine|0|,||"function getMethods() { return _getMethods(methods); }"
      await sub_AddJSLine(  0,   "function getMethods() { return _getMethods(methods); }");
//// AddJSLine|0|,||"function getExportMethods() { return _getMethods(exportMethods); }"
      await sub_AddJSLine(  0,   "function getExportMethods() { return _getMethods(exportMethods); }");
//// AddJSLine|0|,||"function getExportConsts() {"
      await sub_AddJSLine(  0,   "function getExportConsts() {");
//// AddJSLine|0|,||"   var c = [];"
      await sub_AddJSLine(  0,   "   var c = [];");
//// AddJSLine|0|,||"   for (var i=1; i <= QB.func_UBound(exportConsts); i++) {"
      await sub_AddJSLine(  0,   "   for (var i=1; i <= QB.func_UBound(exportConsts); i++) {");
//// AddJSLine|0|,||"      c.push({"
      await sub_AddJSLine(  0,   "      c.push({");
//// AddJSLine|0|,||"         name: QB.arrayValue(exportConsts, [i]).value.name,"
      await sub_AddJSLine(  0,   "         name: QB.arrayValue(exportConsts, [i]).value.name,");
//// AddJSLine|0|,||"         jsname: QB.arrayValue(exportConsts, [i]).value.jsname"
      await sub_AddJSLine(  0,   "         jsname: QB.arrayValue(exportConsts, [i]).value.jsname");
//// AddJSLine|0|,||"      });"
      await sub_AddJSLine(  0,   "      });");
//// AddJSLine|0|,||"   }"
      await sub_AddJSLine(  0,   "   }");
//// AddJSLine|0|,||"   return c;"
      await sub_AddJSLine(  0,   "   return c;");
//// AddJSLine|0|,||"}"
      await sub_AddJSLine(  0,   "}");
//// AddJSLine|0|,||"function getSourceLine(jsLine) {"
      await sub_AddJSLine(  0,   "function getSourceLine(jsLine) {");
//// AddJSLine|0|,||"   if (jsLine == 0) { return 0; }"
      await sub_AddJSLine(  0,   "   if (jsLine == 0) { return 0; }");
//// AddJSLine|0|,||"   var line = QB.arrayValue(jsLines, [jsLine]).value.line;"
      await sub_AddJSLine(  0,   "   var line = QB.arrayValue(jsLines, [jsLine]).value.line;");
//// AddJSLine|0|,||"   line = QB.arrayValue(lines, [line]).value.line;"
      await sub_AddJSLine(  0,   "   line = QB.arrayValue(lines, [line]).value.line;");
//// AddJSLine|0|,||"   return line;"
      await sub_AddJSLine(  0,   "   return line;");
//// AddJSLine|0|,||"}"
      await sub_AddJSLine(  0,   "}");
//// AddJSLine|0|,||"function getModule(id) {"
      await sub_AddJSLine(  0,   "function getModule(id) {");
//// AddJSLine|0|,||"   return QB.arrayValue(modules, [id]).value;"
      await sub_AddJSLine(  0,   "   return QB.arrayValue(modules, [id]).value;");
//// AddJSLine|0|,||"}"
      await sub_AddJSLine(  0,   "}");
//// AddJSLine|0|,||"function setSelfConvert() { sub_SetSelfConvert(); }"
      await sub_AddJSLine(  0,   "function setSelfConvert() { sub_SetSelfConvert(); }");
//// AddJSLine|0|,||""
      await sub_AddJSLine(  0,   "");
//// AddJSLine|0|,||"return {"
      await sub_AddJSLine(  0,   "return {");
//// AddJSLine|0|,||"   compile: compile,"
      await sub_AddJSLine(  0,   "   compile: compile,");
//// AddJSLine|0|,||"   getWarnings: getWarnings,"
      await sub_AddJSLine(  0,   "   getWarnings: getWarnings,");
//// AddJSLine|0|,||"   getMethods: getMethods,"
      await sub_AddJSLine(  0,   "   getMethods: getMethods,");
//// AddJSLine|0|,||"   getExportMethods: getExportMethods,"
      await sub_AddJSLine(  0,   "   getExportMethods: getExportMethods,");
//// AddJSLine|0|,||"   getExportConsts: getExportConsts,"
      await sub_AddJSLine(  0,   "   getExportConsts: getExportConsts,");
//// AddJSLine|0|,||"   getSourceLine: getSourceLine,"
      await sub_AddJSLine(  0,   "   getSourceLine: getSourceLine,");
//// AddJSLine|0|,||"   getModule: getModule,"
      await sub_AddJSLine(  0,   "   getModule: getModule,");
//// AddJSLine|0|,||"   setSelfConvert: setSelfConvert,"
      await sub_AddJSLine(  0,   "   setSelfConvert: setSelfConvert,");
//// AddJSLine|0|,||"};"
      await sub_AddJSLine(  0,   "};");
//// AddJSLine|0|,||"}"
      await sub_AddJSLine(  0,   "}");
//// AddJSLine|0|,||"if (typeof module != 'undefined') { module.exports.QBCompiler = _QBCompiler; }"
      await sub_AddJSLine(  0,   "if (typeof module != 'undefined') { module.exports.QBCompiler = _QBCompiler; }");
//// ElseIf|moduleName|<>||""|Then
   } else if ( moduleName !=  "" ) {
//// AddJSLine|0|,||"}"
      await sub_AddJSLine(  0,   "}");
//// End|If
   }
}
async function sub_SetSelfConvert() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
//// forceSelfConvert|=||True
   forceSelfConvert = Math.round(  True );
}
async function sub_InitTypes() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
//// Dim|As|Integer|i|,||j|,||jsidx
   var i = 0;  /* INTEGER */ var j = 0;  /* INTEGER */ var jsidx = 0;  /* INTEGER */ 
//// Dim|As|String|typestr
   var typestr = '';  /* STRING */ 
//// typestr|=||"{ "
   typestr = "{ ";
//// For|i|=||1|To|UBound(jsLines)
   var ___v0000000023 = 0; ___l0000000022: for ( i=  1; (1 > 0) ? ( i <= (QB.func_UBound(  jsLines))) : ( i >= (QB.func_UBound(  jsLines)));  i+=1) { if (QB.halted()) { return; } ___v0000000023++;   if (___v0000000023 % 100 == 0) { await QB.autoLimit(); }
//// If|jsLines(i).text|=||"QB.start();"|Then
      if (QB.arrayValue(jsLines, [ i]).value .text ==  "QB.start();" ) {
//// jsidx|=||i
         jsidx = Math.round(  i );
//// Exit|For
         break ___l0000000022;
//// End|If
      }
//// Next|i
   } 
//// For|i|=||1|To|UBound(types)
   var ___v0000000025 = 0; ___l0000000024: for ( i=  1; (1 > 0) ? ( i <= (QB.func_UBound(  types))) : ( i >= (QB.func_UBound(  types)));  i+=1) { if (QB.halted()) { return; } ___v0000000025++;   if (___v0000000025 % 100 == 0) { await QB.autoLimit(); }
//// typestr|=||typestr|+||types(i).name|+||":["
      typestr =  typestr + QB.arrayValue(types, [ i]).value .name + ":[";
//// Dim|idx|As|Integer
      var idx = 0;  /* INTEGER */ 
//// idx|=||0
      idx = Math.round(  0 );
//// For|j|=||1|To|UBound(typeVars)
      var ___v0000000027 = 0; ___l0000000026: for ( j=  1; (1 > 0) ? ( j <= (QB.func_UBound(  typeVars))) : ( j >= (QB.func_UBound(  typeVars)));  j+=1) { if (QB.halted()) { return; } ___v0000000027++;   if (___v0000000027 % 100 == 0) { await QB.autoLimit(); }
//// If|typeVars(j).typeId|=||i|Then
         if (QB.arrayValue(typeVars, [ j]).value .typeId ==   i) {
//// If|idx|>|0|Then
            if ( idx > 0) {
//// typestr|=||typestr|+||", "
               typestr =  typestr + ", ";
//// End|If
            }
//// typestr|=||typestr|+||"{ name: '"|+||typeVars(j).name|+||"', type: '"|+||typeVars(j).type|+||"' }"
            typestr =  typestr + "{ name: '"  + QB.arrayValue(typeVars, [ j]).value .name + "', type: '"  + QB.arrayValue(typeVars, [ j]).value .type + "' }";
//// idx|=||idx|+||1
            idx = Math.round(  idx +  1 );
//// End|If
         }
//// Next|j
      } 
//// typestr|=||typestr|+||"]"
      typestr =  typestr + "]";
//// If|i|<|UBound(types)|Then
      if ( i <(QB.func_UBound(  types)) ) {
//// typestr|=||typestr|+||", "
         typestr =  typestr + ", ";
//// End|If
      }
//// Next|i
   } 
//// typestr|=||typestr|+||"}"
   typestr =  typestr + "}";
//// jsLines(jsidx).text|=||jsLines(jsidx).text|+||" QB.setTypeMap("|+||typestr|+||");"
   QB.arrayValue(jsLines, [ jsidx]).value .text = QB.arrayValue(jsLines, [ jsidx]).value .text + " QB.setTypeMap("  +  typestr + ");";
}
async function sub_ResetDataStructures() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
//// ReDim|As|CodeLine|lines(0)
   QB.resizeArray(lines, [{l:0,u: 0}], {line:0,text:'',mtype:0,moduleId:0,module:0}, false);  /* CODELINE */ 
//// ReDim|As|Method|methods(0)
   QB.resizeArray(methods, [{l:0,u: 0}], {line:0,lastLine:0,type:'',returnType:'',name:'',uname:'',argc:0,args:'',jsname:'',sync:0,builtin:0,dynamic:0}, false);  /* METHOD */ 
//// ReDim|As|QBType|types(0)
   QB.resizeArray(types, [{l:0,u: 0}], {line:0,name:'',argc:0,args:''}, false);  /* QBTYPE */ 
//// ReDim|As|Variable|typeVars(0)
   QB.resizeArray(typeVars, [{l:0,u: 0}], {type:'',name:'',jsname:'',isConst:0,isArray:0,arraySize:0,typeId:0}, false);  /* VARIABLE */ 
//// ReDim|As|Variable|globalVars(0)
   QB.resizeArray(globalVars, [{l:0,u: 0}], {type:'',name:'',jsname:'',isConst:0,isArray:0,arraySize:0,typeId:0}, false);  /* VARIABLE */ 
//// ReDim|As|Variable|localVars(0)
   QB.resizeArray(localVars, [{l:0,u: 0}], {type:'',name:'',jsname:'',isConst:0,isArray:0,arraySize:0,typeId:0}, false);  /* VARIABLE */ 
//// ReDim|As|String|dataArray(0)
   QB.resizeArray(dataArray, [{l:0,u: 0}], '', false);  /* STRING */ 
//// ReDim|As|Label|dataLabels(0)
   QB.resizeArray(dataLabels, [{l:0,u: 0}], {text:'',index:0}, false);  /* LABEL */ 
//// ReDim|As|Module|modules(0)
   QB.resizeArray(modules, [{l:0,u: 0}], {name:'',path:'',source:'',exportMethods:{},exportConsts:{},imports:{},processed:0}, false);  /* MODULE */ 
//// ReDim|As|Method|exportMethods(0)
   QB.resizeArray(exportMethods, [{l:0,u: 0}], {line:0,lastLine:0,type:'',returnType:'',name:'',uname:'',argc:0,args:'',jsname:'',sync:0,builtin:0,dynamic:0}, false);  /* METHOD */ 
//// ReDim|As|Variable|exportConsts(0)
   QB.resizeArray(exportConsts, [{l:0,u: 0}], {type:'',name:'',jsname:'',isConst:0,isArray:0,arraySize:0,typeId:0}, false);  /* VARIABLE */ 
//// currentMethod|=||""
   currentMethod = "";
//// programMethods|=||0
   programMethods = Math.round(  0 );
//// staticVarLine|=||0
   staticVarLine = Math.round(  0 );
//// optionExplicit|=||False
   optionExplicit = Math.round(  False );
//// optionExplicitArray|=||False
   optionExplicitArray = Math.round(  False );
}
async function sub_InitData() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
//// If|UBound(dataArray)|<|1|Then
   if ((QB.func_UBound(  dataArray))  < 1) {
//// Exit|Sub
      return;
//// End|If
   }
//// Dim|ds|As|String
   var ds = '';  /* STRING */ 
//// ds|=||"["|+||Join(dataArray()|,||1|,||-|1|,||",")|+||"]"
   ds = "["  + (await func_Join( dataArray ,    1,    - 1,   ","))  + "]";
//// AddJSLine|0|,||"QB.setData("|+||ds|+||");"
   await sub_AddJSLine(  0,   "QB.setData("  +  ds + ");");
//// Dim|i|As|Integer
   var i = 0;  /* INTEGER */ 
//// For|i|=||1|To|UBound(dataLabels)
   var ___v0000000029 = 0; ___l0000000028: for ( i=  1; (1 > 0) ? ( i <= (QB.func_UBound(  dataLabels))) : ( i >= (QB.func_UBound(  dataLabels)));  i+=1) { if (QB.halted()) { return; } ___v0000000029++;   if (___v0000000029 % 100 == 0) { await QB.autoLimit(); }
//// AddJSLine|0|,||"QB.setDataLabel('"|+||dataLabels(i).text|+||"', "|+||Str$(dataLabels(i).index)|+||");"
      await sub_AddJSLine(  0,   "QB.setDataLabel('"  + QB.arrayValue(dataLabels, [ i]).value .text + "', "  + (QB.func_Str( QB.arrayValue(dataLabels, [ i]).value .index))  + ");");
//// Next|i
   } 
}
async function sub_PrintJS() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
//// Dim|i|As|Integer
   var i = 0;  /* INTEGER */ 
//// For|i|=||1|To|UBound(jsLines)
   var ___v000000002B = 0; ___l000000002A: for ( i=  1; (1 > 0) ? ( i <= (QB.func_UBound(  jsLines))) : ( i >= (QB.func_UBound(  jsLines)));  i+=1) { if (QB.halted()) { return; } ___v000000002B++;   if (___v000000002B % 100 == 0) { await QB.autoLimit(); }
//// Print|jsLines(i).text
      await QB.sub_Print([QB.arrayValue(jsLines, [ i]).value .text]);
//// Next|i
   } 
}
async function sub_ConvertLines(firstLine/*INTEGER*/,lastLine/*INTEGER*/,functionName/*STRING*/) {
if (QB.halted()) { return; }; firstLine = Math.round(firstLine); lastLine = Math.round(lastLine); 
/* implicit variables: */ 
//// Dim|typeMode|As|Integer
   var typeMode = 0;  /* INTEGER */ 
//// typeMode|=||False
   typeMode = Math.round(  False );
//// Dim|jsMode|As|Integer
   var jsMode = 0;  /* INTEGER */ 
//// jsMode|=||False
   jsMode = Math.round(  False );
//// Dim|ignoreMode|As|Integer
   var ignoreMode = 0;  /* INTEGER */ 
//// ignoreMode|=||False
   ignoreMode = Math.round(  False );
//// Dim|As|Integer|i|,||j
   var i = 0;  /* INTEGER */ var j = 0;  /* INTEGER */ 
//// Dim|indent|As|Integer
   var indent = 0;  /* INTEGER */ 
//// Dim|tempIndent|As|Integer
   var tempIndent = 0;  /* INTEGER */ 
//// Dim|m|As|Method
   var m = {line:0,lastLine:0,type:'',returnType:'',name:'',uname:'',argc:0,args:'',jsname:'',sync:0,builtin:0,dynamic:0};  /* METHOD */ 
//// Dim|totalIndent|As|Integer
   var totalIndent = 0;  /* INTEGER */ 
//// totalIndent|=||1
   totalIndent = Math.round(  1 );
//// Dim|containers(10000)|As|Container
   var containers = QB.initArray([{l:0,u: 10000}], {mode:0,type:'',label:'',line:0,caseCount:0,caseVar:'',everyCase:0});  /* CONTAINER */ 
//// Dim|cindex|As|Integer
   var cindex = 0;  /* INTEGER */ 
//// Dim|caseVar|As|String
   var caseVar = '';  /* STRING */ 
//// Dim|currType|As|Integer
   var currType = 0;  /* INTEGER */ 
//// Dim|loopIndex|As|String
   var loopIndex = '';  /* STRING */ 
//// Dim|sfix|As|String
   var sfix = '';  /* STRING */ 
//// Dim|ctype|As|String
   var ctype = '';  /* STRING */ 
//// AddJSLine|firstLine|,||"/* implicit variables: */ "
   await sub_AddJSLine(  firstLine,   "/* implicit variables: */ ");
//// implicitVarLine|=||UBound(jsLines)
   implicitVarLine = Math.round( (QB.func_UBound(  jsLines)) );
//// gotoMode|=||False
   gotoMode = Math.round(  False );
//// ReDim|m(0)|As|String
   var m = QB.initArray([{l:0,u: 0}], '');  /* STRING */ 
//// For|i|=||firstLine|To|lastLine
   var ___v000000002D = 0; ___l000000002C: for ( i=  firstLine; (1 > 0) ? ( i <=  lastLine) : ( i >=  lastLine);  i+=1) { if (QB.halted()) { return; } ___v000000002D++;   if (___v000000002D % 100 == 0) { await QB.autoLimit(); }
//// If|jsMode|Then
      if ( jsMode) {
//// If|String.Search(lines(i).text|,||"^\\s*(\\$\\b(?i:end|else|elseif))")|Then
         if ((await String.func_Search( QB.arrayValue(lines, [ i]).value .text,   "^\\s*(\\$\\b(?i:end|else|elseif))")) ) {
//// jsMode|=||False
            jsMode = Math.round(  False );
//// End|If
         }
//// Continue
         continue;
//// ElseIf|String.Search(lines(i).text|,||"^\\s*(\\$\\b(?i:if|elseif))\\s+(?i:javascript)")|Then
      } else if ((await String.func_Search( QB.arrayValue(lines, [ i]).value .text,   "^\\s*(\\$\\b(?i:if|elseif))\\s+(?i:javascript)")) ) {
//// jsMode|=||True
         jsMode = Math.round(  True );
//// Continue
         continue;
//// End|If
      }
//// m|=||String.Match(lines(i).text|,||Chr$(34)|+||"(?:[^"|+||Chr(34)|+||"\\\\]|\\\\.)*"|+||Chr$(34)|+||"|(\\b(?i:goto|gosub)[ \\t])"|,||1)
      m = (await String.func_Match( QB.arrayValue(lines, [ i]).value .text,   (QB.func_Chr(  34))  + "(?:[^"  + (QB.func_Chr(  34))  + "\\\\]|\\\\.)*"  + (QB.func_Chr(  34))  + "|(\\b(?i:goto|gosub)[ \\t])" ,    1));
//// If|UBound(m)|Then
      if ((QB.func_UBound(  m)) ) {
//// gotoMode|=||True
         gotoMode = Math.round(  True );
//// Exit|For
         break ___l000000002C;
//// End|If
      }
//// Next|i
   } 
//// If|gotoMode|Then
   if ( gotoMode) {
//// AddJSLine|0|,||"   var __qbjs_fi = 0;"
      await sub_AddJSLine(  0,   "   var __qbjs_fi = 0;");
//// AddJSLine|0|,||"   var __qbjs_labels = {};"
      await sub_AddJSLine(  0,   "   var __qbjs_labels = {};");
//// AddJSLine|0|,||"   var __qbjs_stack = [];"
      await sub_AddJSLine(  0,   "   var __qbjs_stack = [];");
//// AddJSLine|0|,||"   var __qbjs_funcs = [];"
      await sub_AddJSLine(  0,   "   var __qbjs_funcs = [];");
//// End|If
   }
//// jsMode|=||False
   jsMode = Math.round(  False );
//// For|i|=||firstLine|To|lastLine
   var ___v000000002F = 0; ___l000000002E: for ( i=  firstLine; (1 > 0) ? ( i <=  lastLine) : ( i >=  lastLine);  i+=1) { if (QB.halted()) { return; } ___v000000002F++;   if (___v000000002F % 100 == 0) { await QB.autoLimit(); }
//// indent|=||0
      indent = Math.round(  0 );
//// tempIndent|=||0
      tempIndent = Math.round(  0 );
//// Dim|l|As|String
      var l = '';  /* STRING */ 
//// l|=||String.Trim(lines(i).text)
      l = (await String.func_Trim( QB.arrayValue(lines, [ i]).value .text));
//// If|Left$(l|,||1)|=||"?"|And|Mid$(l|,||2|,||1)|<>||" "|Then
      if ((QB.func_Left(  l,    1))  ==  "?"  & (QB.func_Mid(  l,    2,    1))  !=  " " ) {
//// l|=||"Print "|+||Mid$(l|,||2)
         l = "Print "  + (QB.func_Mid(  l,    2));
//// End|If
      }
//// If|UCase$(Left$(l|,||5))|=||"MID$("|Then
      if ((QB.func_UCase( (QB.func_Left(  l,    5))))  ==  "MID$(" ) {
//// l|=||Left$(l|,||4)|+||" "|+||Mid$(l|,||5)
         l = (QB.func_Left(  l,    4))  + " "  + (QB.func_Mid(  l,    5));
//// End|If
      }
//// ReDim|As|String|parts(0)
      var parts = QB.initArray([{l:0,u: 0}], '');  /* STRING */ 
//// Dim|c|As|Integer
      var c = 0;  /* INTEGER */ 
//// c|=||SLSplit(l|,||parts()|,||True)
      c = Math.round( (await func_SLSplit(  l,   parts ,    True)) );
//// If|c|<|1|Then
      if ( c < 1) {
//// _Continue
         continue;
//// End|If
      }
//// If|PrintTokenizedLine|Then
      if ( PrintTokenizedLine) {
//// AddJSLine|0|,||"//// "|+||Join(parts()|,||1|,||-||1|,||"|")
         await sub_AddJSLine(  0,   "//// "  + (await func_Join( parts ,    1,    -  1,   "|")));
//// End|If
      }
//// Dim|js|As|String
      var js = '';  /* STRING */ 
//// js|=||""
      js = "";
//// Dim|first|As|String
      var first = '';  /* STRING */ 
//// first|=||UCase$(parts(1))
      first = (QB.func_UCase( QB.arrayValue(parts, [ 1]).value));
//// sfix|=||FixCondition(first|,||parts()|,||1|,||"")
      sfix = (await func_FixCondition(  first,   parts ,    1,   ""));
//// If|sfix|<>||""|Then
      if ( sfix !=  "" ) {
//// first|=||sfix
         first =  sfix;
//// End|If
      }
//// If|jsMode|=||True|Then
      if ( jsMode ==   True) {
//// Dim|indentstr|As|String
         var indentstr = '';  /* STRING */ 
//// indentstr|=||Space$((totalIndent|+||tempIndent)|*||3)
         indentstr = (QB.func_Space( ( totalIndent +  tempIndent)  *  3));
//// If|Left$(first|,||4)|=||"$END"|Then
         if ((QB.func_Left(  first,    4))  ==  "$END" ) {
//// If|jsMode|Then
            if ( jsMode) {
//// jsMode|=||False
               jsMode = Math.round(  False );
//// AddJSLine|0|,||indentstr|+||"//-------- END JS native code block --------"
               await sub_AddJSLine(  0,    indentstr + "//-------- END JS native code block --------");
//// If|gotoMode|Then
               if ( gotoMode) {
//// AddJSLine|0|,||indentstr|+||"});"
                  await sub_AddJSLine(  0,    indentstr + "});");
//// End|If
               }
//// End|If
            }
//// Else
         } else {
//// AddJSLine|i|,||indentstr|+||lines(i).text
            await sub_AddJSLine(  i,    indentstr + QB.arrayValue(lines, [ i]).value .text);
//// End|If
         }
//// ElseIf|ignoreMode|=||True|Then
      } else if ( ignoreMode ==   True) {
//// If|Left$(first|,||4)|=||"$END"|Then
         if ((QB.func_Left(  first,    4))  ==  "$END" ) {
//// ignoreMode|=||False
            ignoreMode = Math.round(  False );
//// End|If
         }
//// ElseIf|Left$(first|,||4)|=||"$END"|Then
      } else if ((QB.func_Left(  first,    4))  ==  "$END" ) {
//// ElseIf|first|=||"$ELSE"|Or|first|=||"$ELSEIF"|Then
      } else if ( first ==  "$ELSE"  |  first ==  "$ELSEIF" ) {
//// ignoreMode|=||True
         ignoreMode = Math.round(  True );
//// ElseIf|typeMode|=||True|Then
      } else if ( typeMode ==   True) {
//// If|first|=||"END"|Then
         if ( first ==  "END" ) {
//// Dim|second|As|String
            var second = '';  /* STRING */ 
//// second|=||UCase$(parts(2))
            second = (QB.func_UCase( QB.arrayValue(parts, [ 2]).value));
//// If|second|=||"TYPE"|Then
            if ( second ==  "TYPE" ) {
//// typeMode|=||False
               typeMode = Math.round(  False );
//// End|If
            }
//// Else
         } else {
//// DeclareTypeVar|parts()|,||currType|,||i
            await sub_DeclareTypeVar( parts ,    currType,    i);
//// End|If
         }
//// Else
      } else {
//// CheckParen|lines(i).text|,||i
         await sub_CheckParen( QB.arrayValue(lines, [ i]).value .text,    i);
//// If|Left$(first|,||3)|=||"$$$"|Then
         if ((QB.func_Left(  first,    3))  ==  "$$$" ) {
//// Dim|lbl|As|String
            var lbl = '';  /* STRING */ 
//// lbl|=||Mid$(first|,||4)
            lbl = (QB.func_Mid(  first,    4));
//// AddJSLine|i|,||"// "|+||lbl|+||":"
            await sub_AddJSLine(  i,   "// "  +  lbl + ":");
//// If|gotoMode|Then
            if ( gotoMode) {
//// AddJSLine|i|,||Space$((totalIndent|+||tempIndent)|*||3)|+||"__qbjs_labels['"|+||lbl|+||"'] = __qbjs_funcs.length;"
               await sub_AddJSLine(  i,   (QB.func_Space( ( totalIndent +  tempIndent)  *  3))  + "__qbjs_labels['"  +  lbl + "'] = __qbjs_funcs.length;");
//// End|If
            }
//// Continue
            continue;
//// End|If
         }
//// If|first|<>||"CASE"|AndAlso|first|<>||"END"|AndAlso|containers(cindex).type|=||"SELECT"|Then
         if ( first !=  "CASE"  &&  first !=  "END"  && QB.arrayValue(containers, [ cindex]).value .type ==  "SELECT" ) {
//// AddError|i|,||"Expected CASE expression: "|+||first
            await sub_AddError(  i,   "Expected CASE expression: "  +  first);
//// End|If
         }
//// If|Sys.Call(Number.isInteger|,||,||+|first)|Then
         if ((await Sys.func_Call(  Number.isInteger, undefined,    + first)) ) {
//// If|gotoMode|Then
            if ( gotoMode) {
//// AddJSLine|i|,||Space$((totalIndent|+||tempIndent)|*||3)|+||"__qbjs_labels['"|+||first|+||"'] = __qbjs_funcs.length;"
               await sub_AddJSLine(  i,   (QB.func_Space( ( totalIndent +  tempIndent)  *  3))  + "__qbjs_labels['"  +  first + "'] = __qbjs_funcs.length;");
//// End|If
            }
//// If|UBound(parts)|=||1|Then
            if ((QB.func_UBound(  parts))  ==   1) {
//// Continue
               continue;
//// End|If
            }
//// Dim|l2|As|Object
            var l2 = {};  /* OBJECT */ 
//// l2|=||JSArray.Create(parts)
            l2 = (await JSArray.func_Create(  parts));
//// Dim|discard|As|String
            var discard = '';  /* STRING */ 
//// discard|=||JSArray.Shift(l2)
            discard = (await JSArray.func_Shift(  l2));
//// parts|=||JSArray.ToQBArray(l2)
            parts = (await JSArray.func_ToQBArray(  l2));
//// first|=||UCase$(parts(1))
            first = (QB.func_UCase( QB.arrayValue(parts, [ 1]).value));
//// End|If
         }
//// If|gotoMode|AndAlso|first|=||"GOTO"|Then
         if ( gotoMode &&  first ==  "GOTO" ) {
//// If|UBound(parts)|<>||2|Then
            if ((QB.func_UBound(  parts))  !=   2) {
//// AddError|i|,||"Syntax Error, Expected: 'GOTO [label or line number]"
               await sub_AddError(  i,   "Syntax Error, Expected: 'GOTO [label or line number]");
//// Else
            } else {
//// js|=||"__qbjs_fi = __qbjs_labels['"|+||UCase$(parts(2))|+||"'] - 1;"
               js = "__qbjs_fi = __qbjs_labels['"  + (QB.func_UCase( QB.arrayValue(parts, [ 2]).value))  + "'] - 1;";
//// End|If
            }
//// ElseIf|gotoMode|AndAlso|first|=||"GOSUB"|Then
         } else if ( gotoMode &&  first ==  "GOSUB" ) {
//// If|UBound(parts)|<>||2|Then
            if ((QB.func_UBound(  parts))  !=   2) {
//// AddError|i|,||"Syntax Error, Expected: 'GOSUB [label or line number]"
               await sub_AddError(  i,   "Syntax Error, Expected: 'GOSUB [label or line number]");
//// Else
            } else {
//// Dim|indentstr|As|String
               var indentstr = '';  /* STRING */ 
//// indentstr|=||Space$((totalIndent|+||tempIndent)|*||3)
               indentstr = (QB.func_Space( ( totalIndent +  tempIndent)  *  3));
//// AddJSLine|i|,||indentstr|+||"__qbjs_funcs.push(async function() { console.log(__qbjs_fi); __qbjs_stack.push(__qbjs_fi + 1); });"
               await sub_AddJSLine(  i,    indentstr + "__qbjs_funcs.push(async function() { console.log(__qbjs_fi); __qbjs_stack.push(__qbjs_fi + 1); });");
//// AddJSLine|i|,||indentstr|+||"__qbjs_funcs.push(async function() { __qbjs_fi = __qbjs_labels['"|+||UCase$(parts(2))|+||"'] - 1; });"
               await sub_AddJSLine(  i,    indentstr + "__qbjs_funcs.push(async function() { __qbjs_fi = __qbjs_labels['"  + (QB.func_UCase( QB.arrayValue(parts, [ 2]).value))  + "'] - 1; });");
//// End|If
            }
//// ElseIf|gotoMode|AndAlso|first|=||"RETURN"|Then
         } else if ( gotoMode &&  first ==  "RETURN" ) {
//// js|=||"__qbjs_fi = __qbjs_stack.pop();"
            js = "__qbjs_fi = __qbjs_stack.pop();";
//// ElseIf|first|=||"CONST"|Then
         } else if ( first ==  "CONST" ) {
//// ReDim|As|String|constParts(0)
            var constParts = QB.initArray([{l:0,u: 0}], '');  /* STRING */ 
//// Dim|As|Integer|constCount
            var constCount = 0;  /* INTEGER */ 
//// constCount|=||ListSplit(Join(parts()|,||2|,||-|1|,||" ")|,||constParts())
            constCount = Math.round( (await func_ListSplit( (await func_Join( parts ,    2,    - 1,   " ")) ,   constParts)) );
//// Dim|constIdx|As|Integer
            var constIdx = 0;  /* INTEGER */ 
//// For|constIdx|=||1|To|constCount
            var ___v0000000031 = 0; ___l0000000030: for ( constIdx=  1; (1 > 0) ? ( constIdx <=  constCount) : ( constIdx >=  constCount);  constIdx+=1) { if (QB.halted()) { return; } ___v0000000031++;   if (___v0000000031 % 100 == 0) { await QB.autoLimit(); }
//// Dim|eqi|As|Integer
               var eqi = 0;  /* INTEGER */ 
//// eqi|=||InStr(constParts(constIdx)|,||"=")
               eqi = Math.round( (QB.func_InStr( QB.arrayValue(constParts, [ constIdx]).value ,   "=")) );
//// If|eqi|<|1|Then
               if ( eqi < 1) {
//// AddWarning|i|,||"Invalid Const syntax: ["|+||constParts(constIdx)|+||"]"
                  await sub_AddWarning(  i,   "Invalid Const syntax: ["  + QB.arrayValue(constParts, [ constIdx]).value  + "]");
//// Else
               } else {
//// Dim|As|String|cleft|,||cright
                  var cleft = '';  /* STRING */ var cright = '';  /* STRING */ 
//// cleft|=||Left$(constParts(constIdx)|,||eqi|-||1)
                  cleft = (QB.func_Left( QB.arrayValue(constParts, [ constIdx]).value ,    eqi -  1));
//// cright|=||Mid$(constParts(constIdx)|,||eqi|+||1)
                  cright = (QB.func_Mid( QB.arrayValue(constParts, [ constIdx]).value ,    eqi +  1));
//// Dim|cjsname|As|String
                  var cjsname = '';  /* STRING */ 
//// cjsname|=||String.Replace(cleft|,||"."|,||"$_")
                  cjsname = (await String.func_Replace(  cleft,   "." ,   "$_"));
//// If|functionName|=||""|Then
                  if ( functionName ==  "" ) {
//// jsLines(constVarLine).text|=||jsLines(constVarLine).text|+||"const "|+||cjsname|+||" = "|+||ConvertExpression(cright|,||i)|+||"; "
                     QB.arrayValue(jsLines, [ constVarLine]).value .text = QB.arrayValue(jsLines, [ constVarLine]).value .text + "const "  +  cjsname + " = "  + (await func_ConvertExpression(  cright,    i))  + "; ";
//// Else
                  } else {
//// js|=||js|+||"const "|+||cjsname|+||" = "|+||ConvertExpression(cright|,||i)|+||"; "
                     js =  js + "const "  +  cjsname + " = "  + (await func_ConvertExpression(  cright,    i))  + "; ";
//// End|If
                  }
//// AddConst|String.Trim(cleft)|,||functionName
                  await sub_AddConst( (await String.func_Trim(  cleft)) ,    functionName);
//// End|If
               }
//// Next|constIdx
            } 
//// ElseIf|first|=||"OPTION"|Then
         } else if ( first ==  "OPTION" ) {
//// second|=||UCase$(String.Trim(parts(2)))
            second = (QB.func_UCase( (await String.func_Trim( QB.arrayValue(parts, [ 2]).value))));
//// If|second|=||"_EXPLICIT"|Or|second|=||"EXPLICIT"|Then
            if ( second ==  "_EXPLICIT"  |  second ==  "EXPLICIT" ) {
//// optionExplicit|=||True
               optionExplicit = Math.round(  True );
//// ElseIf|second|=||"_EXPLICITARRAY"|Or|second|=||"EXPLICITARRAY"|Then
            } else if ( second ==  "_EXPLICITARRAY"  |  second ==  "EXPLICITARRAY" ) {
//// optionExplicitArray|=||True
               optionExplicitArray = Math.round(  True );
//// End|If
            }
//// ElseIf|first|=||"DIM"|Or|first|=||"REDIM"|Or|first|=||"STATIC"|Or|first|=||"SHARED"|Or|first|=||"COMMON"|Then
         } else if ( first ==  "DIM"  |  first ==  "REDIM"  |  first ==  "STATIC"  |  first ==  "SHARED"  |  first ==  "COMMON" ) {
//// js|=||DeclareVar(parts()|,||i)
            js = (await func_DeclareVar( parts ,    i));
//// ElseIf|first|=||"SELECT"|Then
         } else if ( first ==  "SELECT" ) {
//// cindex|=||cindex|+||1
            cindex = Math.round(  cindex +  1 );
//// containers(cindex).type|=||"SELECT"
            QB.arrayValue(containers, [ cindex]).value .type = "SELECT";
//// containers(cindex).line|=||i
            QB.arrayValue(containers, [ cindex]).value .line = Math.round(  i );
//// caseVar|=||GenJSVar
            caseVar = await func_GenJSVar();
//// containers(cindex).label|=||GenJSVar
            QB.arrayValue(containers, [ cindex]).value .label = await func_GenJSVar();
//// containers(cindex).caseVar|=||caseVar
            QB.arrayValue(containers, [ cindex]).value .caseVar =  caseVar;
//// containers(cindex).caseCount|=||0
            QB.arrayValue(containers, [ cindex]).value .caseCount = Math.round(  0 );
//// containers(cindex).isLoop|=||False
            QB.arrayValue(containers, [ cindex]).value .isLoop =  False;
//// If|Not|gotoMode|Then
            if (~ gotoMode) {
//// js|=||containers(cindex).label|+||": { "
               js = QB.arrayValue(containers, [ cindex]).value .label + ": { ";
//// End|If
            }
//// If|UCase$(parts(2))|=||"EVERYCASE"|Then
            if ((QB.func_UCase( QB.arrayValue(parts, [ 2]).value))  ==  "EVERYCASE" ) {
//// containers(cindex).everyCase|=||True
               QB.arrayValue(containers, [ cindex]).value .everyCase = Math.round(  True );
//// End|If
            }
//// If|gotoMode|Then
            if ( gotoMode) {
//// jsLines(implicitVarLine).text|=||jsLines(implicitVarLine).text|+||"var "|+||caseVar|+||"; "
               QB.arrayValue(jsLines, [ implicitVarLine]).value .text = QB.arrayValue(jsLines, [ implicitVarLine]).value .text + "var "  +  caseVar + "; ";
//// js|=||caseVar|+||" = "|+||ConvertExpression(Join(parts()|,||3|,||-|1|,||" ")|,||i)|+||";"
               js =  caseVar + " = "  + (await func_ConvertExpression( (await func_Join( parts ,    3,    - 1,   " ")) ,    i))  + ";";
//// Else
            } else {
//// js|=||js|+||"var "|+||caseVar|+||" = "|+||ConvertExpression(Join(parts()|,||3|,||-|1|,||" ")|,||i)|+||"; "
               js =  js + "var "  +  caseVar + " = "  + (await func_ConvertExpression( (await func_Join( parts ,    3,    - 1,   " ")) ,    i))  + "; ";
//// End|If
            }
//// indent|=||1
            indent = Math.round(  1 );
//// ElseIf|first|=||"CASE"|Then
         } else if ( first ==  "CASE" ) {
//// Dim|indentstr|As|String
            var indentstr = '';  /* STRING */ 
//// indentstr|=||Space$((totalIndent|+||tempIndent)|*||3)
            indentstr = (QB.func_Space( ( totalIndent +  tempIndent)  *  3));
//// Dim|pcindex|As|Integer
            var pcindex = 0;  /* INTEGER */ 
//// pcindex|=||cindex
            pcindex = Math.round(  cindex );
//// If|containers(pcindex).type|=||"CASE"|Then
            if (QB.arrayValue(containers, [ pcindex]).value .type ==  "CASE" ) {
//// pcindex|=||cindex|-||1
               pcindex = Math.round(  cindex -  1 );
//// End|If
            }
//// If|containers(pcindex).type|<>||"SELECT"|Then
            if (QB.arrayValue(containers, [ pcindex]).value .type !=  "SELECT" ) {
//// AddError|i|,||"CASE without SELECT CASE"
               await sub_AddError(  i,   "CASE without SELECT CASE");
//// _Continue
               continue;
//// End|If
            }
//// If|containers(pcindex).caseCount|>|0|Then
            if (QB.arrayValue(containers, [ pcindex]).value .caseCount > 0) {
//// If|gotoMode|Then
               if ( gotoMode) {
//// If|Not|containers(pcindex).everyCase|Then
                  if (~QB.arrayValue(containers, [ pcindex]).value .everyCase) {
//// AddJSLine|i|,||indentstr|+||"__qbjs_funcs.push(async function() { __qbjs_fi = __qbjs_labels['"|+||containers(pcindex).label|+||"'] - 1; });"
                     await sub_AddJSLine(  i,    indentstr + "__qbjs_funcs.push(async function() { __qbjs_fi = __qbjs_labels['"  + QB.arrayValue(containers, [ pcindex]).value .label + "'] - 1; });");
//// End|If
                  }
//// AddJSLine|i|,||indentstr|+||"__qbjs_labels['"|+||containers(cindex).label|+||"'] = __qbjs_funcs.length;"
                  await sub_AddJSLine(  i,    indentstr + "__qbjs_labels['"  + QB.arrayValue(containers, [ cindex]).value .label + "'] = __qbjs_funcs.length;");
//// Else
               } else {
//// js|=||"} } "
                  js = "} } ";
//// End|If
               }
//// Else
            } else {
//// cindex|=||cindex|+||1
               cindex = Math.round(  cindex +  1 );
//// End|if
            }
//// containers(cindex).type|=||"CASE"
            QB.arrayValue(containers, [ cindex]).value .type = "CASE";
//// containers(cindex).line|=||i
            QB.arrayValue(containers, [ cindex]).value .line = Math.round(  i );
//// containers(cindex).label|=||GenJSVar
            QB.arrayValue(containers, [ cindex]).value .label = await func_GenJSVar();
//// containers(cindex).isLoop|=||False
            QB.arrayValue(containers, [ cindex]).value .isLoop =  False;
//// If|UCase$(parts(2))|=||"ELSE"|Then
            if ((QB.func_UCase( QB.arrayValue(parts, [ 2]).value))  ==  "ELSE" ) {
//// If|Not|gotoMode|Then
               if (~ gotoMode) {
//// If|Not|containers(pcindex).everyCase|Then
                  if (~QB.arrayValue(containers, [ pcindex]).value .everyCase) {
//// js|=||js|+||"else "
                     js =  js + "else ";
//// End|If
                  }
//// js|=||js|+||"{ "|+||containers(cindex).label|+||": { "
                  js =  js + "{ "  + QB.arrayValue(containers, [ cindex]).value .label + ": { ";
//// End|If
               }
//// ElseIf|UCase$(parts(2))|=||"IS"|Then
            } else if ((QB.func_UCase( QB.arrayValue(parts, [ 2]).value))  ==  "IS" ) {
//// If|containers(pcindex).caseCount|>|0|And|Not|containers(pcindex).everyCase|And|Not|gotoMode|Then
               if (QB.arrayValue(containers, [ pcindex]).value .caseCount > 0 & ~QB.arrayValue(containers, [ pcindex]).value .everyCase & ~ gotoMode) {
//// js|=||js|+||"else "
                  js =  js + "else ";
//// End|If
               }
//// Dim|condstr|As|String
               var condstr = '';  /* STRING */ 
//// condstr|=||containers(pcindex).caseVar|+||" "|+||ConvertExpression(Join(parts()|,||3|,||-|1|,||" ")|,||i)
               condstr = QB.arrayValue(containers, [ pcindex]).value .caseVar + " "  + (await func_ConvertExpression( (await func_Join( parts ,    3,    - 1,   " ")) ,    i));
//// If|gotoMode|Then
               if ( gotoMode) {
//// AddJSLine|i|,||indentstr|+||"__qbjs_funcs.push(async function() { if (!("|+||condstr|+||")) { __qbjs_fi = __qbjs_labels['"|+||containers(cindex).label|+||"'] - 1; } });"
                  await sub_AddJSLine(  i,    indentstr + "__qbjs_funcs.push(async function() { if (!("  +  condstr + ")) { __qbjs_fi = __qbjs_labels['"  + QB.arrayValue(containers, [ cindex]).value .label + "'] - 1; } });");
//// Else
               } else {
//// js|=||js|+||"if ( "|+||condstr|+||" ) { "|+||containers(cindex).label|+||": { "
                  js =  js + "if ( "  +  condstr + " ) { "  + QB.arrayValue(containers, [ cindex]).value .label + ": { ";
//// End|If
               }
//// Else
            } else {
//// ReDim|As|String|caseParts(0)
               var caseParts = QB.initArray([{l:0,u: 0}], '');  /* STRING */ 
//// Dim|cscount|As|Integer
               var cscount = 0;  /* INTEGER */ 
//// cscount|=||ListSplit(Join(parts()|,||2|,||-|1|,||" ")|,||caseParts())
               cscount = Math.round( (await func_ListSplit( (await func_Join( parts ,    2,    - 1,   " ")) ,   caseParts)) );
//// If|containers(pcindex).caseCount|>|0|And|Not|containers(pcindex).everyCase|And|Not|gotoMode|Then
               if (QB.arrayValue(containers, [ pcindex]).value .caseCount > 0 & ~QB.arrayValue(containers, [ pcindex]).value .everyCase & ~ gotoMode) {
//// js|=||js|+||"else "
                  js =  js + "else ";
//// End|If
               }
//// Dim|condstr|As|String
               var condstr = '';  /* STRING */ 
//// caseVar|=||containers(pcindex).caseVar
               caseVar = QB.arrayValue(containers, [ pcindex]).value .caseVar;
//// Dim|ci|As|Integer
               var ci = 0;  /* INTEGER */ 
//// For|ci|=||1|To|cscount
               var ___v0000000033 = 0; ___l0000000032: for ( ci=  1; (1 > 0) ? ( ci <=  cscount) : ( ci >=  cscount);  ci+=1) { if (QB.halted()) { return; } ___v0000000033++;   if (___v0000000033 % 100 == 0) { await QB.autoLimit(); }
//// If|ci|>|1|Then
                  if ( ci > 1) {
//// condstr|=||condstr|+||" || "
                     condstr =  condstr + " || ";
//// End|If
                  }
//// ReDim|As|String|caseSegments(0)
                  var caseSegments = QB.initArray([{l:0,u: 0}], '');  /* STRING */ 
//// Dim|As|Integer|csegcount|,||toIndex|,||csi
                  var csegcount = 0;  /* INTEGER */ var toIndex = 0;  /* INTEGER */ var csi = 0;  /* INTEGER */ 
//// toIndex|=||0
                  toIndex = Math.round(  0 );
//// csegcount|=||SLSplit2(caseParts(ci)|,||caseSegments())
                  csegcount = Math.round( (await func_SLSplit2( QB.arrayValue(caseParts, [ ci]).value ,   caseSegments)) );
//// For|csi|=||0|To|csegcount
                  var ___v0000000035 = 0; ___l0000000034: for ( csi=  0; (1 > 0) ? ( csi <=  csegcount) : ( csi >=  csegcount);  csi+=1) { if (QB.halted()) { return; } ___v0000000035++;   if (___v0000000035 % 100 == 0) { await QB.autoLimit(); }
//// If|"TO"|=||UCase$(caseSegments(csi))|Then
                     if ("TO"  ==  (QB.func_UCase( QB.arrayValue(caseSegments, [ csi]).value)) ) {
//// toIndex|=||csi
                        toIndex = Math.round(  csi );
//// Exit|For
                        break ___l0000000034;
//// End|If
                     }
//// Next|csi
                  } 
//// If|toIndex|=||0|Then
                  if ( toIndex ==   0) {
//// condstr|=||condstr|+||caseVar|+||" == "|+||ConvertExpression(caseParts(ci)|,||i)
                     condstr =  condstr +  caseVar + " == "  + (await func_ConvertExpression( QB.arrayValue(caseParts, [ ci]).value ,    i));
//// Else
                  } else {
//// Dim|As|String|lvalue|,||rvalue
                     var lvalue = '';  /* STRING */ var rvalue = '';  /* STRING */ 
//// lvalue|=||ConvertExpression(Join(caseSegments()|,||1|,||toIndex|-||1|,||" ")|,||i)
                     lvalue = (await func_ConvertExpression( (await func_Join( caseSegments ,    1,    toIndex -  1,   " ")) ,    i));
//// rvalue|=||ConvertExpression(Join(caseSegments()|,||toIndex|+||1|,||-|1|,||" ")|,||i)
                     rvalue = (await func_ConvertExpression( (await func_Join( caseSegments ,    toIndex +  1,    - 1,   " ")) ,    i));
//// condstr|=||condstr|+||"( "|+||caseVar|+||" >= "|+||lvalue|+||" && "|+||caseVar|+||" <= "|+||rvalue|+||") "
                     condstr =  condstr + "( "  +  caseVar + " >= "  +  lvalue + " && "  +  caseVar + " <= "  +  rvalue + ") ";
//// End|If
                  }
//// Next|ci
               } 
//// If|gotoMode|Then
               if ( gotoMode) {
//// AddJSLine|i|,||indentstr|+||"__qbjs_funcs.push(async function() { if (!("|+||condstr|+||")) { __qbjs_fi = __qbjs_labels['"|+||containers(cindex).label|+||"'] - 1; } });"
                  await sub_AddJSLine(  i,    indentstr + "__qbjs_funcs.push(async function() { if (!("  +  condstr + ")) { __qbjs_fi = __qbjs_labels['"  + QB.arrayValue(containers, [ cindex]).value .label + "'] - 1; } });");
//// Else
               } else {
//// js|=||js|+||"if ("|+||condstr|+||") {"|+||containers(cindex).label|+||": { "
                  js =  js + "if ("  +  condstr + ") {"  + QB.arrayValue(containers, [ cindex]).value .label + ": { ";
//// End|If
               }
//// End|If
            }
//// containers(pcindex).caseCount|=||containers(pcindex).caseCount|+||1
            QB.arrayValue(containers, [ pcindex]).value .caseCount = Math.round( QB.arrayValue(containers, [ pcindex]).value .caseCount +  1 );
//// ElseIf|first|=||"FOR"|Then
         } else if ( first ==  "FOR" ) {
//// Dim|fstep|As|String
            var fstep = '';  /* STRING */ 
//// fstep|=||"1"
            fstep = "1";
//// Dim|eqIdx|As|Integer
            var eqIdx = 0;  /* INTEGER */ 
//// Dim|toIdx|As|Integer
            var toIdx = 0;  /* INTEGER */ 
//// Dim|stepIdx|As|Integer
            var stepIdx = 0;  /* INTEGER */ 
//// stepIdx|=||0
            stepIdx = Math.round(  0 );
//// Dim|fi|As|Integer
            var fi = 0;  /* INTEGER */ 
//// For|fi|=||2|To|UBound(parts)
            var ___v0000000037 = 0; ___l0000000036: for ( fi=  2; (1 > 0) ? ( fi <= (QB.func_UBound(  parts))) : ( fi >= (QB.func_UBound(  parts)));  fi+=1) { if (QB.halted()) { return; } ___v0000000037++;   if (___v0000000037 % 100 == 0) { await QB.autoLimit(); }
//// Dim|fword|As|String
               var fword = '';  /* STRING */ 
//// fword|=||UCase$(parts(fi))
               fword = (QB.func_UCase( QB.arrayValue(parts, [ fi]).value));
//// If|fword|=||"="|Then
               if ( fword ==  "=" ) {
//// eqIdx|=||fi
                  eqIdx = Math.round(  fi );
//// ElseIf|fword|=||"TO"|Then
               } else if ( fword ==  "TO" ) {
//// toIdx|=||fi
                  toIdx = Math.round(  fi );
//// ElseIf|fword|=||"STEP"|Then
               } else if ( fword ==  "STEP" ) {
//// stepIdx|=||fi
                  stepIdx = Math.round(  fi );
//// fstep|=||ConvertExpression(Join(parts()|,||fi|+||1|,||-|1|,||" ")|,||i)
                  fstep = (await func_ConvertExpression( (await func_Join( parts ,    fi +  1,    - 1,   " ")) ,    i));
//// End|If
               }
//// Next|fi
            } 
//// Dim|fvar|As|String
            var fvar = '';  /* STRING */ 
//// fvar|=||ConvertExpression(Join(parts()|,||2|,||eqIdx|-||1|,||" ")|,||i)
            fvar = (await func_ConvertExpression( (await func_Join( parts ,    2,    eqIdx -  1,   " ")) ,    i));
//// Dim|sval|As|String
            var sval = '';  /* STRING */ 
//// sval|=||ConvertExpression(Join(parts()|,||eqIdx|+||1|,||toIdx|-||1|,||" ")|,||i)
            sval = (await func_ConvertExpression( (await func_Join( parts ,    eqIdx +  1,    toIdx -  1,   " ")) ,    i));
//// Dim|uval|As|String
            var uval = '';  /* STRING */ 
//// uval|=||ConvertExpression(Join(parts()|,||toIdx|+||1|,||stepIdx|-||1|,||" ")|,||i)
            uval = (await func_ConvertExpression( (await func_Join( parts ,    toIdx +  1,    stepIdx -  1,   " ")) ,    i));
//// cindex|=||cindex|+||1
            cindex = Math.round(  cindex +  1 );
//// containers(cindex).type|=||"FOR"
            QB.arrayValue(containers, [ cindex]).value .type = "FOR";
//// containers(cindex).label|=||GenJSLabel
            QB.arrayValue(containers, [ cindex]).value .label = await func_GenJSLabel();
//// containers(cindex).line|=||i
            QB.arrayValue(containers, [ cindex]).value .line = Math.round(  i );
//// containers(cindex).isLoop|=||True
            QB.arrayValue(containers, [ cindex]).value .isLoop =  True;
//// If|gotoMode|Then
            if ( gotoMode) {
//// Dim|indentstr|As|String
               var indentstr = '';  /* STRING */ 
//// indentstr|=||Space$((totalIndent|+||tempIndent)|*||3)
               indentstr = (QB.func_Space( ( totalIndent +  tempIndent)  *  3));
//// AddJSLine|i|,||indentstr|+||"__qbjs_funcs.push(async function() { "|+||fvar|+||" = "|+||sval|+||"; });"
               await sub_AddJSLine(  i,    indentstr + "__qbjs_funcs.push(async function() { "  +  fvar + " = "  +  sval + "; });");
//// AddJSLine|i|,||indentstr|+||"__qbjs_labels['"|+||containers(cindex).label|+||":START"|+||"'] = __qbjs_funcs.length;"
               await sub_AddJSLine(  i,    indentstr + "__qbjs_labels['"  + QB.arrayValue(containers, [ cindex]).value .label + ":START"  + "'] = __qbjs_funcs.length;");
//// AddJSLine|i|,||indentstr|+||"__qbjs_funcs.push(async function() { if (!(("|+||fstep|+||" > 0) ? ("|+||fvar|+||" <= "|+||uval|+||") : ("|+||fvar|+||" >= "|+||uval|+||"))) { __qbjs_fi = __qbjs_labels['"|+||containers(cindex).label|+||":END'] - 1; }});"
               await sub_AddJSLine(  i,    indentstr + "__qbjs_funcs.push(async function() { if (!(("  +  fstep + " > 0) ? ("  +  fvar + " <= "  +  uval + ") : ("  +  fvar + " >= "  +  uval + "))) { __qbjs_fi = __qbjs_labels['"  + QB.arrayValue(containers, [ cindex]).value .label + ":END'] - 1; }});");
//// containers(cindex).iterator|=||fvar|+||"+="|+||fstep;
               QB.arrayValue(containers, [ cindex]).value .iterator =  fvar + "+="  +  fstep;;
//// Else
            } else {
//// loopIndex|=||GenJSVar
               loopIndex = await func_GenJSVar();
//// js|=||"var "|+||loopIndex|+||" = 0; "|+||containers(cindex).label|+||":"
               js = "var "  +  loopIndex + " = 0; "  + QB.arrayValue(containers, [ cindex]).value .label + ":";
//// js|=||js|+||" for ("|+||fvar|+||"="|+||sval|+||"; ("|+||fstep|+||" > 0) ? ("|+||fvar|+||" <= "|+||uval|+||") : ("|+||fvar|+||" >= "|+||uval|+||"); "|+||fvar|+||"+="|+||fstep|+||") {"
               js =  js + " for ("  +  fvar + "="  +  sval + "; ("  +  fstep + " > 0) ? ("  +  fvar + " <= "  +  uval + ") : ("  +  fvar + " >= "  +  uval + "); "  +  fvar + "+="  +  fstep + ") {";
//// js|=||js|+||" if (QB.halted()) { return; } "
               js =  js + " if (QB.halted()) { return; } ";
//// js|=||js|+||loopIndex|+||"++; "
               js =  js +  loopIndex + "++; ";
//// js|=||js|+||"  if ("|+||loopIndex|+||" % 100 == 0) { await QB.autoLimit(); }"
               js =  js + "  if ("  +  loopIndex + " % 100 == 0) { await QB.autoLimit(); }";
//// End|If
            }
//// indent|=||1
            indent = Math.round(  1 );
//// ElseIf|first|=||"IF"|Then
         } else if ( first ==  "IF" ) {
//// cindex|=||cindex|+||1
            cindex = Math.round(  cindex +  1 );
//// containers(cindex).type|=||"IF"
            QB.arrayValue(containers, [ cindex]).value .type = "IF";
//// containers(cindex).line|=||i
            QB.arrayValue(containers, [ cindex]).value .line = Math.round(  i );
//// containers(cindex).isLoop|=||False
            QB.arrayValue(containers, [ cindex]).value .isLoop =  False;
//// Dim|As|Integer|thenIndex|,||thenFound
            var thenIndex = 0;  /* INTEGER */ var thenFound = 0;  /* INTEGER */ 
//// For|thenIndex|=||2|To|UBound(parts)
            var ___v0000000039 = 0; ___l0000000038: for ( thenIndex=  2; (1 > 0) ? ( thenIndex <= (QB.func_UBound(  parts))) : ( thenIndex >= (QB.func_UBound(  parts)));  thenIndex+=1) { if (QB.halted()) { return; } ___v0000000039++;   if (___v0000000039 % 100 == 0) { await QB.autoLimit(); }
//// If|UCase$(parts(thenIndex))|=||"THEN"|Then
               if ((QB.func_UCase( QB.arrayValue(parts, [ thenIndex]).value))  ==  "THEN" ) {
//// thenFound|=||True
                  thenFound = Math.round(  True );
//// Exit|For
                  break ___l0000000038;
//// End|If
               }
//// Next|thenIndex
            } 
//// If|Not|thenFound|Then
            if (~ thenFound) {
//// AddError|i|,||"IF statement missing THEN"
               await sub_AddError(  i,   "IF statement missing THEN");
//// End|If
            }
//// If|gotoMode|Then
            if ( gotoMode) {
//// containers(cindex).label|=||GenJSLabel
               QB.arrayValue(containers, [ cindex]).value .label = await func_GenJSLabel();
//// containers(cindex).clabel|=||GenJSLabel
               QB.arrayValue(containers, [ cindex]).value .clabel = await func_GenJSLabel();
//// js|=||"if (!("|+||ConvertExpression(Join(parts()|,||2|,||thenIndex|-||1|,||" ")|,||i)|+||")) { __qbjs_fi = __qbjs_labels['"|+||containers(cindex).clabel|+||"'] - 1; }"
               js = "if (!("  + (await func_ConvertExpression( (await func_Join( parts ,    2,    thenIndex -  1,   " ")) ,    i))  + ")) { __qbjs_fi = __qbjs_labels['"  + QB.arrayValue(containers, [ cindex]).value .clabel + "'] - 1; }";
//// Else
            } else {
//// js|=||"if ("|+||ConvertExpression(Join(parts()|,||2|,||thenIndex|-||1|,||" ")|,||i)|+||") {"
               js = "if ("  + (await func_ConvertExpression( (await func_Join( parts ,    2,    thenIndex -  1,   " ")) ,    i))  + ") {";
//// End|If
            }
//// indent|=||1
            indent = Math.round(  1 );
//// ElseIf|first|=||"ELSEIF"|Then
         } else if ( first ==  "ELSEIF" ) {
//// Dim|As|Integer|thenIndex|,||thenFound
            var thenIndex = 0;  /* INTEGER */ var thenFound = 0;  /* INTEGER */ 
//// For|thenIndex|=||2|To|UBound(parts)
            var ___v000000003B = 0; ___l000000003A: for ( thenIndex=  2; (1 > 0) ? ( thenIndex <= (QB.func_UBound(  parts))) : ( thenIndex >= (QB.func_UBound(  parts)));  thenIndex+=1) { if (QB.halted()) { return; } ___v000000003B++;   if (___v000000003B % 100 == 0) { await QB.autoLimit(); }
//// If|UCase$(parts(thenIndex))|=||"THEN"|Then
               if ((QB.func_UCase( QB.arrayValue(parts, [ thenIndex]).value))  ==  "THEN" ) {
//// thenFound|=||True
                  thenFound = Math.round(  True );
//// Exit|For
                  break ___l000000003A;
//// End|If
               }
//// Next|thenIndex
            } 
//// If|Not|thenFound|Then
            if (~ thenFound) {
//// AddError|i|,||"ELSEIF statement missing THEN"
               await sub_AddError(  i,   "ELSEIF statement missing THEN");
//// End|If
            }
//// If|gotoMode|Then
            if ( gotoMode) {
//// AddJSLine|i|,||Space$((totalIndent|+||tempIndent)|*||3)|+||"__qbjs_funcs.push(async function() { __qbjs_fi = __qbjs_labels['"|+||containers(cindex).label|+||"'] - 1; });"
               await sub_AddJSLine(  i,   (QB.func_Space( ( totalIndent +  tempIndent)  *  3))  + "__qbjs_funcs.push(async function() { __qbjs_fi = __qbjs_labels['"  + QB.arrayValue(containers, [ cindex]).value .label + "'] - 1; });");
//// AddJSLine|i|,||Space$((totalIndent|+||tempIndent)|*||3)|+||"__qbjs_labels['"|+||containers(cindex).clabel|+||"'] = __qbjs_funcs.length;"
               await sub_AddJSLine(  i,   (QB.func_Space( ( totalIndent +  tempIndent)  *  3))  + "__qbjs_labels['"  + QB.arrayValue(containers, [ cindex]).value .clabel + "'] = __qbjs_funcs.length;");
//// containers(cindex).clabel|=||GenJSLabel
               QB.arrayValue(containers, [ cindex]).value .clabel = await func_GenJSLabel();
//// AddJSLine|i|,||Space$((totalIndent|+||tempIndent)|*||3)|+||"__qbjs_funcs.push(async function() { if (!("|+||ConvertExpression(Join(parts()|,||2|,||thenIndex|-||1|,||" ")|,||i)|+||")) { __qbjs_fi = __qbjs_labels['"|+||containers(cindex).clabel|+||"'] - 1; } });"
               await sub_AddJSLine(  i,   (QB.func_Space( ( totalIndent +  tempIndent)  *  3))  + "__qbjs_funcs.push(async function() { if (!("  + (await func_ConvertExpression( (await func_Join( parts ,    2,    thenIndex -  1,   " ")) ,    i))  + ")) { __qbjs_fi = __qbjs_labels['"  + QB.arrayValue(containers, [ cindex]).value .clabel + "'] - 1; } });");
//// Else
            } else {
//// js|=||"} else if ("|+||ConvertExpression(Join(parts()|,||2|,||thenIndex|-||1|,||" ")|,||i)|+||") {"
               js = "} else if ("  + (await func_ConvertExpression( (await func_Join( parts ,    2,    thenIndex -  1,   " ")) ,    i))  + ") {";
//// End|If
            }
//// tempIndent|=||-|1
            tempIndent = Math.round(  - 1 );
//// ElseIf|first|=||"ELSE"|Then
         } else if ( first ==  "ELSE" ) {
//// If|gotoMode|Then
            if ( gotoMode) {
//// js|=||"__qbjs_fi = __qbjs_labels['"|+||containers(cindex).label|+||"'] - 1;"
               js = "__qbjs_fi = __qbjs_labels['"  + QB.arrayValue(containers, [ cindex]).value .label + "'] - 1;";
//// AddJSLine|i|,||Space$((totalIndent|+||tempIndent)|*||3)|+||"__qbjs_labels['"|+||containers(cindex).clabel|+||"'] = __qbjs_funcs.length + 1;"
               await sub_AddJSLine(  i,   (QB.func_Space( ( totalIndent +  tempIndent)  *  3))  + "__qbjs_labels['"  + QB.arrayValue(containers, [ cindex]).value .clabel + "'] = __qbjs_funcs.length + 1;");
//// containers(cindex).clabel|=||GenJSLabel
               QB.arrayValue(containers, [ cindex]).value .clabel = await func_GenJSLabel();
//// Else
            } else {
//// js|=||"} else {"
               js = "} else {";
//// End|If
            }
//// tempIndent|=||-|1
            tempIndent = Math.round(  - 1 );
//// ElseIf|first|=||"NEXT"|Then
         } else if ( first ==  "NEXT" ) {
//// Dim|indentstr|As|String
            var indentstr = '';  /* STRING */ 
//// indentstr|=||Space$((totalIndent|+||tempIndent)|*||3)
            indentstr = (QB.func_Space( ( totalIndent +  tempIndent)  *  3));
//// If|c|>|1|Then
            if ( c > 1) {
//// ReDim|nparts(0)|As|String
               var nparts = QB.initArray([{l:0,u: 0}], '');  /* STRING */ 
//// Dim|npcount|As|Integer
               var npcount = 0;  /* INTEGER */ 
//// Dim|npi|As|Integer
               var npi = 0;  /* INTEGER */ 
//// npcount|=||ListSplit(Join(parts()|,||2|,||-|1|,||" ")|,||nparts())
               npcount = Math.round( (await func_ListSplit( (await func_Join( parts ,    2,    - 1,   " ")) ,   nparts)) );
//// For|npi|=||1|To|npcount
               var ___v000000003D = 0; ___l000000003C: for ( npi=  1; (1 > 0) ? ( npi <=  npcount) : ( npi >=  npcount);  npi+=1) { if (QB.halted()) { return; } ___v000000003D++;   if (___v000000003D % 100 == 0) { await QB.autoLimit(); }
//// If|CheckBlockEnd(containers()|,||cindex|,||first|,||i)|Then
                  if ((await func_CheckBlockEnd( containers ,    cindex,    first,    i)) ) {
//// If|gotoMode|Then
                     if ( gotoMode) {
//// AddJSLine|i|,||indentstr|+||"__qbjs_funcs.push(async function() { "|+||containers(cindex).iterator|+||"; })"
                        await sub_AddJSLine(  i,    indentstr + "__qbjs_funcs.push(async function() { "  + QB.arrayValue(containers, [ cindex]).value .iterator + "; })");
//// AddJSLine|i|,||indentstr|+||"__qbjs_funcs.push(async function() { __qbjs_fi = __qbjs_labels['"|+||containers(cindex).label|+||":START'] - 1; });"
                        await sub_AddJSLine(  i,    indentstr + "__qbjs_funcs.push(async function() { __qbjs_fi = __qbjs_labels['"  + QB.arrayValue(containers, [ cindex]).value .label + ":START'] - 1; });");
//// AddJSLine|i|,||indentstr|+||"__qbjs_labels['"|+||containers(cindex).label|+||":END'] = __qbjs_funcs.length;"
                        await sub_AddJSLine(  i,    indentstr + "__qbjs_labels['"  + QB.arrayValue(containers, [ cindex]).value .label + ":END'] = __qbjs_funcs.length;");
//// Else
                     } else {
//// js|=||js|+||"} "
                        js =  js + "} ";
//// End|If
                     }
//// indent|=||-|1
                     indent = Math.round(  - 1 );
//// cindex|=||cindex|-||1
                     cindex = Math.round(  cindex -  1 );
//// Else
                  } else {
//// Exit|For
                     break ___l000000003C;
//// End|If
                  }
//// Next|npi
               } 
//// Else
            } else {
//// If|CheckBlockEnd(containers()|,||cindex|,||first|,||i)|Then
               if ((await func_CheckBlockEnd( containers ,    cindex,    first,    i)) ) {
//// If|gotoMode|Then
                  if ( gotoMode) {
//// AddJSLine|i|,||indentstr|+||"__qbjs_funcs.push(async function() { "|+||containers(cindex).iterator|+||"; })"
                     await sub_AddJSLine(  i,    indentstr + "__qbjs_funcs.push(async function() { "  + QB.arrayValue(containers, [ cindex]).value .iterator + "; })");
//// AddJSLine|i|,||indentstr|+||"__qbjs_funcs.push(async function() { __qbjs_fi = __qbjs_labels['"|+||containers(cindex).label|+||":START'] - 1; });"
                     await sub_AddJSLine(  i,    indentstr + "__qbjs_funcs.push(async function() { __qbjs_fi = __qbjs_labels['"  + QB.arrayValue(containers, [ cindex]).value .label + ":START'] - 1; });");
//// AddJSLine|i|,||indentstr|+||"__qbjs_labels['"|+||containers(cindex).label|+||":END'] = __qbjs_funcs.length;"
                     await sub_AddJSLine(  i,    indentstr + "__qbjs_labels['"  + QB.arrayValue(containers, [ cindex]).value .label + ":END'] = __qbjs_funcs.length;");
//// Else
                  } else {
//// js|=||js|+||"}"
                     js =  js + "}";
//// End|If
                  }
//// indent|=||-|1
                  indent = Math.round(  - 1 );
//// cindex|=||cindex|-||1
                  cindex = Math.round(  cindex -  1 );
//// End|If
               }
//// End|If
            }
//// ElseIf|first|=||"END"|Or|first|=||"ENDIF"|Then
         } else if ( first ==  "END"  |  first ==  "ENDIF" ) {
//// If|UBound(parts)|=||1|And|first|=||"END"|Then
            if ((QB.func_UBound(  parts))  ==   1 &  first ==  "END" ) {
//// js|=||"QB.halt(); return;"
               js = "QB.halt(); return;";
//// ElseIf|UBound(parts)|=||1|And|first|=||"ENDIF"|Then
            } else if ((QB.func_UBound(  parts))  ==   1 &  first ==  "ENDIF" ) {
//// If|CheckBlockEnd(containers()|,||cindex|,||"ENDIF"|,||i)|Then
               if ((await func_CheckBlockEnd( containers ,    cindex,   "ENDIF" ,    i)) ) {
//// If|gotoMode|Then
                  if ( gotoMode) {
//// AddJSLine|i|,||Space$((totalIndent|+||tempIndent)|*||3)|+||"__qbjs_labels['"|+||containers(cindex).clabel|+||"'] = __qbjs_funcs.length;"
                     await sub_AddJSLine(  i,   (QB.func_Space( ( totalIndent +  tempIndent)  *  3))  + "__qbjs_labels['"  + QB.arrayValue(containers, [ cindex]).value .clabel + "'] = __qbjs_funcs.length;");
//// AddJSLine|i|,||Space$((totalIndent|+||tempIndent)|*||3)|+||"__qbjs_labels['"|+||containers(cindex).label|+||"'] = __qbjs_funcs.length;"
                     await sub_AddJSLine(  i,   (QB.func_Space( ( totalIndent +  tempIndent)  *  3))  + "__qbjs_labels['"  + QB.arrayValue(containers, [ cindex]).value .label + "'] = __qbjs_funcs.length;");
//// Else
                  } else {
//// js|=||js|+||"}"
                     js =  js + "}";
//// End|If
                  }
//// indent|=||-|1
                  indent = Math.round(  - 1 );
//// cindex|=||cindex|-||1
                  cindex = Math.round(  cindex -  1 );
//// End|If
               }
//// Else
            } else {
//// second|=||UCase$(parts(2))
               second = (QB.func_UCase( QB.arrayValue(parts, [ 2]).value));
//// If|second|=||"IF"|Then
               if ( second ==  "IF" ) {
//// If|CheckBlockEnd(containers()|,||cindex|,||"END IF"|,||i)|Then
                  if ((await func_CheckBlockEnd( containers ,    cindex,   "END IF" ,    i)) ) {
//// If|gotoMode|Then
                     if ( gotoMode) {
//// AddJSLine|i|,||Space$((totalIndent|+||tempIndent)|*||3)|+||"__qbjs_labels['"|+||containers(cindex).clabel|+||"'] = __qbjs_funcs.length;"
                        await sub_AddJSLine(  i,   (QB.func_Space( ( totalIndent +  tempIndent)  *  3))  + "__qbjs_labels['"  + QB.arrayValue(containers, [ cindex]).value .clabel + "'] = __qbjs_funcs.length;");
//// AddJSLine|i|,||Space$((totalIndent|+||tempIndent)|*||3)|+||"__qbjs_labels['"|+||containers(cindex).label|+||"'] = __qbjs_funcs.length;"
                        await sub_AddJSLine(  i,   (QB.func_Space( ( totalIndent +  tempIndent)  *  3))  + "__qbjs_labels['"  + QB.arrayValue(containers, [ cindex]).value .label + "'] = __qbjs_funcs.length;");
//// Else
                     } else {
//// js|=||js|+||"}"
                        js =  js + "}";
//// End|If
                     }
//// indent|=||-|1
                     indent = Math.round(  - 1 );
//// cindex|=||cindex|-||1
                     cindex = Math.round(  cindex -  1 );
//// End|If
                  }
//// ElseIf|second|=||"SELECT"|Then
               } else if ( second ==  "SELECT" ) {
//// If|CheckBlockEnd(containers()|,||cindex|,||"END SELECT"|,||i)|Then
                  if ((await func_CheckBlockEnd( containers ,    cindex,   "END SELECT" ,    i)) ) {
//// If|gotoMode|Then
                     if ( gotoMode) {
//// AddJSLine|i|,||Space$((totalIndent|+||tempIndent)|*||3)|+||"__qbjs_labels['"|+||containers(cindex).label|+||"'] = __qbjs_funcs.length;"
                        await sub_AddJSLine(  i,   (QB.func_Space( ( totalIndent +  tempIndent)  *  3))  + "__qbjs_labels['"  + QB.arrayValue(containers, [ cindex]).value .label + "'] = __qbjs_funcs.length;");
//// Else
                     } else {
//// js|=||" } "
                        js = " } ";
//// End|If
                     }
//// indent|=||-|1
                     indent = Math.round(  - 1 );
//// If|containers(cindex).type|=||"CASE"|Then
                     if (QB.arrayValue(containers, [ cindex]).value .type ==  "CASE" ) {
//// cindex|=||cindex|-||2
                        cindex = Math.round(  cindex -  2 );
//// If|gotoMode|Then
                        if ( gotoMode) {
//// AddJSLine|i|,||Space$((totalIndent|+||tempIndent)|*||3)|+||"__qbjs_labels['"|+||containers(pcindex).label|+||"'] = __qbjs_funcs.length;"
                           await sub_AddJSLine(  i,   (QB.func_Space( ( totalIndent +  tempIndent)  *  3))  + "__qbjs_labels['"  + QB.arrayValue(containers, [ pcindex]).value .label + "'] = __qbjs_funcs.length;");
//// Else
                        } else {
//// js|=||js|+||" } } "
                           js =  js + " } } ";
//// End|If
                        }
//// Else
                     } else {
//// cindex|=||cindex|-||1
                        cindex = Math.round(  cindex -  1 );
//// AddWarning|i|,||"Empty SELECT CASE block"
                        await sub_AddWarning(  i,   "Empty SELECT CASE block");
//// End|If
                     }
//// End|If
                  }
//// Else
               } else {
//// AddError|i|,||"Syntax error after END"
                  await sub_AddError(  i,   "Syntax error after END");
//// End|If
               }
//// End|If
            }
//// ElseIf|first|=||"SYSTEM"|Then
         } else if ( first ==  "SYSTEM" ) {
//// js|=||"QB.halt(); return;"
            js = "QB.halt(); return;";
//// ElseIf|first|=||"$NOPREFIX"|Then
         } else if ( first ==  "$NOPREFIX" ) {
//// ElseIf|first|=||"$IF"|Then
         } else if ( first ==  "$IF" ) {
//// If|UBound(parts)|>|1|Then
            if ((QB.func_UBound(  parts))  > 1) {
//// If|UCase$(parts(2))|=||"JAVASCRIPT"|Then
               if ((QB.func_UCase( QB.arrayValue(parts, [ 2]).value))  ==  "JAVASCRIPT" ) {
//// jsMode|=||True
                  jsMode = Math.round(  True );
//// If|gotoMode|Then
                  if ( gotoMode) {
//// Dim|indentstr|As|String
                     var indentstr = '';  /* STRING */ 
//// indentstr|=||Space$((totalIndent|+||tempIndent)|*||3)
                     indentstr = (QB.func_Space( ( totalIndent +  tempIndent)  *  3));
//// AddJSLine|1|,||indentstr|+||"__qbjs_funcs.push(async function() {"
                     await sub_AddJSLine(  1,    indentstr + "__qbjs_funcs.push(async function() {");
//// AddJSLine|1|,||indentstr|+||"//-------- BEGIN JS native code block --------"
                     await sub_AddJSLine(  1,    indentstr + "//-------- BEGIN JS native code block --------");
//// Else
                  } else {
//// js|=||"//-------- BEGIN JS native code block --------"
                     js = "//-------- BEGIN JS native code block --------";
//// End|If
                  }
//// ElseIf|UCase$(parts(2))|<>||"WEB"|Then
               } else if ((QB.func_UCase( QB.arrayValue(parts, [ 2]).value))  !=  "WEB" ) {
//// ignoreMode|=||True
                  ignoreMode = Math.round(  True );
//// End|If
               }
//// End|If
            }
//// ElseIf|first|=||"DO"|Then
         } else if ( first ==  "DO" ) {
//// cindex|=||cindex|+||1
            cindex = Math.round(  cindex +  1 );
//// containers(cindex).label|=||GenJSLabel
            QB.arrayValue(containers, [ cindex]).value .label = await func_GenJSLabel();
//// containers(cindex).type|=||"DO"
            QB.arrayValue(containers, [ cindex]).value .type = "DO";
//// containers(cindex).line|=||i
            QB.arrayValue(containers, [ cindex]).value .line = Math.round(  i );
//// containers(cindex).isLoop|=||True
            QB.arrayValue(containers, [ cindex]).value .isLoop =  True;
//// containers(cindex).iterator|=||""
            QB.arrayValue(containers, [ cindex]).value .iterator = "";
//// Dim|As|String|indentstr|,||condstr
            var indentstr = '';  /* STRING */ var condstr = '';  /* STRING */ 
//// If|gotoMode|Then
            if ( gotoMode) {
//// indentstr|=||Space$((totalIndent|+||tempIndent)|*||3)
               indentstr = (QB.func_Space( ( totalIndent +  tempIndent)  *  3));
//// AddJSLine|i|,||indentstr|+||"__qbjs_labels['"|+||containers(cindex).label|+||":START"|+||"'] = __qbjs_funcs.length;"
               await sub_AddJSLine(  i,    indentstr + "__qbjs_labels['"  + QB.arrayValue(containers, [ cindex]).value .label + ":START"  + "'] = __qbjs_funcs.length;");
//// Else
            } else {
//// loopIndex|=||GenJSVar
               loopIndex = await func_GenJSVar();
//// js|=||"var "|+||loopIndex|+||" = 0; "|+||containers(cindex).label|+||":"
               js = "var "  +  loopIndex + " = 0; "  + QB.arrayValue(containers, [ cindex]).value .label + ":";
//// End|If
            }
//// If|UBound(parts)|>|1|Then
            if ((QB.func_UBound(  parts))  > 1) {
//// sfix|=||FixCondition(UCase$(parts(2))|,||parts()|,||2|,||"DO ")
               sfix = (await func_FixCondition( (QB.func_UCase( QB.arrayValue(parts, [ 2]).value)) ,   parts ,    2,   "DO "));
//// condstr|=||ConvertExpression(Join(parts()|,||3|,||-|1|,||" ")|,||i)
               condstr = (await func_ConvertExpression( (await func_Join( parts ,    3,    - 1,   " ")) ,    i));
//// If|UCase$(parts(2))|=||"WHILE"|Then
               if ((QB.func_UCase( QB.arrayValue(parts, [ 2]).value))  ==  "WHILE" ) {
//// If|gotoMode|Then
                  if ( gotoMode) {
//// AddJSLine|i|,||indentstr|+||"__qbjs_funcs.push(async function() { if (!("|+||condstr|+||")) { __qbjs_fi = __qbjs_labels['"|+||containers(cindex).label|+||":END'] - 1; }});"
                     await sub_AddJSLine(  i,    indentstr + "__qbjs_funcs.push(async function() { if (!("  +  condstr + ")) { __qbjs_fi = __qbjs_labels['"  + QB.arrayValue(containers, [ cindex]).value .label + ":END'] - 1; }});");
//// Else
                  } else {
//// js|=||js|+||" while ("|+||condstr|+||") {"
                     js =  js + " while ("  +  condstr + ") {";
//// End|If
                  }
//// Else
               } else {
//// If|gotoMode|Then
                  if ( gotoMode) {
//// AddJSLine|i|,||indentstr|+||"__qbjs_funcs.push(async function() { if ("|+||condstr|+||") { __qbjs_fi = __qbjs_labels['"|+||containers(cindex).label|+||":END'] - 1; }});"
                     await sub_AddJSLine(  i,    indentstr + "__qbjs_funcs.push(async function() { if ("  +  condstr + ") { __qbjs_fi = __qbjs_labels['"  + QB.arrayValue(containers, [ cindex]).value .label + ":END'] - 1; }});");
//// Else
                  } else {
//// js|=||js|+||" while (!("|+||condstr|+||")) {"
                     js =  js + " while (!("  +  condstr + ")) {";
//// End|If
                  }
//// End|If
               }
//// containers(cindex).mode|=||1
               QB.arrayValue(containers, [ cindex]).value .mode = Math.round(  1 );
//// Else
            } else {
//// If|Not|gotoMode|Then
               if (~ gotoMode) {
//// js|=||js|+||" do {"
                  js =  js + " do {";
//// End|If
               }
//// containers(cindex).mode|=||2
               QB.arrayValue(containers, [ cindex]).value .mode = Math.round(  2 );
//// End|If
            }
//// indent|=||1
            indent = Math.round(  1 );
//// If|Not|gotoMode|Then
            if (~ gotoMode) {
//// js|=||js|+||" if (QB.halted()) { return; }"
               js =  js + " if (QB.halted()) { return; }";
//// js|=||js|+||loopIndex|+||"++; "
               js =  js +  loopIndex + "++; ";
//// js|=||js|+||"  if ("|+||loopIndex|+||" % 100 == 0) { await QB.autoLimit(); }"
               js =  js + "  if ("  +  loopIndex + " % 100 == 0) { await QB.autoLimit(); }";
//// End|If
            }
//// ElseIf|first|=||"WHILE"|Then
         } else if ( first ==  "WHILE" ) {
//// cindex|=||cindex|+||1
            cindex = Math.round(  cindex +  1 );
//// containers(cindex).label|=||GenJSLabel
            QB.arrayValue(containers, [ cindex]).value .label = await func_GenJSLabel();
//// containers(cindex).type|=||"WHILE"
            QB.arrayValue(containers, [ cindex]).value .type = "WHILE";
//// containers(cindex).line|=||i
            QB.arrayValue(containers, [ cindex]).value .line = Math.round(  i );
//// containers(cindex).isLoop|=||True
            QB.arrayValue(containers, [ cindex]).value .isLoop =  True;
//// containers(cindex).iterator|=||""
            QB.arrayValue(containers, [ cindex]).value .iterator = "";
//// If|gotoMode|Then
            if ( gotoMode) {
//// Dim|indentstr|As|String
               var indentstr = '';  /* STRING */ 
//// indentstr|=||Space$((totalIndent|+||tempIndent)|*||3)
               indentstr = (QB.func_Space( ( totalIndent +  tempIndent)  *  3));
//// AddJSLine|i|,||indentstr|+||"__qbjs_labels['"|+||containers(cindex).label|+||":START"|+||"'] = __qbjs_funcs.length;"
               await sub_AddJSLine(  i,    indentstr + "__qbjs_labels['"  + QB.arrayValue(containers, [ cindex]).value .label + ":START"  + "'] = __qbjs_funcs.length;");
//// AddJSLine|i|,||indentstr|+||"__qbjs_funcs.push(async function() { if (!(("|+||ConvertExpression(Join(parts()|,||2|,||-|1|,||" ")|,||i)|+||"))) { __qbjs_fi = __qbjs_labels['"|+||containers(cindex).label|+||":END'] - 1; }});"
               await sub_AddJSLine(  i,    indentstr + "__qbjs_funcs.push(async function() { if (!(("  + (await func_ConvertExpression( (await func_Join( parts ,    2,    - 1,   " ")) ,    i))  + "))) { __qbjs_fi = __qbjs_labels['"  + QB.arrayValue(containers, [ cindex]).value .label + ":END'] - 1; }});");
//// containers(cindex).iterator|=||fvar|+||"+="|+||fstep;
               QB.arrayValue(containers, [ cindex]).value .iterator =  fvar + "+="  +  fstep;;
//// Else
            } else {
//// loopIndex|=||GenJSVar
               loopIndex = await func_GenJSVar();
//// js|=||"var "|+||loopIndex|+||" = 0; "|+||containers(cindex).label|+||":"
               js = "var "  +  loopIndex + " = 0; "  + QB.arrayValue(containers, [ cindex]).value .label + ":";
//// js|=||js|+||" while ("|+||ConvertExpression(Join(parts()|,||2|,||-|1|,||" ")|,||i)|+||") {"
               js =  js + " while ("  + (await func_ConvertExpression( (await func_Join( parts ,    2,    - 1,   " ")) ,    i))  + ") {";
//// js|=||js|+||" if (QB.halted()) { return; }"
               js =  js + " if (QB.halted()) { return; }";
//// js|=||js|+||loopIndex|+||"++; "
               js =  js +  loopIndex + "++; ";
//// js|=||js|+||"  if ("|+||loopIndex|+||" % 100 == 0) { await QB.autoLimit(); }"
               js =  js + "  if ("  +  loopIndex + " % 100 == 0) { await QB.autoLimit(); }";
//// End|If
            }
//// indent|=||1
            indent = Math.round(  1 );
//// ElseIf|first|=||"WEND"|Then
         } else if ( first ==  "WEND" ) {
//// If|CheckBlockEnd(containers()|,||cindex|,||first|,||i)|Then
            if ((await func_CheckBlockEnd( containers ,    cindex,    first,    i)) ) {
//// If|gotoMode|Then
               if ( gotoMode) {
//// Dim|indentstr|As|String
                  var indentstr = '';  /* STRING */ 
//// indentstr|=||Space$((totalIndent|+||tempIndent)|*||3)
                  indentstr = (QB.func_Space( ( totalIndent +  tempIndent)  *  3));
//// AddJSLine|i|,||indentstr|+||"__qbjs_funcs.push(async function() { __qbjs_fi = __qbjs_labels['"|+||containers(cindex).label|+||":START'] - 1; });"
                  await sub_AddJSLine(  i,    indentstr + "__qbjs_funcs.push(async function() { __qbjs_fi = __qbjs_labels['"  + QB.arrayValue(containers, [ cindex]).value .label + ":START'] - 1; });");
//// AddJSLine|i|,||indentstr|+||"__qbjs_labels['"|+||containers(cindex).label|+||":END'] = __qbjs_funcs.length;"
                  await sub_AddJSLine(  i,    indentstr + "__qbjs_labels['"  + QB.arrayValue(containers, [ cindex]).value .label + ":END'] = __qbjs_funcs.length;");
//// Else
               } else {
//// js|=||"}"
                  js = "}";
//// End|If
               }
//// cindex|=||cindex|-||1
               cindex = Math.round(  cindex -  1 );
//// indent|=||-|1
               indent = Math.round(  - 1 );
//// End|If
            }
//// ElseIf|first|=||"LOOP"|Then
         } else if ( first ==  "LOOP" ) {
//// If|CheckBlockEnd(containers()|,||cindex|,||first|,||i)|Then
            if ((await func_CheckBlockEnd( containers ,    cindex,    first,    i)) ) {
//// Dim|indentstr|As|String
               var indentstr = '';  /* STRING */ 
//// indentstr|=||Space$((totalIndent|+||tempIndent)|*||3)
               indentstr = (QB.func_Space( ( totalIndent +  tempIndent)  *  3));
//// If|containers(cindex).mode|=||1|Then
               if (QB.arrayValue(containers, [ cindex]).value .mode ==   1) {
//// If|Not|gotoMode|Then
                  if (~ gotoMode) {
//// js|=||"}"
                     js = "}";
//// End|If
                  }
//// Else
               } else {
//// sfix|=||FixCondition(UCase$(parts(2))|,||parts()|,||2|,||"LOOP ")
                  sfix = (await func_FixCondition( (QB.func_UCase( QB.arrayValue(parts, [ 2]).value)) ,   parts ,    2,   "LOOP "));
//// If|UBound(parts)|<|2|Then
                  if ((QB.func_UBound(  parts))  < 2) {
//// If|Not|gotoMode|Then
                     if (~ gotoMode) {
//// js|=||"} while (1);"
                        js = "} while (1);";
//// End|If
                     }
//// Else
                  } else {
//// Dim|condstr|As|String
                     var condstr = '';  /* STRING */ 
//// condstr|=||ConvertExpression(Join(parts()|,||3|,||UBound(parts)|,||" ")|,||i)
                     condstr = (await func_ConvertExpression( (await func_Join( parts ,    3,   (QB.func_UBound(  parts)) ,   " ")) ,    i));
//// If|UCase$(parts(2))|=||"UNTIL"|Then
                     if ((QB.func_UCase( QB.arrayValue(parts, [ 2]).value))  ==  "UNTIL" ) {
//// If|gotoMode|Then
                        if ( gotoMode) {
//// AddJSLine|i|,||indentstr|+||"__qbjs_funcs.push(async function() { if (!"|+||condstr|+||") { __qbjs_fi = __qbjs_labels['"|+||containers(cindex).label|+||":END'] - 1; }});"
                           await sub_AddJSLine(  i,    indentstr + "__qbjs_funcs.push(async function() { if (!"  +  condstr + ") { __qbjs_fi = __qbjs_labels['"  + QB.arrayValue(containers, [ cindex]).value .label + ":END'] - 1; }});");
//// Else
                        } else {
//// js|=||"} while (!("|+||condstr|+||"));"
                           js = "} while (!("  +  condstr + "));";
//// End|If
                        }
//// Else
                     } else {
//// If|gotoMode|Then
                        if ( gotoMode) {
//// AddJSLine|i|,||indentstr|+||"__qbjs_funcs.push(async function() { if (!("|+||condstr|+||")) { __qbjs_fi = __qbjs_labels['"|+||containers(cindex).label|+||":END'] - 1; }});"
                           await sub_AddJSLine(  i,    indentstr + "__qbjs_funcs.push(async function() { if (!("  +  condstr + ")) { __qbjs_fi = __qbjs_labels['"  + QB.arrayValue(containers, [ cindex]).value .label + ":END'] - 1; }});");
//// Else
                        } else {
//// js|=||"} while ("|+||condstr|+||");"
                           js = "} while ("  +  condstr + ");";
//// End|If
                        }
//// End|If
                     }
//// End|If
                  }
//// End|If
               }
//// If|gotoMode|Then
               if ( gotoMode) {
//// AddJSLine|i|,||indentstr|+||"__qbjs_funcs.push(async function() { __qbjs_fi = __qbjs_labels['"|+||containers(cindex).label|+||":START'] - 1; });"
                  await sub_AddJSLine(  i,    indentstr + "__qbjs_funcs.push(async function() { __qbjs_fi = __qbjs_labels['"  + QB.arrayValue(containers, [ cindex]).value .label + ":START'] - 1; });");
//// AddJSLine|i|,||indentstr|+||"__qbjs_labels['"|+||containers(cindex).label|+||":END'] = __qbjs_funcs.length;"
                  await sub_AddJSLine(  i,    indentstr + "__qbjs_labels['"  + QB.arrayValue(containers, [ cindex]).value .label + ":END'] = __qbjs_funcs.length;");
//// End|If
               }
//// cindex|=||cindex|-||1
               cindex = Math.round(  cindex -  1 );
//// indent|=||-|1
               indent = Math.round(  - 1 );
//// End|If
            }
//// ElseIf|first|=||"_CONTINUE"|Or|first|=||"CONTINUE"|Then
         } else if ( first ==  "_CONTINUE"  |  first ==  "CONTINUE" ) {
//// Dim|As|Integer|curidx|,||cifound
            var curidx = 0;  /* INTEGER */ var cifound = 0;  /* INTEGER */ 
//// curidx|=||cindex
            curidx = Math.round(  cindex );
//// While|curidx|>|0
            var ___v000000003F = 0; ___l000000003E: while ( curidx > 0) { if (QB.halted()) { return; }___v000000003F++;   if (___v000000003F % 100 == 0) { await QB.autoLimit(); }
//// If|containers(curidx).isLoop|Then
               if (QB.arrayValue(containers, [ curidx]).value .isLoop) {
//// cifound|=||True
                  cifound = Math.round(  True );
//// If|gotoMode|Then
                  if ( gotoMode) {
//// js|=||containers(curidx).iterator|+||"; __qbjs_fi = __qbjs_labels['"|+||containers(curidx).label|+||":START'] - 1;"
                     js = QB.arrayValue(containers, [ curidx]).value .iterator + "; __qbjs_fi = __qbjs_labels['"  + QB.arrayValue(containers, [ curidx]).value .label + ":START'] - 1;";
//// Else
                  } else {
//// js|=||"continue;"
                     js = "continue;";
//// End|If
                  }
//// Exit|While
                  break ___l000000003E;
//// End|If
               }
//// curidx|=||curidx|-||1
               curidx = Math.round(  curidx -  1 );
//// Wend
            }
//// If|Not|cifound|Then
            if (~ cifound) {
//// AddError|i|,||"CONTINUE outside DO...LOOP/FOR...NEXT/WHILE...WEND block"
               await sub_AddError(  i,   "CONTINUE outside DO...LOOP/FOR...NEXT/WHILE...WEND block");
//// End|If
            }
//// ElseIf|first|=||"EXIT"|Then
         } else if ( first ==  "EXIT" ) {
//// second|=||""
            second = "";
//// If|UBound(parts)|>|1|Then
            if ((QB.func_UBound(  parts))  > 1) {
//// second|=||UCase$(parts(2))
               second = (QB.func_UCase( QB.arrayValue(parts, [ 2]).value));
//// End|If
            }
//// If|second|=||"FUNCTION"|Then
            if ( second ==  "FUNCTION" ) {
//// js|=||"return "|+||RemoveSuffix(functionName)|+||";"
               js = "return "  + (await func_RemoveSuffix(  functionName))  + ";";
//// ElseIf|second|=||"SUB"|Then
            } else if ( second ==  "SUB" ) {
//// js|=||"return;"
               js = "return;";
//// ElseIf|second|=||"DO"|Or|second|=||"WHILE"|Or|second|=||"FOR"|Or|second|=||"SELECT"|Or|second|=||"CASE"|Then
            } else if ( second ==  "DO"  |  second ==  "WHILE"  |  second ==  "FOR"  |  second ==  "SELECT"  |  second ==  "CASE" ) {
//// Dim|lli|As|Integer
               var lli = 0;  /* INTEGER */ 
//// For|lli|=||cindex|To|0|Step|-|1
               var ___v0000000041 = 0; ___l0000000040: for ( lli=  cindex; ( - 1 > 0) ? ( lli <=  0) : ( lli >=  0);  lli+= - 1) { if (QB.halted()) { return; } ___v0000000041++;   if (___v0000000041 % 100 == 0) { await QB.autoLimit(); }
//// If|lli|>|0|Then
                  if ( lli > 0) {
//// If|containers(lli).type|=||second|Then
                     if (QB.arrayValue(containers, [ lli]).value .type ==   second) {
//// Exit|For
                        break ___l0000000040;
//// End|If
                     }
//// End|If
                  }
//// Next|lli
               } 
//// If|lli|>|0|Then
               if ( lli > 0) {
//// If|gotoMode|Then
                  if ( gotoMode) {
//// If|containers(lli).isLoop|Then
                     if (QB.arrayValue(containers, [ lli]).value .isLoop) {
//// js|=||"__qbjs_fi = __qbjs_labels['"|+||containers(lli).label|+||":END'] - 1;"
                        js = "__qbjs_fi = __qbjs_labels['"  + QB.arrayValue(containers, [ lli]).value .label + ":END'] - 1;";
//// Else
                     } else {
//// If|containers(lli).type|=||"SELECT"|Or|Not|containers(lli|-|1).everyCase|Then
                        if (QB.arrayValue(containers, [ lli]).value .type ==  "SELECT"  | ~QB.arrayValue(containers, [ lli - 1]).value .everyCase) {
//// js|=||"__qbjs_fi = __qbjs_labels['"|+||containers(lli|-|1).label|+||"'] - 1;"
                           js = "__qbjs_fi = __qbjs_labels['"  + QB.arrayValue(containers, [ lli - 1]).value .label + "'] - 1;";
//// Else
                        } else {
//// js|=||"__qbjs_fi = __qbjs_labels['"|+||containers(lli).label|+||"'] - 1;"
                           js = "__qbjs_fi = __qbjs_labels['"  + QB.arrayValue(containers, [ lli]).value .label + "'] - 1;";
//// End|If
                        }
//// End|If
                     }
//// Else
                  } else {
//// js|=||"break "|+||containers(lli).label|+||";"
                     js = "break "  + QB.arrayValue(containers, [ lli]).value .label + ";";
//// End|If
                  }
//// Else
               } else {
//// AddError|i|,||"EXIT "|+||second|+||" without "|+||second
                  await sub_AddError(  i,   "EXIT "  +  second + " without "  +  second);
//// End|If
               }
//// Else
            } else {
//// AddError|i|,||"Syntax error after EXIT"
               await sub_AddError(  i,   "Syntax error after EXIT");
//// End|If
            }
//// ElseIf|first|=||"TYPE"|Then
         } else if ( first ==  "TYPE" ) {
//// typeMode|=||True
            typeMode = Math.round(  True );
//// Dim|qbtype|As|QBType
            var qbtype = {line:0,name:'',argc:0,args:''};  /* QBTYPE */ 
//// qbtype.line|=||i
            qbtype.line = Math.round(  i );
//// qbtype.name|=||UCase$(parts(2))
            qbtype.name = (QB.func_UCase( QB.arrayValue(parts, [ 2]).value));
//// AddType|qbtype
            await sub_AddType(  qbtype);
//// currType|=||UBound(types)
            currType = Math.round( (QB.func_UBound(  types)) );
//// ElseIf|first|=||"EXPORT"|Then
         } else if ( first ==  "EXPORT" ) {
//// If|c|>|1|Then
            if ( c > 1) {
//// Dim|exparts(0)|As|String
               var exparts = QB.initArray([{l:0,u: 0}], '');  /* STRING */ 
//// Dim|excount|As|Integer
               var excount = 0;  /* INTEGER */ 
//// excount|=||ListSplit(Join(parts()|,||2|,||-|1|,||" ")|,||exparts())
               excount = Math.round( (await func_ListSplit( (await func_Join( parts ,    2,    - 1,   " ")) ,   exparts)) );
//// Dim|exi|As|Integer
               var exi = 0;  /* INTEGER */ 
//// For|exi|=||1|To|excount
               var ___v0000000043 = 0; ___l0000000042: for ( exi=  1; (1 > 0) ? ( exi <=  excount) : ( exi >=  excount);  exi+=1) { if (QB.halted()) { return; } ___v0000000043++;   if (___v0000000043 % 100 == 0) { await QB.autoLimit(); }
//// ParseExport|exparts(exi)|,||i
                  await sub_ParseExport( QB.arrayValue(exparts, [ exi]).value ,    i);
//// Next|exi
               } 
//// _Continue
               continue;
//// Else
            } else {
//// End|If
            }
//// ElseIf|first|=||"CALL"|Then
         } else if ( first ==  "CALL" ) {
//// Dim|subline|As|String
            var subline = '';  /* STRING */ 
//// subline|=||String.Trim(Join(parts()|,||2|,||-|1|,||" "))
            subline = (await String.func_Trim( (await func_Join( parts ,    2,    - 1,   " "))));
//// Dim|subend|As|Integer
            var subend = 0;  /* INTEGER */ 
//// subend|=||InStr(subline|,||"(")
            subend = Math.round( (QB.func_InStr(  subline,   "(")) );
//// Dim|subname|As|String
            var subname = '';  /* STRING */ 
//// If|subend|=||0|Then
            if ( subend ==   0) {
//// subname|=||subline
               subname =  subline;
//// Else
            } else {
//// subname|=||Left$(subline|,||subend|-||1)
               subname = (QB.func_Left(  subline,    subend -  1));
//// End|If
            }
//// If|FindMethod(subname|,||m|,||"SUB"|,||True)|Then
            if ((await func_FindMethod(  subname,    m,   "SUB" ,    True)) ) {
//// Dim|subargs|As|String
               var subargs = '';  /* STRING */ 
//// If|subname|=||subline|Then
               if ( subname ==   subline) {
//// subargs|=||""
                  subargs = "";
//// Else
               } else {
//// subargs|=||Mid$(subline|,||Len(subname)|+||2|,||Len(subline)|-||Len(subname)|-||2)
                  subargs = (QB.func_Mid(  subline,   (QB.func_Len(  subname))  +  2,   (QB.func_Len(  subline))  - (QB.func_Len(  subname))  -  2));
//// End|If
               }
//// js|=||ConvertSub(m|,||subargs|,||i)
               js = (await func_ConvertSub(  m,    subargs,    i));
//// Else
            } else {
//// AddWarning|i|,||"Missing Sub ["|+||subname|+||"], ignoring Call command"
               await sub_AddWarning(  i,   "Missing Sub ["  +  subname + "], ignoring Call command");
//// End|If
            }
//// ElseIf|c|>|2|Or|first|=||"LET"|Then
         } else if ( c > 2 |  first ==  "LET" ) {
//// Dim|assignment|As|Integer
            var assignment = 0;  /* INTEGER */ 
//// assignment|=||0
            assignment = Math.round(  0 );
//// For|j|=||1|To|UBound(parts)
            var ___v0000000045 = 0; ___l0000000044: for ( j=  1; (1 > 0) ? ( j <= (QB.func_UBound(  parts))) : ( j >= (QB.func_UBound(  parts)));  j+=1) { if (QB.halted()) { return; } ___v0000000045++;   if (___v0000000045 % 100 == 0) { await QB.autoLimit(); }
//// If|parts(j)|=||"="|Then
               if (QB.arrayValue(parts, [ j]).value  ==  "=" ) {
//// If|j|>|1|Then
                  if ( j > 1) {
//// If|UCase$(parts(j|-||1))|=||"_CLIPBOARD$"|Then
                     if ((QB.func_UCase( QB.arrayValue(parts, [ j -  1]).value))  ==  "_CLIPBOARD$" ) {
//// Exit|For
                        break ___l0000000044;
//// End|If
                     }
//// If|UCase$(parts(j|-||1))|=||"_CLIPBOARDIMAGE"|Then
                     if ((QB.func_UCase( QB.arrayValue(parts, [ j -  1]).value))  ==  "_CLIPBOARDIMAGE" ) {
//// Exit|For
                        break ___l0000000044;
//// End|If
                     }
//// If|UCase$(parts(1))|=||"MID$"|Then
                     if ((QB.func_UCase( QB.arrayValue(parts, [ 1]).value))  ==  "MID$" ) {
//// Exit|For
                        break ___l0000000044;
//// End|If
                     }
//// End|If
                  }
//// assignment|=||j
                  assignment = Math.round(  j );
//// Exit|For
                  break ___l0000000044;
//// End|If
               }
//// Next|j
            } 
//// Dim|asnVarIndex
            var asnVarIndex = 0;  /* SINGLE */ 
//// asnVarIndex|=||1
            asnVarIndex =  1;
//// If|first|=||"LET"|Then
            if ( first ==  "LET" ) {
//// asnVarIndex|=||2
               asnVarIndex =  2;
//// End|If
            }
//// If|assignment|>|0|AndAlso|GetParenDepth(Join(parts()|,||asnVarIndex|,||assignment))|>|0|Then
            if ( assignment > 0 && (await func_GetParenDepth( (await func_Join( parts ,    asnVarIndex,    assignment))))  > 0) {
//// assignment|=||0
               assignment = Math.round(  0 );
//// End|If
            }
//// If|assignment|>|0|Then
            if ( assignment > 0) {
//// Dim|As|String|leftSide|,||rightSide|,||leftConverted|,||rightConverted
               var leftSide = '';  /* STRING */ var rightSide = '';  /* STRING */ var leftConverted = '';  /* STRING */ var rightConverted = '';  /* STRING */ 
//// leftSide|=||String.Trim(Join(parts()|,||asnVarIndex|,||assignment|-||1|,||" "))
               leftSide = (await String.func_Trim( (await func_Join( parts ,    asnVarIndex,    assignment -  1,   " "))));
//// rightSide|=||String.Trim(Join(parts()|,||assignment|+||1|,||-|1|,||" "))
               rightSide = (await String.func_Trim( (await func_Join( parts ,    assignment +  1,    - 1,   " "))));
//// leftConverted|=||ConvertExpression(leftSide|,||i)
               leftConverted = (await func_ConvertExpression(  leftSide,    i));
//// rightConverted|=||ConvertExpression(rightSide|,||i)
               rightConverted = (await func_ConvertExpression(  rightSide,    i));
//// If|IsIntegerVar(leftSide)|Then
               if ((await func_IsIntegerVar(  leftSide)) ) {
//// rightConverted|=||"Math.round( "|+||rightConverted|+||" )"
                  rightConverted = "Math.round( "  +  rightConverted + " )";
//// End|If
               }
//// js|=||RemoveSuffix(leftConverted)|+||" = "|+||rightConverted|+||";"
               js = (await func_RemoveSuffix(  leftConverted))  + " = "  +  rightConverted + ";";
//// Else
            } else {
//// Dim|parendx|As|Integer
               var parendx = 0;  /* INTEGER */ 
//// parendx|=||InStr(parts(1)|,||"(")
               parendx = Math.round( (QB.func_InStr( QB.arrayValue(parts, [ 1]).value ,   "(")) );
//// If|parendx|>|0|Then
               if ( parendx > 0) {
//// Dim|As|String|sname|,||arg1
                  var sname = '';  /* STRING */ var arg1 = '';  /* STRING */ 
//// sname|=||Mid$(parts(1)|,||1|,||parendx|-||1)
                  sname = (QB.func_Mid( QB.arrayValue(parts, [ 1]).value ,    1,    parendx -  1));
//// arg1|=||Mid$(parts(1)|,||parendx)
                  arg1 = (QB.func_Mid( QB.arrayValue(parts, [ 1]).value ,    parendx));
//// c|=||SLSplit(sname|+||" "|+||arg1|+||Join(parts()|,||2|,||-|1|,||" ")|,||parts()|,||True)
                  c = Math.round( (await func_SLSplit(  sname + " "  +  arg1 + (await func_Join( parts ,    2,    - 1,   " ")) ,   parts ,    True)) );
//// End|If
               }
//// If|FindMethod(parts(1)|,||m|,||"SUB"|,||True)|Then
               if ((await func_FindMethod( QB.arrayValue(parts, [ 1]).value ,    m,   "SUB" ,    True)) ) {
//// js|=||ConvertSub(m|,||Join(parts()|,||2|,||-|1|,||" ")|,||i)
                  js = (await func_ConvertSub(  m,   (await func_Join( parts ,    2,    - 1,   " ")) ,    i));
//// Else
               } else {
//// js|=||"// "|+||l
                  js = "// "  +  l;
//// AddWarning|i|,||"Missing or unsupported method: '"|+||parts(1)|+||"' - ignoring line"
                  await sub_AddWarning(  i,   "Missing or unsupported method: '"  + QB.arrayValue(parts, [ 1]).value  + "' - ignoring line");
//// End|If
               }
//// End|If
            }
//// Else
         } else {
//// If|FindMethod(parts(1)|,||m|,||"SUB"|,||True)|Then
            if ((await func_FindMethod( QB.arrayValue(parts, [ 1]).value ,    m,   "SUB" ,    True)) ) {
//// js|=||ConvertSub(m|,||Join(parts()|,||2|,||-|1|,||" ")|,||i)
               js = (await func_ConvertSub(  m,   (await func_Join( parts ,    2,    - 1,   " ")) ,    i));
//// Else
            } else {
//// js|=||"// "|+||l
               js = "// "  +  l;
//// AddWarning|i|,||"Missing or unsupported method: '"|+||parts(1)|+||"' - ignoring line"
               await sub_AddWarning(  i,   "Missing or unsupported method: '"  + QB.arrayValue(parts, [ 1]).value  + "' - ignoring line");
//// End|If
            }
//// End|If
         }
//// If|(indent|<|0)|Then
         if (( indent < 0) ) {
//// totalIndent|=||totalIndent|+||indent
            totalIndent = Math.round(  totalIndent +  indent );
//// End|If
         }
//// If|js|<>||""|Then
         if ( js !=  "" ) {
//// If|gotoMode|AndAlso|Left$(js|,||2)|<>||"//"|Then
            if ( gotoMode && (QB.func_Left(  js,    2))  !=  "//" ) {
//// js|=||"__qbjs_funcs.push(async function() { "|+||js|+||" });"
               js = "__qbjs_funcs.push(async function() { "  +  js + " });";
//// End|If
            }
//// AddJSLine|i|,||String.PadStart(""|,||(totalIndent|+||tempIndent)|*||3|,||" ")|+||js
            await sub_AddJSLine(  i,   (await String.func_PadStart( "" ,   ( totalIndent +  tempIndent)  *  3,   " "))  +  js);
//// End|If
         }
//// If|(indent|>|0)|Then
         if (( indent > 0) ) {
//// totalIndent|=||totalIndent|+||indent
            totalIndent = Math.round(  totalIndent +  indent );
//// End|If
         }
//// End|If
      }
//// Next|i
   } 
//// If|cindex|>|0|Then
   if ( cindex > 0) {
//// AddError|containers(cindex).line|,||containers(cindex).type|+||" without "|+||EndPhraseFor(containers(cindex).type)
      await sub_AddError( QB.arrayValue(containers, [ cindex]).value .line,   QB.arrayValue(containers, [ cindex]).value .type + " without "  + (await func_EndPhraseFor( QB.arrayValue(containers, [ cindex]).value .type)));
//// End|If
   }
//// If|gotoMode|Then
   if ( gotoMode) {
//// AddJSLine|0|,||"   for (__qbjs_fi = 0; __qbjs_fi < __qbjs_funcs.length; __qbjs_fi++) {"
      await sub_AddJSLine(  0,   "   for (__qbjs_fi = 0; __qbjs_fi < __qbjs_funcs.length; __qbjs_fi++) {");
//// AddJSLine|0|,||"      await QB.autoLimit(); if (QB.halted()) { return; }"
      await sub_AddJSLine(  0,   "      await QB.autoLimit(); if (QB.halted()) { return; }");
//// AddJSLine|0|,||"      await __qbjs_funcs[__qbjs_fi]();"
      await sub_AddJSLine(  0,   "      await __qbjs_funcs[__qbjs_fi]();");
//// AddJSLine|0|,||"   }"
      await sub_AddJSLine(  0,   "   }");
//// End|If
   }
//// gotoMode|=||False
   gotoMode = Math.round(  False );
}
async function func_GetParenDepth(text/*STRING*/) {
if (QB.halted()) { return; }; 
var GetParenDepth = null;
/* implicit variables: */ 
//// Dim|As|Long|p|,||curpos|,||arrpos|,||dpos
   var p = 0;  /* LONG */ var curpos = 0;  /* LONG */ var arrpos = 0;  /* LONG */ var dpos = 0;  /* LONG */ 
//// Dim|cstr|As|String
   var cstr = '';  /* STRING */ 
//// cstr|=||String.Trim(text)
   cstr = (await String.func_Trim(  text));
//// Dim|quoteMode|As|Integer
   var quoteMode = 0;  /* INTEGER */ 
//// Dim|paren|As|Integer
   var paren = 0;  /* INTEGER */ 
//// Dim|i|As|Integer
   var i = 0;  /* INTEGER */ 
//// For|i|=||1|To|Len(cstr)
   var ___v0000000047 = 0; ___l0000000046: for ( i=  1; (1 > 0) ? ( i <= (QB.func_Len(  cstr))) : ( i >= (QB.func_Len(  cstr)));  i+=1) { if (QB.halted()) { return; } ___v0000000047++;   if (___v0000000047 % 100 == 0) { await QB.autoLimit(); }
//// Dim|c|As|String
      var c = '';  /* STRING */ 
//// c|=||Mid$(cstr|,||i|,||1)
      c = (QB.func_Mid(  cstr,    i,    1));
//// If|c|=||Chr$(34)|Then
      if ( c ==  (QB.func_Chr(  34)) ) {
//// quoteMode|=||Not|quoteMode
         quoteMode = Math.round( ~ quoteMode );
//// ElseIf|quoteMode|Then
      } else if ( quoteMode) {
//// ElseIf|c|=||"("|Then
      } else if ( c ==  "(" ) {
//// paren|=||paren|+||1
         paren = Math.round(  paren +  1 );
//// ElseIf|c|=||")"|Then
      } else if ( c ==  ")" ) {
//// paren|=||paren|-||1
         paren = Math.round(  paren -  1 );
//// End|If
      }
//// Next|i
   } 
//// GetParenDepth|=||paren
   GetParenDepth =  paren;
return GetParenDepth;
}
async function func_IsIntegerVar(text/*STRING*/) {
if (QB.halted()) { return; }; 
var IsIntegerVar = null;
/* implicit variables: */ 
//// Dim|typeName|As|String
   var typeName = '';  /* STRING */ 
//// typeName|=||GetVarType(text)
   typeName = (await func_GetVarType(  text));
//// If|typeName|=||"_BIT"|Or|typeName|=||"_UNSIGNED _BIT"|Or|typeName|=||"_BYTE"|Or|typeName|=||"_UNSIGNED _BYTE"|Or|typeName|=||"INTEGER"|Or|typeName|=||"_UNSIGNED INTEGER"|Or|typeName|=||"LONG"|Or|typeName|=||"_UNSIGNED LONG"|Or|typeName|=||"_INTEGER64"|Or|typeName|=||"_UNSIGNED _INTEGER64"|Then
   if ( typeName ==  "_BIT"  |  typeName ==  "_UNSIGNED _BIT"  |  typeName ==  "_BYTE"  |  typeName ==  "_UNSIGNED _BYTE"  |  typeName ==  "INTEGER"  |  typeName ==  "_UNSIGNED INTEGER"  |  typeName ==  "LONG"  |  typeName ==  "_UNSIGNED LONG"  |  typeName ==  "_INTEGER64"  |  typeName ==  "_UNSIGNED _INTEGER64" ) {
//// IsIntegerVar|=||True
      IsIntegerVar =  True;
//// End|If
   }
return IsIntegerVar;
}
async function func_IsValidVarname(varname/*STRING*/) {
if (QB.halted()) { return; }; 
var IsValidVarname = null;
/* implicit variables: */ 
//// Dim|As|String|vname|,||s
   var vname = '';  /* STRING */ var s = '';  /* STRING */ 
//// Dim|As|Integer|i|,||c|,||valid
   var i = 0;  /* INTEGER */ var c = 0;  /* INTEGER */ var valid = 0;  /* INTEGER */ 
//// valid|=||True
   valid = Math.round(  True );
//// vname|=||String.Trim(varname)
   vname = (await String.func_Trim(  varname));
//// If|vname|=||"true"|Or|vname|=||"false"|Then
   if ( vname ==  "true"  |  vname ==  "false" ) {
//// IsValidVarname|=||False
      IsValidVarname =  False;
//// Exit|Function
      return IsValidVarname;
//// End|If
   }
//// vname|=||UCase$(RemoveSuffix(vname))
   vname = (QB.func_UCase( (await func_RemoveSuffix(  vname))));
//// If|vname|=||"TO"|Or|vname|=||"UNDEFINED"|Then
   if ( vname ==  "TO"  |  vname ==  "UNDEFINED" ) {
//// IsValidVarname|=||False
      IsValidVarname =  False;
//// Exit|Function
      return IsValidVarname;
//// End|If
   }
//// If|Mid$(vname|,||1|,||4)|=||"SUB_"|Or|Mid$(vname|,||1|,||5)|=||"FUNC_"|Then
   if ((QB.func_Mid(  vname,    1,    4))  ==  "SUB_"  | (QB.func_Mid(  vname,    1,    5))  ==  "FUNC_" ) {
//// IsValidVarname|=||False
      IsValidVarname =  False;
//// Exit|Function
      return IsValidVarname;
//// End|If
   }
//// c|=||Asc(Mid$(vname|,||1|,||1))
   c = Math.round( (QB.func_Asc( (QB.func_Mid(  vname,    1,    1)))) );
//// If|(c|>=||65|And|c|<=||90)|Or|c|=||95|Then
   if (( c >=  65 &  c <=  90)  |  c ==   95) {
//// For|i|=||2|To|Len(vname)
      var ___v0000000049 = 0; ___l0000000048: for ( i=  2; (1 > 0) ? ( i <= (QB.func_Len(  vname))) : ( i >= (QB.func_Len(  vname)));  i+=1) { if (QB.halted()) { return; } ___v0000000049++;   if (___v0000000049 % 100 == 0) { await QB.autoLimit(); }
//// c|=||Asc(Mid$(vname|,||i|,||1))
         c = Math.round( (QB.func_Asc( (QB.func_Mid(  vname,    i,    1)))) );
//// If|(c|>=||65|And|c|<=||90)|Or|(c|>=||48|And|c|<=||57)|Or|c|=||95|Then
         if (( c >=  65 &  c <=  90)  | ( c >=  48 &  c <=  57)  |  c ==   95) {
//// ElseIf|c|=||46|And|i|<|Len(vname)|AndAlso|Mid$(vname|,||i|-||1|,||1)|<>||"."|Then
         } else if ( c ==   46 &  i <(QB.func_Len(  vname))  && (QB.func_Mid(  vname,    i -  1,    1))  !=  "." ) {
//// Else
         } else {
//// valid|=||False
            valid = Math.round(  False );
//// Exit|For
            break ___l0000000048;
//// End|If
         }
//// Next|i
      } 
//// Else
   } else {
//// valid|=||False
      valid = Math.round(  False );
//// End|If
   }
//// IsValidVarname|=||valid
   IsValidVarname =  valid;
return IsValidVarname;
}
async function func_VarJSName(vname/*STRING*/) {
if (QB.halted()) { return; }; 
var VarJSName = null;
/* implicit variables: */ 
//// VarJSName|=||String.Replace(RemoveSuffix(vname)|,||"."|,||"$_")
   VarJSName = (await String.func_Replace( (await func_RemoveSuffix(  vname)) ,   "." ,   "$_"));
return VarJSName;
}
async function func_IsMemberRef(vname/*STRING*/) {
if (QB.halted()) { return; }; 
var IsMemberRef = null;
/* implicit variables: */ 
//// Dim|As|String|prefix
   var prefix = '';  /* STRING */ 
//// Dim|As|Integer|didx|,||pidx|,||found|,||i
   var didx = 0;  /* INTEGER */ var pidx = 0;  /* INTEGER */ var found = 0;  /* INTEGER */ var i = 0;  /* INTEGER */ 
//// Dim|v|As|Variable
   var v = {type:'',name:'',jsname:'',isConst:0,isArray:0,arraySize:0,typeId:0};  /* VARIABLE */ 
//// IsMemberRef|=||False
   IsMemberRef =  False;
//// prefix|=||String.Trim(vname)
   prefix = (await String.func_Trim(  vname));
//// didx|=||InStr(prefix|,||".")
   didx = Math.round( (QB.func_InStr(  prefix,   ".")) );
//// If|didx|=||0|Then
   if ( didx ==   0) {
//// Exit|Function
      return IsMemberRef;
//// End|If
   }
//// If|didx|=||1|Then
   if ( didx ==   1) {
//// IsMemberRef|=||True
      IsMemberRef =  True;
//// Exit|Function
      return IsMemberRef;
//// End|If
   }
//// prefix|=||Left$(prefix|,||didx|-||1)
   prefix = (QB.func_Left(  prefix,    didx -  1));
//// pidx|=||InStr(prefix|,||"(")
   pidx = Math.round( (QB.func_InStr(  prefix,   "(")) );
//// If|pidx|Then
   if ( pidx) {
//// prefix|=||Left$(prefix|,||pidx|-||1)
      prefix = (QB.func_Left(  prefix,    pidx -  1));
//// End|If
   }
//// found|=||FindVariable(prefix|,||v|,||False)
   found = Math.round( (await func_FindVariable(  prefix,    v,    False)) );
//// If|Not|found|Then
   if (~ found) {
//// found|=||FindVariable(prefix|,||v|,||True)
      found = Math.round( (await func_FindVariable(  prefix,    v,    True)) );
//// End|If
   }
//// If|found|Then
   if ( found) {
//// IsMemberRef|=||True
      IsMemberRef =  True;
//// Exit|Function
      return IsMemberRef;
//// End|If
   }
//// For|i|=||1|To|UBound(modules)
   var ___v000000004B = 0; ___l000000004A: for ( i=  1; (1 > 0) ? ( i <= (QB.func_UBound(  modules))) : ( i >= (QB.func_UBound(  modules)));  i+=1) { if (QB.halted()) { return; } ___v000000004B++;   if (___v000000004B % 100 == 0) { await QB.autoLimit(); }
//// If|UCase$(modules(i).name)|=||UCase$(prefix)|Then
      if ((QB.func_UCase( QB.arrayValue(modules, [ i]).value .name))  ==  (QB.func_UCase(  prefix)) ) {
//// IsMemberRef|=||True
         IsMemberRef =  True;
//// Exit|Function
         return IsMemberRef;
//// End|If
      }
//// Next|i
   } 
//// If|IsJSReservedWord(prefix)|Then
   if ((await func_IsJSReservedWord(  prefix)) ) {
//// IsMemberRef|=||True
      IsMemberRef =  True;
//// End|If
   }
//// Select|Case|prefix
   ___v000000004D: { var ___v000000004C =  prefix; 
//// Case|"QB"|,||"GX"|,||"globalThis"|,||"window"|,||"document"|,||"navigator"|,||"location"|,||"console"|,||"Math"|,||"JSON"|,||"Date"|,||"Number"|,||"Object"|,||"Array"|,||"Promise"
      if (___v000000004C == "QB"  || ___v000000004C ==   "GX"  || ___v000000004C ==   "globalThis"  || ___v000000004C ==   "window"  || ___v000000004C ==   "document"  || ___v000000004C ==   "navigator"  || ___v000000004C ==   "location"  || ___v000000004C ==   "console"  || ___v000000004C ==   "Math"  || ___v000000004C ==   "JSON"  || ___v000000004C ==   "Date"  || ___v000000004C ==   "Number"  || ___v000000004C ==   "Object"  || ___v000000004C ==   "Array"  || ___v000000004C ==   "Promise") {___v000000004E: { 
//// IsMemberRef|=||True
      IsMemberRef =  True;
//// End|Select
    }  } } 
return IsMemberRef;
}
async function func_BeginPhraseFor(endPhrase/*STRING*/) {
if (QB.halted()) { return; }; 
var BeginPhraseFor = null;
/* implicit variables: */ 
//// Dim|bp|As|String
   var bp = '';  /* STRING */ 
//// Select|Case|endPhrase
   ___v0000000050: { var ___v000000004F =  endPhrase; 
//// Case|"NEXT"
      if (___v000000004F == "NEXT") {___v0000000051: { 
//// bp|=||"FOR"
      bp = "FOR";
//// Case|"LOOP"
      } } else if (___v000000004F == "LOOP") {___v0000000052: { 
//// bp|=||"DO"
      bp = "DO";
//// Case|"WEND"
      } } else if (___v000000004F == "WEND") {___v0000000053: { 
//// bp|=||"WHILE"
      bp = "WHILE";
//// Case|"END IF"|,||"ENDIF"
      } } else if (___v000000004F == "END IF"  || ___v000000004F ==   "ENDIF") {___v0000000054: { 
//// bp|=||"IF"
      bp = "IF";
//// Case|"END SELECT"
      } } else if (___v000000004F == "END SELECT") {___v0000000055: { 
//// bp|=||"SELECT"
      bp = "SELECT";
//// End|Select
    }  } } 
//// BeginPhraseFor|=||bp
   BeginPhraseFor =  bp;
return BeginPhraseFor;
}
async function func_EndPhraseFor(beginPhrase/*STRING*/) {
if (QB.halted()) { return; }; 
var EndPhraseFor = null;
/* implicit variables: */ 
//// Dim|ep|As|String
   var ep = '';  /* STRING */ 
//// Select|Case|beginPhrase
   ___v0000000057: { var ___v0000000056 =  beginPhrase; 
//// Case|"FOR"
      if (___v0000000056 == "FOR") {___v0000000058: { 
//// ep|=||"NEXT"
      ep = "NEXT";
//// Case|"DO"
      } } else if (___v0000000056 == "DO") {___v0000000059: { 
//// ep|=||"LOOP"
      ep = "LOOP";
//// Case|"WHILE"
      } } else if (___v0000000056 == "WHILE") {___v000000005A: { 
//// ep|=||"WEND"
      ep = "WEND";
//// Case|"IF"
      } } else if (___v0000000056 == "IF") {___v000000005B: { 
//// ep|=||"END IF"
      ep = "END IF";
//// Case|"SELECT"
      } } else if (___v0000000056 == "SELECT") {___v000000005C: { 
//// ep|=||"END SELECT"
      ep = "END SELECT";
//// End|Select
    }  } } 
//// EndPhraseFor|=||ep
   EndPhraseFor =  ep;
return EndPhraseFor;
}
async function func_CheckBlockEnd(cstack/*CONTAINER*/,cindex/*INTEGER*/,endPhrase/*STRING*/,lineNumber/*INTEGER*/) {
if (QB.halted()) { return; }; cindex = Math.round(cindex); lineNumber = Math.round(lineNumber); 
var CheckBlockEnd = null;
/* implicit variables: */ 
//// Dim|As|String|ctype|,||beginPhrase
   var ctype = '';  /* STRING */ var beginPhrase = '';  /* STRING */ 
//// Dim|success|As|Integer
   var success = 0;  /* INTEGER */ 
//// success|=||True
   success = Math.round(  True );
//// beginPhrase|=||BeginPhraseFor(endPhrase)
   beginPhrase = (await func_BeginPhraseFor(  endPhrase));
//// If|cindex|>|0|Then
   if ( cindex > 0) {
//// ctype|=||cstack(cindex).type
      ctype = QB.arrayValue(cstack, [ cindex]).value .type;
//// End|If
   }
//// If|ctype|=||"CASE"|And|beginPhrase|=||"SELECT"|Then
   if ( ctype ==  "CASE"  &  beginPhrase ==  "SELECT" ) {
//// ctype|=||cstack(cindex|-||1).type
      ctype = QB.arrayValue(cstack, [ cindex -  1]).value .type;
//// End|If
   }
//// If|ctype|<>||beginPhrase|Then
   if ( ctype !=   beginPhrase) {
//// AddError|lineNumber|,||endPhrase|+||" without "|+||beginPhrase
      await sub_AddError(  lineNumber,    endPhrase + " without "  +  beginPhrase);
//// success|=||False
      success = Math.round(  False );
//// End|If
   }
//// CheckBlockEnd|=||success
   CheckBlockEnd =  success;
return CheckBlockEnd;
}
async function func_FixCondition(word/*STRING*/,parts/*STRING*/,idx/*INTEGER*/,prefix/*STRING*/) {
if (QB.halted()) { return; }; idx = Math.round(idx); 
var FixCondition = null;
/* implicit variables: */ 
//// FixCondition|=||""
   FixCondition = "";
//// Dim|As|Integer|c|,||j
   var c = 0;  /* INTEGER */ var j = 0;  /* INTEGER */ 
//// For|j|=||0|To|UBound(condWords)
   var ___v000000005E = 0; ___l000000005D: for ( j=  0; (1 > 0) ? ( j <= (QB.func_UBound(  condWords))) : ( j >= (QB.func_UBound(  condWords)));  j+=1) { if (QB.halted()) { return; } ___v000000005E++;   if (___v000000005E % 100 == 0) { await QB.autoLimit(); }
//// If|InStr(word|,||condWords(j)|+||"(")|=||1|Then
      if ((QB.func_InStr(  word,   QB.arrayValue(condWords, [ j]).value  + "("))  ==   1) {
//// Dim|As|String|a1
         var a1 = '';  /* STRING */ 
//// a1|=||Mid$(parts(idx)|,||Len(condWords(j))|+||1)
         a1 = (QB.func_Mid( QB.arrayValue(parts, [ idx]).value ,   (QB.func_Len( QB.arrayValue(condWords, [ j]).value))  +  1));
//// c|=||SLSplit(prefix|+||condWords(j)|+||" "|+||a1|+||Join(parts()|,||idx|+||1|,||-|1|,||" ")|,||parts()|,||True)
         c = Math.round( (await func_SLSplit(  prefix + QB.arrayValue(condWords, [ j]).value  + " "  +  a1 + (await func_Join( parts ,    idx +  1,    - 1,   " ")) ,   parts ,    True)) );
//// FixCondition|=||condWords(j)
         FixCondition = QB.arrayValue(condWords, [ j]).value;
//// Exit|For
         break ___l000000005D;
//// End|If
      }
//// Next|j
   } 
return FixCondition;
}
async function sub_ParseExport(s/*STRING*/,lineIndex/*INTEGER*/) {
if (QB.halted()) { return; }; lineIndex = Math.round(lineIndex); 
/* implicit variables: */ 
//// Dim|exportedItem|As|String
   var exportedItem = '';  /* STRING */ 
//// Dim|ef|As|Method
   var ef = {line:0,lastLine:0,type:'',returnType:'',name:'',uname:'',argc:0,args:'',jsname:'',sync:0,builtin:0,dynamic:0};  /* METHOD */ 
//// Dim|es|As|Method
   var es = {line:0,lastLine:0,type:'',returnType:'',name:'',uname:'',argc:0,args:'',jsname:'',sync:0,builtin:0,dynamic:0};  /* METHOD */ 
//// Dim|ev|As|Variable
   var ev = {type:'',name:'',jsname:'',isConst:0,isArray:0,arraySize:0,typeId:0};  /* VARIABLE */ 
//// Dim|exportName|As|String
   var exportName = '';  /* STRING */ 
//// Dim|parts(0)|As|String
   var parts = QB.initArray([{l:0,u: 0}], '');  /* STRING */ 
//// Dim|found|As|Integer
   var found = 0;  /* INTEGER */ 
//// found|=||False
   found = Math.round(  False );
//// Dim|c|As|Integer
   var c = 0;  /* INTEGER */ 
//// c|=||SLSplit(s|,||parts()|,||False)
   c = Math.round( (await func_SLSplit(  s,   parts ,    False)) );
//// If|FindMethod(parts(1)|,||es|,||"SUB"|,||False)|Then
   if ((await func_FindMethod( QB.arrayValue(parts, [ 1]).value ,    es,   "SUB" ,    False)) ) {
//// If|c|>|2|Then
      if ( c > 2) {
//// exportName|=||parts(3)
         exportName = QB.arrayValue(parts, [ 3]).value;
//// Else
      } else {
//// exportName|=||parts(1)
         exportName = QB.arrayValue(parts, [ 1]).value;
//// End|If
      }
//// exportedItem|=||es.jsname
      exportedItem =  es.jsname;
//// es.name|=||exportName
      es.name =  exportName;
//// AddLibMethod|es
      await sub_AddLibMethod(  es);
//// exportName|=||"sub_"|+||exportName
      exportName = "sub_"  +  exportName;
//// RegisterExport|exportName|,||exportedItem
      await sub_RegisterExport(  exportName,    exportedItem);
//// found|=||True
      found = Math.round(  True );
//// End|If
   }
//// If|FindMethod(parts(1)|,||ef|,||"FUNCTION"|,||False)|Then
   if ((await func_FindMethod( QB.arrayValue(parts, [ 1]).value ,    ef,   "FUNCTION" ,    False)) ) {
//// If|c|>|2|Then
      if ( c > 2) {
//// exportName|=||parts(3)
         exportName = QB.arrayValue(parts, [ 3]).value;
//// Else
      } else {
//// exportName|=||parts(1)
         exportName = QB.arrayValue(parts, [ 1]).value;
//// End|If
      }
//// exportedItem|=||ef.jsname
      exportedItem =  ef.jsname;
//// ef.name|=||exportName
      ef.name =  exportName;
//// AddLibMethod|ef
      await sub_AddLibMethod(  ef);
//// exportName|=||"func_"|+||exportName
      exportName = "func_"  +  exportName;
//// RegisterExport|exportName|,||exportedItem
      await sub_RegisterExport(  exportName,    exportedItem);
//// found|=||True
      found = Math.round(  True );
//// End|If
   }
//// If|FindVariable(parts(1)|,||ev|,||False)|Then
   if ((await func_FindVariable( QB.arrayValue(parts, [ 1]).value ,    ev,    False)) ) {
//// If|ev.isConst|=||True|Then
      if ( ev.isConst ==   True) {
//// If|c|>|2|Then
         if ( c > 2) {
//// exportName|=||parts(3)
            exportName = QB.arrayValue(parts, [ 3]).value;
//// Else
         } else {
//// exportName|=||parts(1)
            exportName = QB.arrayValue(parts, [ 1]).value;
//// End|If
         }
//// exportedItem|=||ev.jsname
         exportedItem =  ev.jsname;
//// ev.name|=||exportName
         ev.name =  exportName;
//// exportedItem|=||ev.jsname
         exportedItem =  ev.jsname;
//// If|exportName|=||""|Then
         if ( exportName ==  "" ) {
//// exportName|=||parts(1)
            exportName = QB.arrayValue(parts, [ 1]).value;
//// End|If
         }
//// ev.name|=||exportName
         ev.name =  exportName;
//// AddLibConst|exportName
         await sub_AddLibConst(  exportName);
//// RegisterExport|exportName|,||exportedItem
         await sub_RegisterExport(  exportName,    exportedItem);
//// found|=||True
         found = Math.round(  True );
//// End|If
      }
//// End|If
   }
//// If|Not|found|Then
   if (~ found) {
//// AddWarning|lineIndex|,||"Invalid export ["|+||parts(1)|+||"].  Exported items must be a Sub, Function or Const in the current module."
      await sub_AddWarning(  lineIndex,   "Invalid export ["  + QB.arrayValue(parts, [ 1]).value  + "].  Exported items must be a Sub, Function or Const in the current module.");
//// End|If
   }
}
async function sub_RegisterExport(exportName/*STRING*/,exportedItem/*STRING*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
//// Dim|esize
   var esize = 0;  /* SINGLE */ 
//// esize|=||UBound(exportLines)|+||1
   esize = (QB.func_UBound(  exportLines))  +  1;
//// ReDim|_Preserve|exportLines(esize)|As|String
   QB.resizeArray(exportLines, [{l:0,u: esize}], '', true);  /* STRING */ 
//// exportLines(esize)|=||exportName|+||": "|+||exportedItem|+||","
   QB.arrayValue(exportLines, [ esize]).value =  exportName + ": "  +  exportedItem + ",";
}
async function func_ConvertSub(m/*METHOD*/,args/*STRING*/,lineNumber/*INTEGER*/) {
if (QB.halted()) { return; }; lineNumber = Math.round(lineNumber); 
var ConvertSub = null;
/* implicit variables: */ 
//// Dim|js|As|String
   var js = '';  /* STRING */ 
//// If|m.name|=||"Line"|Or|m.name|=||"_Clipboard$"|Or|m.name|=||"_ClipboardImage"|Then
   if ( m.name ==  "Line"  |  m.name ==  "_Clipboard$"  |  m.name ==  "_ClipboardImage" ) {
//// Dim|parts(0)|As|String
      var parts = QB.initArray([{l:0,u: 0}], '');  /* STRING */ 
//// Dim|plen|As|Integer
      var plen = 0;  /* INTEGER */ 
//// plen|=||SLSplit(args|,||parts()|,||False)
      plen = Math.round( (await func_SLSplit(  args,   parts ,    False)) );
//// If|plen|>|0|Then
      if ( plen > 0) {
//// If|UCase$(parts(1))|=||"INPUT"|Then
         if ((QB.func_UCase( QB.arrayValue(parts, [ 1]).value))  ==  "INPUT" ) {
//// m.name|=||"Line Input"
            m.name = "Line Input";
//// m.jsname|=||"QB.sub_LineInput"
            m.jsname = "QB.sub_LineInput";
//// args|=||Join(parts()|,||2|,||-|1|,||" ")
            args = (await func_Join( parts ,    2,    - 1,   " "));
//// m.sync|=||True
            m.sync = Math.round(  True );
//// ElseIf|parts(1)|=||"="|Then
         } else if (QB.arrayValue(parts, [ 1]).value  ==  "=" ) {
//// Select|Case|m.name
            ___v0000000060: { var ___v000000005F =  m.name; 
//// Case|"_Clipboard$"
               if (___v000000005F == "_Clipboard$") {___v0000000061: { 
//// m.jsname|=||"QB.sub__Clipboard"
               m.jsname = "QB.sub__Clipboard";
//// Case|"_ClipboardImage"
               } } else if (___v000000005F == "_ClipboardImage") {___v0000000062: { 
//// m.jsname|=||"QB.sub__ClipboardImage"
               m.jsname = "QB.sub__ClipboardImage";
//// End|Select
             }  } } 
//// args|=||Join(parts()|,||2|,||-|1|,||" ")
            args = (await func_Join( parts ,    2,    - 1,   " "));
//// End|If
         }
//// End|If
      }
//// End|If
   }
//// If|m.name|=||"Line"|Then
   if ( m.name ==  "Line" ) {
//// js|=||CallMethod(m)|+||"("|+||ConvertLine(args|,||lineNumber)|+||");"
      js = (await func_CallMethod(  m))  + "("  + (await func_ConvertLine(  args,    lineNumber))  + ");";
//// ElseIf|m.name|=||"Cls"|Then
   } else if ( m.name ==  "Cls" ) {
//// js|=||CallMethod(m)|+||"("|+||ConvertCls(args|,||lineNumber)|+||");"
      js = (await func_CallMethod(  m))  + "("  + (await func_ConvertCls(  args,    lineNumber))  + ");";
//// ElseIf|m.name|=||"Open"|Then
   } else if ( m.name ==  "Open" ) {
//// js|=||CallMethod(m)|+||"("|+||ConvertOpen(args|,||lineNumber)|+||");"
      js = (await func_CallMethod(  m))  + "("  + (await func_ConvertOpen(  args,    lineNumber))  + ");";
//// ElseIf|m.name|=||"Close"|Then
   } else if ( m.name ==  "Close" ) {
//// js|=||CallMethod(m)|+||"("|+||String.Replace(args|,||"#"|,||"")|+||");"
      js = (await func_CallMethod(  m))  + "("  + (await String.func_Replace(  args,   "#" ,   ""))  + ");";
//// ElseIf|m.name|=||"Input"|Then
   } else if ( m.name ==  "Input" ) {
//// If|String.StartsWith(String.Trim(args)|,||"#")|Then
      if ((await String.func_StartsWith( (await String.func_Trim(  args)) ,   "#")) ) {
//// m.jsname|=||"QB.sub_InputFromFile"
         m.jsname = "QB.sub_InputFromFile";
//// js|=||ConvertFileInput(m|,||args|,||lineNumber)
         js = (await func_ConvertFileInput(  m,    args,    lineNumber));
//// Else
      } else {
//// m.jsname|=||"QB.sub_Input"
         m.jsname = "QB.sub_Input";
//// js|=||ConvertInput(m|,||args|,||lineNumber)
         js = (await func_ConvertInput(  m,    args,    lineNumber));
//// End|If
      }
//// ElseIf|m.name|=||"Line Input"|Then
   } else if ( m.name ==  "Line Input" ) {
//// If|String.StartsWith(String.Trim(args)|,||"#")|Then
      if ((await String.func_StartsWith( (await String.func_Trim(  args)) ,   "#")) ) {
//// m.jsname|=||"QB.sub_LineInputFromFile"
         m.jsname = "QB.sub_LineInputFromFile";
//// js|=||ConvertFileLineInput(m|,||args|,||lineNumber)
         js = (await func_ConvertFileLineInput(  m,    args,    lineNumber));
//// m.name|=||"Line"
         m.name = "Line";
//// m.jsname|=||"QB.sub_Line"
         m.jsname = "QB.sub_Line";
//// Else
      } else {
//// js|=||ConvertInput(m|,||args|,||lineNumber)
         js = (await func_ConvertInput(  m,    args,    lineNumber));
//// m.name|=||"Line"
         m.name = "Line";
//// m.jsname|=||"QB.sub_Line"
         m.jsname = "QB.sub_Line";
//// m.sync|=||False
         m.sync = Math.round(  False );
//// End|If
      }
//// ElseIf|m.name|=||"Mid$"|Then
   } else if ( m.name ==  "Mid$" ) {
//// js|=||ConvertSubMid(m|,||args|,||lineNumber)
      js = (await func_ConvertSubMid(  m,    args,    lineNumber));
//// ElseIf|m.name|=||"Name"|Then
   } else if ( m.name ==  "Name" ) {
//// js|=||CallMethod(m)|+||"("|+||ConvertSubName(args|,||lineNumber)|+||");"
      js = (await func_CallMethod(  m))  + "("  + (await func_ConvertSubName(  args,    lineNumber))  + ");";
//// ElseIf|m.name|=||"PSet"|Or|m.name|=||"Circle"|Or|m.name|=||"PReset"|Or|m.name|=||"Paint"|Then
   } else if ( m.name ==  "PSet"  |  m.name ==  "Circle"  |  m.name ==  "PReset"  |  m.name ==  "Paint" ) {
//// js|=||CallMethod(m)|+||"("|+||ConvertPSet(args|,||lineNumber)|+||");"
      js = (await func_CallMethod(  m))  + "("  + (await func_ConvertPSet(  args,    lineNumber))  + ");";
//// ElseIf|m.name|=||"?"|Or|m.name|=||"Print"|Then
   } else if ( m.name ==  "?"  |  m.name ==  "Print" ) {
//// m.name|=||"Print"
      m.name = "Print";
//// js|=||ConvertPrint(m|,||args|,||lineNumber)
      js = (await func_ConvertPrint(  m,    args,    lineNumber));
//// ElseIf|m.name|=||"Put"|Or|m.name|=||"Get"|Then
   } else if ( m.name ==  "Put"  |  m.name ==  "Get" ) {
//// js|=||ConvertPut(m|,||args|,||lineNumber)
      js = (await func_ConvertPut(  m,    args,    lineNumber));
//// ElseIf|m.name|=||"Randomize"|Then
   } else if ( m.name ==  "Randomize" ) {
//// js|=||ConvertRandomize(m|,||args|,||lineNumber)
      js = (await func_ConvertRandomize(  m,    args,    lineNumber));
//// ElseIf|m.name|=||"Read"|Then
   } else if ( m.name ==  "Read" ) {
//// js|=||ConvertRead(m|,||args|,||lineNumber)
      js = (await func_ConvertRead(  m,    args,    lineNumber));
//// ElseIf|m.name|=||"Restore"|Then
   } else if ( m.name ==  "Restore" ) {
//// js|=||CallMethod(m)|+||"('"|+||UCase$(args)|+||"');"
      js = (await func_CallMethod(  m))  + "('"  + (QB.func_UCase(  args))  + "');";
//// ElseIf|m.name|=||"Swap"|Then
   } else if ( m.name ==  "Swap" ) {
//// js|=||ConvertSwap(m|,||args|,||lineNumber)
      js = (await func_ConvertSwap(  m,    args,    lineNumber));
//// ElseIf|m.name|=||"Window"|Then
   } else if ( m.name ==  "Window" ) {
//// js|=||CallMethod(m)|+||"("|+||ConvertWindow(args|,||lineNumber)|+||");"
      js = (await func_CallMethod(  m))  + "("  + (await func_ConvertWindow(  args,    lineNumber))  + ");";
//// ElseIf|m.name|=||"Write"|Then
   } else if ( m.name ==  "Write" ) {
//// js|=||ConvertWrite(m|,||args|,||lineNumber)
      js = (await func_ConvertWrite(  m,    args,    lineNumber));
//// ElseIf|m.name|=||"_PrintString"|Or|m.name|=||"PrintString"|Then
   } else if ( m.name ==  "_PrintString"  |  m.name ==  "PrintString" ) {
//// js|=||CallMethod(m)|+||"("|+||ConvertPrintString(args|,||lineNumber)|+||");"
      js = (await func_CallMethod(  m))  + "("  + (await func_ConvertPrintString(  args,    lineNumber))  + ");";
//// ElseIf|m.name|=||"_PutImage"|Or|m.name|=||"PutImage"|Then
   } else if ( m.name ==  "_PutImage"  |  m.name ==  "PutImage" ) {
//// js|=||CallMethod(m)|+||"("|+||ConvertPutImage(args|,||lineNumber)|+||");"
      js = (await func_CallMethod(  m))  + "("  + (await func_ConvertPutImage(  args,    lineNumber))  + ");";
//// ElseIf|m.name|=||"_FullScreen"|Or|m.name|=||"FullScreen"|Then
   } else if ( m.name ==  "_FullScreen"  |  m.name ==  "FullScreen" ) {
//// js|=||CallMethod(m)|+||"("|+||ConvertFullScreen(args)|+||");"
      js = (await func_CallMethod(  m))  + "("  + (await func_ConvertFullScreen(  args))  + ");";
//// Else
   } else {
//// js|=||CallMethod(m)|+||"("|+||ConvertMethodParams(args|,||lineNumber)|+||");"
      js = (await func_CallMethod(  m))  + "("  + (await func_ConvertMethodParams(  args,    lineNumber))  + ");";
//// End|If
   }
//// ConvertSub|=||js
   ConvertSub =  js;
return ConvertSub;
}
async function func_ConvertPut(m/*METHOD*/,args/*STRING*/,lineNumber/*INTEGER*/) {
if (QB.halted()) { return; }; lineNumber = Math.round(lineNumber); 
var ConvertPut = null;
/* implicit variables: */ 
//// ReDim|parts(0)|As|String
   var parts = QB.initArray([{l:0,u: 0}], '');  /* STRING */ 
//// Dim|argc|As|Integer
   var argc = 0;  /* INTEGER */ 
//// argc|=||ListSplit(args|,||parts())
   argc = Math.round( (await func_ListSplit(  args,   parts)) );
//// If|argc|<|3|Then
   if ( argc < 3) {
//// AddWarning|lineNumber|,||"Syntax error"
      await sub_AddWarning(  lineNumber,   "Syntax error");
//// Exit|Function
      return ConvertPut;
//// End|If
   }
//// Dim|As|String|fh|,||position|,||vname
   var fh = '';  /* STRING */ var position = '';  /* STRING */ var vname = '';  /* STRING */ 
//// fh|=||String.Trim(parts(1))
   fh = (await String.func_Trim( QB.arrayValue(parts, [ 1]).value));
//// position|=||String.Trim(parts(2))
   position = (await String.func_Trim( QB.arrayValue(parts, [ 2]).value));
//// vname|=||String.Trim(parts(3))
   vname = (await String.func_Trim( QB.arrayValue(parts, [ 3]).value));
//// vname|=||String.Replace(vname|,||"()"|,||"")
   vname = (await String.func_Replace(  vname,   "()" ,   ""));
//// fh|=||String.Replace(fh|,||"#"|,||"")
   fh = (await String.func_Replace(  fh,   "#" ,   ""));
//// If|position|=||""|Then
   if ( position ==  "" ) {
//// position|=||"undefined"
      position = "undefined";
//// End|If
   }
//// Dim|v|As|Variable
   var v = {type:'',name:'',jsname:'',isConst:0,isArray:0,arraySize:0,typeId:0};  /* VARIABLE */ 
//// If|Not|FindVariable(vname|,||v|,||False)|Then
   if (~(await func_FindVariable(  vname,    v,    False)) ) {
//// If|Not|FindVariable(vname|,||v|,||True)|Then
      if (~(await func_FindVariable(  vname,    v,    True)) ) {
//// AddWarning|lineNumber|,||"Invalid variable '"|+||vname|+||"'"
         await sub_AddWarning(  lineNumber,   "Invalid variable '"  +  vname + "'");
//// Exit|Function
         return ConvertPut;
//// End|If
      }
//// End|If
   }
//// If|m.name|=||"Put"|Then
   if ( m.name ==  "Put" ) {
//// ConvertPut|=||CallMethod(m)|+||"("|+||fh|+||", "|+||position|+||", '"|+||v.type|+||"', "|+||v.jsname|+||");"
      ConvertPut = (await func_CallMethod(  m))  + "("  +  fh + ", "  +  position + ", '"  +  v.type + "', "  +  v.jsname + ");";
//// Else
   } else {
//// Dim|As|String|js|,||varobj
      var js = '';  /* STRING */ var varobj = '';  /* STRING */ 
//// varobj|=||GenJSVar
      varobj = await func_GenJSVar();
//// js|=||"var "|+||varobj|+||" = { value: "|+||v.jsname|+||" }; "
      js = "var "  +  varobj + " = { value: "  +  v.jsname + " }; ";
//// js|=||js|+||CallMethod(m)|+||"("|+||fh|+||", "|+||position|+||", '"|+||v.type|+||"', "|+||varobj|+||"); "
      js =  js + (await func_CallMethod(  m))  + "("  +  fh + ", "  +  position + ", '"  +  v.type + "', "  +  varobj + "); ";
//// js|=||js|+||v.jsname|+||" = "|+||varobj|+||".value;"
      js =  js +  v.jsname + " = "  +  varobj + ".value;";
//// ConvertPut|=||js
      ConvertPut =  js;
//// End|If
   }
return ConvertPut;
}
async function func_ConvertFullScreen(args/*STRING*/) {
if (QB.halted()) { return; }; 
var ConvertFullScreen = null;
/* implicit variables: */ 
//// ReDim|parts(0)|As|String
   var parts = QB.initArray([{l:0,u: 0}], '');  /* STRING */ 
//// Dim|argc|As|Integer
   var argc = 0;  /* INTEGER */ 
//// Dim|mode|As|String
   var mode = '';  /* STRING */ 
//// mode|=||"QB.STRETCH"
   mode = "QB.STRETCH";
//// Dim|doSmooth|As|String
   var doSmooth = '';  /* STRING */ 
//// doSmooth|=||"false"
   doSmooth = "false";
//// argc|=||ListSplit(args|,||parts())
   argc = Math.round( (await func_ListSplit(  args,   parts)) );
//// If|argc|>|0|Then
   if ( argc > 0) {
//// Dim|arg|As|String
      var arg = '';  /* STRING */ 
//// arg|=||UCase$(parts(1))
      arg = (QB.func_UCase( QB.arrayValue(parts, [ 1]).value));
//// If|arg|=||"_OFF"|Or|arg|=||"OFF"|Then
      if ( arg ==  "_OFF"  |  arg ==  "OFF" ) {
//// mode|=||"QB.OFF"
         mode = "QB.OFF";
//// ElseIf|arg|=||"_STRETCH"|Or|arg|=||"STRETCH"|Then
      } else if ( arg ==  "_STRETCH"  |  arg ==  "STRETCH" ) {
//// mode|=||"QB.STRETCH"
         mode = "QB.STRETCH";
//// ElseIf|arg|=||"_SQUAREPIXELS"|Or|arg|=||"SQUAREPIXELS"|Then
      } else if ( arg ==  "_SQUAREPIXELS"  |  arg ==  "SQUAREPIXELS" ) {
//// mode|=||"QB.SQUAREPIXELS"
         mode = "QB.SQUAREPIXELS";
//// End|If
      }
//// End|If
   }
//// If|argc|>|1|Then
   if ( argc > 1) {
//// If|UCase$(parts(2))|=||"_SMOOTH"|Or|UCase$(parts(2))|=||"SMOOTH"|Then
      if ((QB.func_UCase( QB.arrayValue(parts, [ 2]).value))  ==  "_SMOOTH"  | (QB.func_UCase( QB.arrayValue(parts, [ 2]).value))  ==  "SMOOTH" ) {
//// doSmooth|=||"true"
         doSmooth = "true";
//// End|If
      }
//// End|If
   }
//// ConvertFullScreen|=||mode|+||", "|+||doSmooth
   ConvertFullScreen =  mode + ", "  +  doSmooth;
return ConvertFullScreen;
}
async function func_ConvertOpen(args/*STRING*/,lineNumber/*INTEGER*/) {
if (QB.halted()) { return; }; lineNumber = Math.round(lineNumber); 
var ConvertOpen = null;
/* implicit variables: */ 
//// Dim|argc|As|Integer
   var argc = 0;  /* INTEGER */ 
//// ReDim|parts(0)|As|String
   var parts = QB.initArray([{l:0,u: 0}], '');  /* STRING */ 
//// Dim|As|String|filename|,||mode|,||handle
   var filename = '';  /* STRING */ var mode = '';  /* STRING */ var handle = '';  /* STRING */ 
//// argc|=||SLSplit(args|,||parts()|,||False)
   argc = Math.round( (await func_SLSplit(  args,   parts ,    False)) );
//// If|argc|<|5|Then
   if ( argc < 5) {
//// AddWarning|lineNumber|,||"Syntax Error in Open statement"
      await sub_AddWarning(  lineNumber,   "Syntax Error in Open statement");
//// Exit|Function
      return ConvertOpen;
//// End|If
   }
//// If|UCase$(parts(2))|<>||"FOR"|Then
   if ((QB.func_UCase( QB.arrayValue(parts, [ 2]).value))  !=  "FOR" ) {
//// AddWarning|lineNumber|,||"Syntax Error in Open statement"
      await sub_AddWarning(  lineNumber,   "Syntax Error in Open statement");
//// Exit|Function
      return ConvertOpen;
//// End|If
   }
//// If|UCase$(parts(4))|<>||"AS"|Then
   if ((QB.func_UCase( QB.arrayValue(parts, [ 4]).value))  !=  "AS" ) {
//// AddWarning|lineNumber|,||"Syntax Error in Open statement"
      await sub_AddWarning(  lineNumber,   "Syntax Error in Open statement");
//// Exit|Function
      return ConvertOpen;
//// End|If
   }
//// filename|=||parts(1)
   filename = QB.arrayValue(parts, [ 1]).value;
//// mode|=||"QB."|+||UCase$(parts(3))
   mode = "QB."  + (QB.func_UCase( QB.arrayValue(parts, [ 3]).value));
//// handle|=||String.Replace(parts(5)|,||"#"|,||"")
   handle = (await String.func_Replace( QB.arrayValue(parts, [ 5]).value ,   "#" ,   ""));
//// ConvertOpen|=||filename|+||", "|+||mode|+||", "|+||handle
   ConvertOpen =  filename + ", "  +  mode + ", "  +  handle;
return ConvertOpen;
}
async function func_ConvertLine(args/*STRING*/,lineNumber/*INTEGER*/) {
if (QB.halted()) { return; }; lineNumber = Math.round(lineNumber); 
var ConvertLine = null;
/* implicit variables: */ 
//// Dim|argc|As|Integer
   var argc = 0;  /* INTEGER */ 
//// ReDim|parts(0)|As|String
   var parts = QB.initArray([{l:0,u: 0}], '');  /* STRING */ 
//// Dim|As|String|coord|,||lcolor|,||mode|,||style
   var coord = '';  /* STRING */ var lcolor = '';  /* STRING */ var mode = '';  /* STRING */ var style = '';  /* STRING */ 
//// coord|=||ConvertCoordParam(""|,||True|,||lineNumber)
   coord = (await func_ConvertCoordParam( "" ,    True,    lineNumber));
//// lcolor|=||"undefined"
   lcolor = "undefined";
//// mode|=||"undefined"
   mode = "undefined";
//// style|=||"undefined"
   style = "undefined";
//// argc|=||ListSplit(args|,||parts())
   argc = Math.round( (await func_ListSplit(  args,   parts)) );
//// If|argc|>=||1|Then
   if ( argc >=  1) {
//// coord|=||ConvertCoordParam(parts(1)|,||True|,||lineNumber)
      coord = (await func_ConvertCoordParam( QB.arrayValue(parts, [ 1]).value ,    True,    lineNumber));
//// End|If
   }
//// If|argc|>=||2|And|String.Trim(parts(2))|<>||""|Then
   if ( argc >=  2 & (await String.func_Trim( QB.arrayValue(parts, [ 2]).value))  !=  "" ) {
//// lcolor|=||ConvertExpression(parts(2)|,||lineNumber)
      lcolor = (await func_ConvertExpression( QB.arrayValue(parts, [ 2]).value ,    lineNumber));
//// End|If
   }
//// If|argc|>=||3|And|String.Trim(parts(3))|<>||""|Then
   if ( argc >=  3 & (await String.func_Trim( QB.arrayValue(parts, [ 3]).value))  !=  "" ) {
//// mode|=||"'"|+||UCase$(String.Trim(parts(3)))|+||"'"
      mode = "'"  + (QB.func_UCase( (await String.func_Trim( QB.arrayValue(parts, [ 3]).value))))  + "'";
//// End|If
   }
//// If|argc|>=||4|And|String.Trim(parts(4))|<>||""|Then
   if ( argc >=  4 & (await String.func_Trim( QB.arrayValue(parts, [ 4]).value))  !=  "" ) {
//// style|=||ConvertExpression(parts(4)|,||lineNumber)
      style = (await func_ConvertExpression( QB.arrayValue(parts, [ 4]).value ,    lineNumber));
//// End|If
   }
//// ConvertLine|=||coord|+||", "|+||lcolor|+||", "|+||mode|+||", "|+||style
   ConvertLine =  coord + ", "  +  lcolor + ", "  +  mode + ", "  +  style;
return ConvertLine;
}
async function func_ConvertPutImage(args/*STRING*/,lineNumber/*INTEGER*/) {
if (QB.halted()) { return; }; lineNumber = Math.round(lineNumber); 
var ConvertPutImage = null;
/* implicit variables: */ 
//// Dim|argc|As|Integer
   var argc = 0;  /* INTEGER */ 
//// ReDim|parts(0)|As|String
   var parts = QB.initArray([{l:0,u: 0}], '');  /* STRING */ 
//// Dim|As|String|startCoord|,||sourceImage|,||destImage|,||destCoord|,||doSmooth
   var startCoord = '';  /* STRING */ var sourceImage = '';  /* STRING */ var destImage = '';  /* STRING */ var destCoord = '';  /* STRING */ var doSmooth = '';  /* STRING */ 
//// startCoord|=||ConvertCoordParam(""|,||True|,||lineNumber)
   startCoord = (await func_ConvertCoordParam( "" ,    True,    lineNumber));
//// destCoord|=||ConvertCoordParam(""|,||True|,||lineNumber)
   destCoord = (await func_ConvertCoordParam( "" ,    True,    lineNumber));
//// sourceImage|=||"undefined"
   sourceImage = "undefined";
//// destImage|=||"undefined"
   destImage = "undefined";
//// doSmooth|=||"false"
   doSmooth = "false";
//// If|String.EndsWith(String.Trim(UCase$(args))|,||"_SMOOTH")|Or|String.EndsWith(String.Trim(UCase$(args))|,||"SMOOTH")|Then
   if ((await String.func_EndsWith( (await String.func_Trim( (QB.func_UCase(  args)))) ,   "_SMOOTH"))  | (await String.func_EndsWith( (await String.func_Trim( (QB.func_UCase(  args)))) ,   "SMOOTH")) ) {
//// doSmooth|=||"true"
      doSmooth = "true";
//// args|=||Left$(String.Trim(args)|,||Len(String.Trim(args))|-||7)
      args = (QB.func_Left( (await String.func_Trim(  args)) ,   (QB.func_Len( (await String.func_Trim(  args))))  -  7));
//// End|If
   }
//// argc|=||ListSplit(args|,||parts())
   argc = Math.round( (await func_ListSplit(  args,   parts)) );
//// If|argc|>=||1|Then
   if ( argc >=  1) {
//// startCoord|=||ConvertCoordParam(parts(1)|,||True|,||lineNumber)
      startCoord = (await func_ConvertCoordParam( QB.arrayValue(parts, [ 1]).value ,    True,    lineNumber));
//// End|If
   }
//// If|argc|>=||2|Then
   if ( argc >=  2) {
//// sourceImage|=||ConvertExpression(parts(2)|,||lineNumber)
      sourceImage = (await func_ConvertExpression( QB.arrayValue(parts, [ 2]).value ,    lineNumber));
//// End|If
   }
//// If|argc|>=||3|Then
   if ( argc >=  3) {
//// If|String.Trim(parts(3))|<>||""|Then
      if ((await String.func_Trim( QB.arrayValue(parts, [ 3]).value))  !=  "" ) {
//// destImage|=||ConvertExpression(parts(3)|,||lineNumber)
         destImage = (await func_ConvertExpression( QB.arrayValue(parts, [ 3]).value ,    lineNumber));
//// End|If
      }
//// End|If
   }
//// If|argc|>=||4|Then
   if ( argc >=  4) {
//// destCoord|=||ConvertCoordParam(parts(4)|,||True|,||lineNumber)
      destCoord = (await func_ConvertCoordParam( QB.arrayValue(parts, [ 4]).value ,    True,    lineNumber));
//// End|If
   }
//// If|argc|>=||5|Then
   if ( argc >=  5) {
//// If|String.Trim(UCase$(parts(5)))|=||"_SMOOTH"|Or|String.Trim(UCase$(parts(5)))|=||"SMOOTH"|Then
      if ((await String.func_Trim( (QB.func_UCase( QB.arrayValue(parts, [ 5]).value))))  ==  "_SMOOTH"  | (await String.func_Trim( (QB.func_UCase( QB.arrayValue(parts, [ 5]).value))))  ==  "SMOOTH" ) {
//// doSmooth|=||"true"
         doSmooth = "true";
//// End|If
      }
//// End|If
   }
//// ConvertPutImage|=||startCoord|+||", "|+||sourceImage|+||", "|+||destImage|+||", "|+||destCoord|+||", "|+||doSmooth
   ConvertPutImage =  startCoord + ", "  +  sourceImage + ", "  +  destImage + ", "  +  destCoord + ", "  +  doSmooth;
return ConvertPutImage;
}
async function func_ConvertWindow(args/*STRING*/,lineNumber/*INTEGER*/) {
if (QB.halted()) { return; }; lineNumber = Math.round(lineNumber); 
var ConvertWindow = null;
/* implicit variables: */ 
//// Dim|As|String|invertFlag
   var invertFlag = '';  /* STRING */ 
//// Dim|firstParam|As|String
   var firstParam = '';  /* STRING */ 
//// Dim|theRest|As|String
   var theRest = '';  /* STRING */ 
//// Dim|idx|As|Integer
   var idx = 0;  /* INTEGER */ 
//// Dim|sstep|As|String
   var sstep = '';  /* STRING */ 
//// Dim|estep|As|String
   var estep = '';  /* STRING */ 
//// invertFlag|=||"false"
   invertFlag = "false";
//// Dim|kwd|As|String
   var kwd = '';  /* STRING */ 
//// kwd|=||"SCREEN"
   kwd = "SCREEN";
//// If|(UCase$(Left$(args|,||Len(kwd)))|=||kwd)|Then
   if (((QB.func_UCase( (QB.func_Left(  args,   (QB.func_Len(  kwd))))))  ==   kwd) ) {
//// args|=||Right$(args|,||Len(args)|-||Len(kwd))
      args = (QB.func_Right(  args,   (QB.func_Len(  args))  - (QB.func_Len(  kwd))));
//// invertFlag|=||"true"
      invertFlag = "true";
//// End|If
   }
//// args|=||String.Trim(args)
   args = (await String.func_Trim(  args));
//// sstep|=||"false"
   sstep = "false";
//// estep|=||"false"
   estep = "false";
//// idx|=||FindParamChar(args|,||",")
   idx = Math.round( (await func_FindParamChar(  args,   ",")) );
//// If|idx|=||-|1|Then
   if ( idx ==   - 1) {
//// firstParam|=||args
      firstParam =  args;
//// theRest|=||""
      theRest = "";
//// Else
   } else {
//// firstParam|=||Left$(args|,||idx|-||1)
      firstParam = (QB.func_Left(  args,    idx -  1));
//// theRest|=||Right$(args|,||Len(args)|-||idx)
      theRest = (QB.func_Right(  args,   (QB.func_Len(  args))  -  idx));
//// End|If
   }
//// idx|=||FindParamChar(firstParam|,||"-")
   idx = Math.round( (await func_FindParamChar(  firstParam,   "-")) );
//// Dim|startCord|As|String
   var startCord = '';  /* STRING */ 
//// Dim|endCord|As|String
   var endCord = '';  /* STRING */ 
//// If|idx|=||-|1|Then
   if ( idx ==   - 1) {
//// endCord|=||firstParam
      endCord =  firstParam;
//// Else
   } else {
//// startCord|=||Left$(firstParam|,||idx|-||1)
      startCord = (QB.func_Left(  firstParam,    idx -  1));
//// endCord|=||Right$(firstParam|,||Len(firstParam)|-||idx)
      endCord = (QB.func_Right(  firstParam,   (QB.func_Len(  firstParam))  -  idx));
//// End|If
   }
//// idx|=||InStr(startCord|,||"(")
   idx = Math.round( (QB.func_InStr(  startCord,   "(")) );
//// startCord|=||Right$(startCord|,||Len(startCord)|-||idx)
   startCord = (QB.func_Right(  startCord,   (QB.func_Len(  startCord))  -  idx));
//// idx|=||_InStrRev(startCord|,||")")
   idx = Math.round( (QB.func__InStrRev(  startCord,   ")")) );
//// startCord|=||Left$(startCord|,||idx|-||1)
   startCord = (QB.func_Left(  startCord,    idx -  1));
//// startCord|=||ConvertExpression(startCord|,||lineNumber)
   startCord = (await func_ConvertExpression(  startCord,    lineNumber));
//// If|(String.Trim(startCord)|=||"")|Then
   if (((await String.func_Trim(  startCord))  ==  "") ) {
//// startCord|=||"undefined, undefined"
      startCord = "undefined, undefined";
//// End|If
   }
//// idx|=||InStr(endCord|,||"(")
   idx = Math.round( (QB.func_InStr(  endCord,   "(")) );
//// endCord|=||Right$(endCord|,||Len(endCord)|-||idx)
   endCord = (QB.func_Right(  endCord,   (QB.func_Len(  endCord))  -  idx));
//// idx|=||_InStrRev(endCord|,||")")
   idx = Math.round( (QB.func__InStrRev(  endCord,   ")")) );
//// endCord|=||Left$(endCord|,||idx|-||1)
   endCord = (QB.func_Left(  endCord,    idx -  1));
//// endCord|=||ConvertExpression(endCord|,||lineNumber)
   endCord = (await func_ConvertExpression(  endCord,    lineNumber));
//// ConvertWindow|=||invertFlag|+||", "|+||startCord|+||", "|+||endCord
   ConvertWindow =  invertFlag + ", "  +  startCord + ", "  +  endCord;
return ConvertWindow;
}
async function func_ConvertCls(args/*STRING*/,lineNumber/*INTEGER*/) {
if (QB.halted()) { return; }; lineNumber = Math.round(lineNumber); 
var ConvertCls = null;
/* implicit variables: */ 
//// Dim|argc|As|Integer
   var argc = 0;  /* INTEGER */ 
//// ReDim|parts(0)|As|String
   var parts = QB.initArray([{l:0,u: 0}], '');  /* STRING */ 
//// argc|=||ListSplit(args|,||parts())
   argc = Math.round( (await func_ListSplit(  args,   parts)) );
//// Dim|As|String|method|,||bgcolor
   var method = '';  /* STRING */ var bgcolor = '';  /* STRING */ 
//// method|=||"undefined"
   method = "undefined";
//// bgcolor|=||"undefined"
   bgcolor = "undefined";
//// If|argc|>=||1|Then
   if ( argc >=  1) {
//// If|String.Trim(parts(1))|<>||""|Then
      if ((await String.func_Trim( QB.arrayValue(parts, [ 1]).value))  !=  "" ) {
//// method|=||ConvertExpression(parts(1)|,||lineNumber)
         method = (await func_ConvertExpression( QB.arrayValue(parts, [ 1]).value ,    lineNumber));
//// End|If
      }
//// End|If
   }
//// If|argc|>=||2|Then
   if ( argc >=  2) {
//// bgcolor|=||ConvertExpression(parts(2)|,||lineNumber)
      bgcolor = (await func_ConvertExpression( QB.arrayValue(parts, [ 2]).value ,    lineNumber));
//// End|If
   }
//// ConvertCls$|=||method|+||", "|+||bgcolor
   ConvertCls =  method + ", "  +  bgcolor;
return ConvertCls;
}
async function func_ConvertSubMid(m/*METHOD*/,args/*STRING*/,lineNumber/*INTEGER*/) {
if (QB.halted()) { return; }; lineNumber = Math.round(lineNumber); 
var ConvertSubMid = null;
/* implicit variables: */ 
//// Dim|js|As|String
   var js = '';  /* STRING */ 
//// Dim|midArgs(0)|As|String
   var midArgs = QB.initArray([{l:0,u: 0}], '');  /* STRING */ 
//// Dim|idx|As|Integer
   var idx = 0;  /* INTEGER */ 
//// idx|=||InStr(args|,||"(")
   idx = Math.round( (QB.func_InStr(  args,   "(")) );
//// args|=||Right$(args|,||Len(args)|-||idx)
   args = (QB.func_Right(  args,   (QB.func_Len(  args))  -  idx));
//// idx|=||_InStrRev(args|,||")")
   idx = Math.round( (QB.func__InStrRev(  args,   ")")) );
//// args|=||Left$(args|,||idx|-|1)|+||Right$(args|,||Len(args)|-||idx)
   args = (QB.func_Left(  args,    idx - 1))  + (QB.func_Right(  args,   (QB.func_Len(  args))  -  idx));
//// args|=||String.Replace(args|,||"="|,||",")
   args = (await String.func_Replace(  args,   "=" ,   ","));
//// Dim|argc|As|Integer
   var argc = 0;  /* INTEGER */ 
//// argc|=||ListSplit(args|,||midArgs())
   argc = Math.round( (await func_ListSplit(  args,   midArgs)) );
//// Dim|var1|As|String
   var var1 = '';  /* STRING */ 
//// Dim|var2|As|String
   var var2 = '';  /* STRING */ 
//// Dim|startPosition|As|String
   var startPosition = '';  /* STRING */ 
//// Dim|length|As|String
   var length = '';  /* STRING */ 
//// If|argc|=||4|Then
   if ( argc ==   4) {
//// var1|=||ConvertExpression(midArgs(1)|,||lineNumber)
      var1 = (await func_ConvertExpression( QB.arrayValue(midArgs, [ 1]).value ,    lineNumber));
//// startPosition|=||ConvertExpression(midArgs(2)|,||lineNumber)
      startPosition = (await func_ConvertExpression( QB.arrayValue(midArgs, [ 2]).value ,    lineNumber));
//// length|=||ConvertExpression(midArgs(3)|,||lineNumber)
      length = (await func_ConvertExpression( QB.arrayValue(midArgs, [ 3]).value ,    lineNumber));
//// var2|=||ConvertExpression(midArgs(4)|,||lineNumber)
      var2 = (await func_ConvertExpression( QB.arrayValue(midArgs, [ 4]).value ,    lineNumber));
//// ElseIf|argc|=||3|Then
   } else if ( argc ==   3) {
//// var1|=||ConvertExpression(midArgs(1)|,||lineNumber)
      var1 = (await func_ConvertExpression( QB.arrayValue(midArgs, [ 1]).value ,    lineNumber));
//// startPosition|=||ConvertExpression(midArgs(2)|,||lineNumber)
      startPosition = (await func_ConvertExpression( QB.arrayValue(midArgs, [ 2]).value ,    lineNumber));
//// length|=||"undefined"
      length = "undefined";
//// var2|=||ConvertExpression(midArgs(3)|,||lineNumber)
      var2 = (await func_ConvertExpression( QB.arrayValue(midArgs, [ 3]).value ,    lineNumber));
//// Else
   } else {
//// AddError|lineNumber|,||"Syntax error; expected MID$(var1$, start%[, length%]) = var2$"
      await sub_AddError(  lineNumber,   "Syntax error; expected MID$(var1$, start%[, length%]) = var2$");
//// Exit|Function
      return ConvertSubMid;
//// End|If
   }
//// js|=||var1|+||" = "|+||CallMethod(m)|+||"("|+||var1|+||","|+||startPosition|+||","|+||length|+||","|+||var2|+||"); "
   js =  var1 + " = "  + (await func_CallMethod(  m))  + "("  +  var1 + ","  +  startPosition + ","  +  length + ","  +  var2 + "); ";
//// ConvertSubMid|=||js
   ConvertSubMid =  js;
return ConvertSubMid;
}
async function func_ConvertSubName(args/*STRING*/,lineNumber/*INTEGER*/) {
if (QB.halted()) { return; }; lineNumber = Math.round(lineNumber); 
var ConvertSubName = null;
/* implicit variables: */ 
//// Dim|argc|As|Integer
   var argc = 0;  /* INTEGER */ 
//// ReDim|parts(0)|As|String
   var parts = QB.initArray([{l:0,u: 0}], '');  /* STRING */ 
//// Dim|asIndex|As|Integer
   var asIndex = 0;  /* INTEGER */ 
//// argc|=||SLSplit2(args|,||parts())
   argc = Math.round( (await func_SLSplit2(  args,   parts)) );
//// Dim|i|As|Integer
   var i = 0;  /* INTEGER */ 
//// For|i|=||1|To|argc
   var ___v0000000064 = 0; ___l0000000063: for ( i=  1; (1 > 0) ? ( i <=  argc) : ( i >=  argc);  i+=1) { if (QB.halted()) { return; } ___v0000000064++;   if (___v0000000064 % 100 == 0) { await QB.autoLimit(); }
//// If|UCase$(parts(i))|=||"AS"|Then
      if ((QB.func_UCase( QB.arrayValue(parts, [ i]).value))  ==  "AS" ) {
//// asIndex|=||i
         asIndex = Math.round(  i );
//// End|If
      }
//// Next|i
   } 
//// If|asIndex|=||0|Or|asIndex|=||argc|Then
   if ( asIndex ==   0 |  asIndex ==   argc) {
//// AddWarning|lineNumber|,||"Syntax Error"
      await sub_AddWarning(  lineNumber,   "Syntax Error");
//// ConvertSubName$|=||"undefined, undefined"
      ConvertSubName = "undefined, undefined";
//// Else
   } else {
//// Dim|As|String|oldname|,||newname
      var oldname = '';  /* STRING */ var newname = '';  /* STRING */ 
//// oldname|=||Join(parts()|,||1|,||asIndex|-||1|,||" ")
      oldname = (await func_Join( parts ,    1,    asIndex -  1,   " "));
//// newname|=||Join(parts()|,||asIndex|+||1|,||-|1|,||" ")
      newname = (await func_Join( parts ,    asIndex +  1,    - 1,   " "));
//// ConvertSubName$|=||ConvertExpression(oldname|,||lineNumber)|+||", "|+||ConvertExpression(newname|,||lineNumber)
      ConvertSubName = (await func_ConvertExpression(  oldname,    lineNumber))  + ", "  + (await func_ConvertExpression(  newname,    lineNumber));
//// End|If
   }
return ConvertSubName;
}
async function func_ConvertRandomize(m/*METHOD*/,args/*STRING*/,lineNumber/*INTEGER*/) {
if (QB.halted()) { return; }; lineNumber = Math.round(lineNumber); 
var ConvertRandomize = null;
/* implicit variables: */ 
//// Dim|uusing|As|String
   var uusing = '';  /* STRING */ 
//// Dim|theseed|As|String
   var theseed = '';  /* STRING */ 
//// uusing|=||"false"
   uusing = "false";
//// theseed|=||args
   theseed =  args;
//// If|String.Trim(args)|=||""|Then
   if ((await String.func_Trim(  args))  ==  "" ) {
//// theseed|=||"undefined"
      theseed = "undefined";
//// Else
   } else {
//// If|(UCase$(String.Trim(Left$(args|,||5)))|=||"USING")|Then
      if (((QB.func_UCase( (await String.func_Trim( (QB.func_Left(  args,    5))))))  ==  "USING") ) {
//// uusing|=||"true"
         uusing = "true";
//// theseed|=||String.Trim(Right$(args|,||Len(args)|-||5))
         theseed = (await String.func_Trim( (QB.func_Right(  args,   (QB.func_Len(  args))  -  5))));
//// End|If
      }
//// theseed|=||ConvertExpression(theseed|,||lineNumber)
      theseed = (await func_ConvertExpression(  theseed,    lineNumber));
//// End|If
   }
//// ConvertRandomize|=||CallMethod(m)|+||"("|+||uusing|+||", "|+||theseed|+||")"
   ConvertRandomize = (await func_CallMethod(  m))  + "("  +  uusing + ", "  +  theseed + ")";
return ConvertRandomize;
}
async function func_ConvertRead(m/*METHOD*/,args/*STRING*/,lineNumber/*INTEGER*/) {
if (QB.halted()) { return; }; lineNumber = Math.round(lineNumber); 
var ConvertRead = null;
/* implicit variables: */ 
//// Dim|js|As|String
   var js = '';  /* STRING */ 
//// Dim|vname|As|String
   var vname = '';  /* STRING */ 
//// Dim|pcount|As|Integer
   var pcount = 0;  /* INTEGER */ 
//// ReDim|parts(0)|As|String
   var parts = QB.initArray([{l:0,u: 0}], '');  /* STRING */ 
//// ReDim|vars(0)|As|String
   var vars = QB.initArray([{l:0,u: 0}], '');  /* STRING */ 
//// Dim|vcount|As|Integer
   var vcount = 0;  /* INTEGER */ 
//// Dim|p|As|String
   var p = '';  /* STRING */ 
//// pcount|=||ListSplit(args|,||parts())
   pcount = Math.round( (await func_ListSplit(  args,   parts)) );
//// Dim|i|As|Integer
   var i = 0;  /* INTEGER */ 
//// For|i|=||1|To|pcount
   var ___v0000000066 = 0; ___l0000000065: for ( i=  1; (1 > 0) ? ( i <=  pcount) : ( i >=  pcount);  i+=1) { if (QB.halted()) { return; } ___v0000000066++;   if (___v0000000066 % 100 == 0) { await QB.autoLimit(); }
//// p|=||String.Trim(parts(i))
      p = (await String.func_Trim( QB.arrayValue(parts, [ i]).value));
//// vcount|=||UBound(vars)|+||1
      vcount = Math.round( (QB.func_UBound(  vars))  +  1 );
//// ReDim|_Preserve|As|String|vars(vcount)
      QB.resizeArray(vars, [{l:0,u: vcount}], '', true);  /* STRING */ 
//// vars(vcount)|=||p
      QB.arrayValue(vars, [ vcount]).value =  p;
//// Next|i
   } 
//// vname|=||GenJSVar
   vname = await func_GenJSVar();
//// js|=||"var "|+||vname|+||" = new Array("|+||Str$(UBound(vars))|+||"); "
   js = "var "  +  vname + " = new Array("  + (QB.func_Str( (QB.func_UBound(  vars))))  + "); ";
//// js|=||js|+||CallMethod(m)|+||"("|+||vname|+||"); "
   js =  js + (await func_CallMethod(  m))  + "("  +  vname + "); ";
//// For|i|=||1|To|UBound(vars)
   var ___v0000000068 = 0; ___l0000000067: for ( i=  1; (1 > 0) ? ( i <= (QB.func_UBound(  vars))) : ( i >= (QB.func_UBound(  vars)));  i+=1) { if (QB.halted()) { return; } ___v0000000068++;   if (___v0000000068 % 100 == 0) { await QB.autoLimit(); }
//// js|=||js|+||ConvertExpression(vars(i)|,||lineNumber)|+||" = "|+||vname|+||"["|+||Str$(i|-||1)|+||"]; "
      js =  js + (await func_ConvertExpression( QB.arrayValue(vars, [ i]).value ,    lineNumber))  + " = "  +  vname + "["  + (QB.func_Str(  i -  1))  + "]; ";
//// Next|i
   } 
//// ConvertRead$|=||js
   ConvertRead =  js;
return ConvertRead;
}
async function func_ConvertCoordParam(param/*STRING*/,hasEndCoord/*INTEGER*/,lineNumber/*INTEGER*/) {
if (QB.halted()) { return; }; hasEndCoord = Math.round(hasEndCoord); lineNumber = Math.round(lineNumber); 
var ConvertCoordParam = null;
/* implicit variables: */ 
//// If|String.Trim(param)|=||""|Then
   if ((await String.func_Trim(  param))  ==  "" ) {
//// If|hasEndCoord|Then
      if ( hasEndCoord) {
//// ConvertCoordParam|=||"false, undefined, undefined, false, undefined, undefined"
         ConvertCoordParam = "false, undefined, undefined, false, undefined, undefined";
//// Else
      } else {
//// ConvertCoordParam|=||"false, undefined, undefined"
         ConvertCoordParam = "false, undefined, undefined";
//// End|If
      }
//// Else
   } else {
//// Dim|As|String|js|,||startCoord|,||endCoord|,||sstep|,||estep
      var js = '';  /* STRING */ var startCoord = '';  /* STRING */ var endCoord = '';  /* STRING */ var sstep = '';  /* STRING */ var estep = '';  /* STRING */ 
//// Dim|As|Integer|idx
      var idx = 0;  /* INTEGER */ 
//// sstep|=||"false"
      sstep = "false";
//// estep|=||"false"
      estep = "false";
//// idx|=||FindParamChar(param|,||"-")
      idx = Math.round( (await func_FindParamChar(  param,   "-")) );
//// If|idx|=||-|1|Then
      if ( idx ==   - 1) {
//// startCoord|=||param
         startCoord =  param;
//// endCoord|=||""
         endCoord = "";
//// Else
      } else {
//// startCoord|=||Left$(param|,||idx|-||1)
         startCoord = (QB.func_Left(  param,    idx -  1));
//// endCoord|=||Right$(param|,||Len(param)|-||idx)
         endCoord = (QB.func_Right(  param,   (QB.func_Len(  param))  -  idx));
//// End|If
      }
//// If|UCase$(Left$(String.Trim(startCoord)|,||4))|=||"STEP"|Then
      if ((QB.func_UCase( (QB.func_Left( (await String.func_Trim(  startCoord)) ,    4))))  ==  "STEP" ) {
//// sstep|=||"true"
         sstep = "true";
//// End|If
      }
//// If|UCase$(Left$(String.Trim(endCoord)|,||4))|=||"STEP"|Then
      if ((QB.func_UCase( (QB.func_Left( (await String.func_Trim(  endCoord)) ,    4))))  ==  "STEP" ) {
//// estep|=||"true"
         estep = "true";
//// End|If
      }
//// idx|=||InStr(startCoord|,||"(")
      idx = Math.round( (QB.func_InStr(  startCoord,   "(")) );
//// startCoord|=||Right$(startCoord|,||Len(startCoord)|-||idx)
      startCoord = (QB.func_Right(  startCoord,   (QB.func_Len(  startCoord))  -  idx));
//// idx|=||_InStrRev(startCoord|,||")")
      idx = Math.round( (QB.func__InStrRev(  startCoord,   ")")) );
//// startCoord|=||Left$(startCoord|,||idx|-||1)
      startCoord = (QB.func_Left(  startCoord,    idx -  1));
//// startCoord|=||ConvertExpression(startCoord|,||lineNumber)
      startCoord = (await func_ConvertExpression(  startCoord,    lineNumber));
//// If|(String.Trim(startCoord)|=||"")|Then
      if (((await String.func_Trim(  startCoord))  ==  "") ) {
//// startCoord|=||"undefined, undefined"
         startCoord = "undefined, undefined";
//// End|If
      }
//// If|hasEndCoord|Then
      if ( hasEndCoord) {
//// idx|=||InStr(endCoord|,||"(")
         idx = Math.round( (QB.func_InStr(  endCoord,   "(")) );
//// endCoord|=||Right$(endCoord|,||Len(endCoord)|-||idx)
         endCoord = (QB.func_Right(  endCoord,   (QB.func_Len(  endCoord))  -  idx));
//// idx|=||_InStrRev(endCoord|,||")")
         idx = Math.round( (QB.func__InStrRev(  endCoord,   ")")) );
//// endCoord|=||Left$(endCoord|,||idx|-||1)
         endCoord = (QB.func_Left(  endCoord,    idx -  1));
//// endCoord|=||ConvertExpression(endCoord|,||lineNumber)
         endCoord = (await func_ConvertExpression(  endCoord,    lineNumber));
//// If|(String.Trim(endCoord)|=||"")|Then
         if (((await String.func_Trim(  endCoord))  ==  "") ) {
//// endCoord|=||"undefined, undefined"
            endCoord = "undefined, undefined";
//// End|If
         }
//// ConvertCoordParam$|=||sstep|+||", "|+||startCoord|+||", "|+||estep|+||", "|+||endCoord
         ConvertCoordParam =  sstep + ", "  +  startCoord + ", "  +  estep + ", "  +  endCoord;
//// Else
      } else {
//// ConvertCoordParam$|=||sstep|+||", "|+||startCoord
         ConvertCoordParam =  sstep + ", "  +  startCoord;
//// End|If
      }
//// End|If
   }
return ConvertCoordParam;
}
async function func_ConvertPSet(args/*STRING*/,lineNumber/*INTEGER*/) {
if (QB.halted()) { return; }; lineNumber = Math.round(lineNumber); 
var ConvertPSet = null;
/* implicit variables: */ 
//// Dim|firstParam|As|String
   var firstParam = '';  /* STRING */ 
//// Dim|theRest|As|String
   var theRest = '';  /* STRING */ 
//// Dim|idx|As|Integer
   var idx = 0;  /* INTEGER */ 
//// Dim|sstep|As|String
   var sstep = '';  /* STRING */ 
//// sstep|=||"false"
   sstep = "false";
//// idx|=||FindParamChar(args|,||",")
   idx = Math.round( (await func_FindParamChar(  args,   ",")) );
//// If|idx|=||-|1|Then
   if ( idx ==   - 1) {
//// firstParam|=||args
      firstParam =  args;
//// theRest|=||""
      theRest = "";
//// Else
   } else {
//// firstParam|=||Left$(args|,||idx|-||1)
      firstParam = (QB.func_Left(  args,    idx -  1));
//// theRest|=||Right$(args|,||Len(args)|-||idx)
      theRest = (QB.func_Right(  args,   (QB.func_Len(  args))  -  idx));
//// End|If
   }
//// If|UCase$(String.Trim(Left$(firstParam|,||4)))|=||"STEP"|Then
   if ((QB.func_UCase( (await String.func_Trim( (QB.func_Left(  firstParam,    4))))))  ==  "STEP" ) {
//// sstep|=||"true"
      sstep = "true";
//// End|If
   }
//// idx|=||InStr(firstParam|,||"(")
   idx = Math.round( (QB.func_InStr(  firstParam,   "(")) );
//// firstParam|=||Right$(firstParam|,||Len(firstParam)|-||idx)
   firstParam = (QB.func_Right(  firstParam,   (QB.func_Len(  firstParam))  -  idx));
//// idx|=||_InStrRev(firstParam|,||")")
   idx = Math.round( (QB.func__InStrRev(  firstParam,   ")")) );
//// firstParam|=||Left$(firstParam|,||idx|-||1)
   firstParam = (QB.func_Left(  firstParam,    idx -  1));
//// firstParam|=||ConvertExpression(firstParam|,||lineNumber)
   firstParam = (await func_ConvertExpression(  firstParam,    lineNumber));
//// If|(String.Trim(firstParam)|=||"")|Then
   if (((await String.func_Trim(  firstParam))  ==  "") ) {
//// firstParam|=||"undefined, undefined"
      firstParam = "undefined, undefined";
//// End|If
   }
//// theRest|=||ConvertExpression(theRest|,||lineNumber)
   theRest = (await func_ConvertExpression(  theRest,    lineNumber));
//// ConvertPSet|=||sstep|+||", "|+||firstParam|+||", "|+||theRest
   ConvertPSet =  sstep + ", "  +  firstParam + ", "  +  theRest;
return ConvertPSet;
}
async function func_ConvertPrint(m/*METHOD*/,args/*STRING*/,lineNumber/*INTEGER*/) {
if (QB.halted()) { return; }; lineNumber = Math.round(lineNumber); 
var ConvertPrint = null;
/* implicit variables: */ 
//// Dim|fh|As|String
   var fh = '';  /* STRING */ 
//// Dim|pcount|As|Integer
   var pcount = 0;  /* INTEGER */ 
//// Dim|startIdx|As|Integer
   var startIdx = 0;  /* INTEGER */ 
//// Dim|parts(0)|As|String
   var parts = QB.initArray([{l:0,u: 0}], '');  /* STRING */ 
//// pcount|=||PrintSplit(args|,||parts())
   pcount = Math.round( (await func_PrintSplit(  args,   parts)) );
//// startIdx|=||1
   startIdx = Math.round(  1 );
//// m.jsname|=||"QB.sub_Print"
   m.jsname = "QB.sub_Print";
//// If|pcount|>|0|Then
   if ( pcount > 0) {
//// If|String.StartsWith(String.Trim(parts(1))|,||"#")|Then
      if ((await String.func_StartsWith( (await String.func_Trim( QB.arrayValue(parts, [ 1]).value)) ,   "#")) ) {
//// fh|=||String.Replace(String.Trim(parts(1))|,||"#"|,||"")
         fh = (await String.func_Replace( (await String.func_Trim( QB.arrayValue(parts, [ 1]).value)) ,   "#" ,   ""));
//// m.jsname|=||"QB.sub_PrintToFile"
         m.jsname = "QB.sub_PrintToFile";
//// startIdx|=||3
         startIdx = Math.round(  3 );
//// If|String.Trim(parts(2))|<>||","|Then
         if ((await String.func_Trim( QB.arrayValue(parts, [ 2]).value))  !=  "," ) {
//// AddWarning|lineNumber|,||"Syntax error, missing expected ','"
            await sub_AddWarning(  lineNumber,   "Syntax error, missing expected ','");
//// startIdx|=||2
            startIdx = Math.round(  2 );
//// End|If
         }
//// End|If
      }
//// End|If
   }
//// Dim|js|As|String
   var js = '';  /* STRING */ 
//// js|=||CallMethod(m)|+||"("
   js = (await func_CallMethod(  m))  + "(";
//// If|fh|<>||""|Then
   if ( fh !=  "" ) {
//// js|=||js|+||fh|+||", "
      js =  js +  fh + ", ";
//// End|If
   }
//// js|=||js|+||"["
   js =  js + "[";
//// Dim|As|Integer|i|,||usingMode
   var i = 0;  /* INTEGER */ var usingMode = 0;  /* INTEGER */ 
//// For|i|=||startIdx|To|pcount
   var ___v000000006A = 0; ___l0000000069: for ( i=  startIdx; (1 > 0) ? ( i <=  pcount) : ( i >=  pcount);  i+=1) { if (QB.halted()) { return; } ___v000000006A++;   if (___v000000006A % 100 == 0) { await QB.autoLimit(); }
//// If|i|>|startIdx|AndAlso|Not|usingMode|Then
      if ( i > startIdx && ~ usingMode) {
//// js|=||js|+||","
         js =  js + ",";
//// End|If
      }
//// If|UCase$(parts(i))|=||"USING"|Then
      if ((QB.func_UCase( QB.arrayValue(parts, [ i]).value))  ==  "USING" ) {
//// usingMode|=||True
         usingMode = Math.round(  True );
//// js|=||js|+||" QB.formatUsing("
         js =  js + " QB.formatUsing(";
//// Continue
         continue;
//// End|If
      }
//// If|parts(i)|=||","|Then
      if (QB.arrayValue(parts, [ i]).value  ==  "," ) {
//// If|usingMode|Then
         if ( usingMode) {
//// If|i|=||UBound(parts)|Then
            if ( i ==  (QB.func_UBound(  parts)) ) {
//// usingMode|=||False
               usingMode = Math.round(  False );
//// js|=||js|+||"), QB.COLUMN_ADVANCE, QB.PREVENT_NEWLINE"
               js =  js + "), QB.COLUMN_ADVANCE, QB.PREVENT_NEWLINE";
//// Else
            } else {
//// js|=||js|+||","
               js =  js + ",";
//// End|If
            }
//// Else
         } else {
//// js|=||js|+||"QB.COLUMN_ADVANCE"
            js =  js + "QB.COLUMN_ADVANCE";
//// End|If
         }
//// ElseIf|parts(i)|=||";"|Then
      } else if (QB.arrayValue(parts, [ i]).value  ==  ";" ) {
//// If|usingMode|Then
         if ( usingMode) {
//// If|i|=||UBound(parts)|Then
            if ( i ==  (QB.func_UBound(  parts)) ) {
//// usingMode|=||False
               usingMode = Math.round(  False );
//// js|=||js|+||"), QB.PREVENT_NEWLINE"
               js =  js + "), QB.PREVENT_NEWLINE";
//// Else
            } else {
//// js|=||js|+||","
               js =  js + ",";
//// End|If
            }
//// Else
         } else {
//// js|=||js|+||"QB.PREVENT_NEWLINE"
            js =  js + "QB.PREVENT_NEWLINE";
//// End|If
         }
//// Else
      } else {
//// js|=||js|+||ConvertExpression(parts(i)|,||lineNumber)
         js =  js + (await func_ConvertExpression( QB.arrayValue(parts, [ i]).value ,    lineNumber));
//// End|If
      }
//// Next|i
   } 
//// If|usingMode|Then
   if ( usingMode) {
//// js|=||js|+||")"
      js =  js + ")";
//// End|If
   }
//// ConvertPrint|=||js|+||"]);"
   ConvertPrint =  js + "]);";
return ConvertPrint;
}
async function func_ConvertWrite(m/*METHOD*/,args/*STRING*/,lineNumber/*INTEGER*/) {
if (QB.halted()) { return; }; lineNumber = Math.round(lineNumber); 
var ConvertWrite = null;
/* implicit variables: */ 
//// Dim|fh|As|String
   var fh = '';  /* STRING */ 
//// Dim|pcount|As|Integer
   var pcount = 0;  /* INTEGER */ 
//// Dim|startIdx|As|Integer
   var startIdx = 0;  /* INTEGER */ 
//// Dim|parts(0)|As|String
   var parts = QB.initArray([{l:0,u: 0}], '');  /* STRING */ 
//// pcount|=||ListSplit(args|,||parts())
   pcount = Math.round( (await func_ListSplit(  args,   parts)) );
//// startIdx|=||1
   startIdx = Math.round(  1 );
//// m.jsname|=||"QB.sub_Write"
   m.jsname = "QB.sub_Write";
//// If|pcount|>|0|Then
   if ( pcount > 0) {
//// If|String.StartsWith(String.Trim(parts(1))|,||"#")|Then
      if ((await String.func_StartsWith( (await String.func_Trim( QB.arrayValue(parts, [ 1]).value)) ,   "#")) ) {
//// fh|=||String.Replace(String.Trim(parts(1))|,||"#"|,||"")
         fh = (await String.func_Replace( (await String.func_Trim( QB.arrayValue(parts, [ 1]).value)) ,   "#" ,   ""));
//// m.jsname|=||"QB.sub_WriteToFile"
         m.jsname = "QB.sub_WriteToFile";
//// startIdx|=||2
         startIdx = Math.round(  2 );
//// End|If
      }
//// End|If
   }
//// Dim|js|As|String
   var js = '';  /* STRING */ 
//// js|=||CallMethod(m)|+||"("
   js = (await func_CallMethod(  m))  + "(";
//// If|fh|<>||""|Then
   if ( fh !=  "" ) {
//// js|=||js|+||fh|+||", "
      js =  js +  fh + ", ";
//// End|If
   }
//// js|=||js|+||"["
   js =  js + "[";
//// Dim|i|As|Integer
   var i = 0;  /* INTEGER */ 
//// For|i|=||startIdx|To|pcount
   var ___v000000006C = 0; ___l000000006B: for ( i=  startIdx; (1 > 0) ? ( i <=  pcount) : ( i >=  pcount);  i+=1) { if (QB.halted()) { return; } ___v000000006C++;   if (___v000000006C % 100 == 0) { await QB.autoLimit(); }
//// If|i|>|startIdx|Then
      if ( i > startIdx) {
//// js|=||js|+||","
         js =  js + ",";
//// End|If
      }
//// Dim|t|As|String
      var t = '';  /* STRING */ 
//// t|=||"UNKNOWN"
      t = "UNKNOWN";
//// Dim|v|As|Variable
      var v = {type:'',name:'',jsname:'',isConst:0,isArray:0,arraySize:0,typeId:0};  /* VARIABLE */ 
//// Dim|isVar|As|Integer
      var isVar = 0;  /* INTEGER */ 
//// isVar|=||FindVariable(parts(i)|,||v|,||False)
      isVar = Math.round( (await func_FindVariable( QB.arrayValue(parts, [ i]).value ,    v,    False)) );
//// If|isVar|Then
      if ( isVar) {
//// t|=||v.type
         t =  v.type;
//// ElseIf|String.StartsWith(parts(i)|,||Chr$(34))|Then
      } else if ((await String.func_StartsWith( QB.arrayValue(parts, [ i]).value ,   (QB.func_Chr(  34)))) ) {
//// t|=||"STRING"
         t = "STRING";
//// End|If
      }
//// If|isVar|Then
      if ( isVar) {
//// js|=||js|+||"{ type:'"|+||t|+||"', value:"|+||String.Trim(ConvertExpression(parts(i)|,||lineNumber))|+||"}"
         js =  js + "{ type:'"  +  t + "', value:"  + (await String.func_Trim( (await func_ConvertExpression( QB.arrayValue(parts, [ i]).value ,    lineNumber))))  + "}";
//// Else
      } else {
//// js|=||js|+||"{ type:'"|+||t|+||"', value:'"|+||String.Replace(String.Trim(ConvertExpression(parts(i)|,||lineNumber))|,||"'"|,||"\\'")|+||"'}"
         js =  js + "{ type:'"  +  t + "', value:'"  + (await String.func_Replace( (await String.func_Trim( (await func_ConvertExpression( QB.arrayValue(parts, [ i]).value ,    lineNumber)))) ,   "'" ,   "\\'"))  + "'}";
//// End|If
      }
//// Next|i
   } 
//// ConvertWrite|=||js|+||"]);"
   ConvertWrite =  js + "]);";
return ConvertWrite;
}
async function func_ConvertPrintString(args/*STRING*/,lineNumber/*INTEGER*/) {
if (QB.halted()) { return; }; lineNumber = Math.round(lineNumber); 
var ConvertPrintString = null;
/* implicit variables: */ 
//// Dim|firstParam|As|String
   var firstParam = '';  /* STRING */ 
//// Dim|theRest|As|String
   var theRest = '';  /* STRING */ 
//// Dim|idx|As|Integer
   var idx = 0;  /* INTEGER */ 
//// idx|=||FindParamChar(args|,||",")
   idx = Math.round( (await func_FindParamChar(  args,   ",")) );
//// If|idx|=||-|1|Then
   if ( idx ==   - 1) {
//// firstParam|=||args
      firstParam =  args;
//// theRest|=||""
      theRest = "";
//// Else
   } else {
//// firstParam|=||Left$(args|,||idx|-||1)
      firstParam = (QB.func_Left(  args,    idx -  1));
//// theRest|=||Right$(args|,||Len(args)|-||idx)
      theRest = (QB.func_Right(  args,   (QB.func_Len(  args))  -  idx));
//// End|If
   }
//// idx|=||InStr(firstParam|,||"(")
   idx = Math.round( (QB.func_InStr(  firstParam,   "(")) );
//// firstParam|=||Right$(firstParam|,||Len(firstParam)|-||idx)
   firstParam = (QB.func_Right(  firstParam,   (QB.func_Len(  firstParam))  -  idx));
//// idx|=||_InStrRev(firstParam|,||")")
   idx = Math.round( (QB.func__InStrRev(  firstParam,   ")")) );
//// firstParam|=||Left$(firstParam|,||idx|-||1)
   firstParam = (QB.func_Left(  firstParam,    idx -  1));
//// ConvertPrintString|=||ConvertExpression(firstParam|,||lineNumber)|+||", "|+||ConvertExpression(theRest|,||lineNumber)
   ConvertPrintString = (await func_ConvertExpression(  firstParam,    lineNumber))  + ", "  + (await func_ConvertExpression(  theRest,    lineNumber));
return ConvertPrintString;
}
async function func_ConvertFileLineInput(m/*METHOD*/,args/*STRING*/,lineNumber/*INTEGER*/) {
if (QB.halted()) { return; }; lineNumber = Math.round(lineNumber); 
var ConvertFileLineInput = null;
/* implicit variables: */ 
//// Dim|js|As|String
   var js = '';  /* STRING */ 
//// Dim|fh|As|String
   var fh = '';  /* STRING */ 
//// Dim|vname|As|String
   var vname = '';  /* STRING */ 
//// Dim|retvar|As|String
   var retvar = '';  /* STRING */ 
//// Dim|pcount|As|Integer
   var pcount = 0;  /* INTEGER */ 
//// ReDim|parts(0)|As|String
   var parts = QB.initArray([{l:0,u: 0}], '');  /* STRING */ 
//// pcount|=||ListSplit(args|,||parts())
   pcount = Math.round( (await func_ListSplit(  args,   parts)) );
//// If|pcount|<>||2|Then
   if ( pcount !=   2) {
//// AddWarning|lineNumber|,||"Syntax error"
      await sub_AddWarning(  lineNumber,   "Syntax error");
//// ConvertFileLineInput|=||""
      ConvertFileLineInput = "";
//// Exit|Function
      return ConvertFileLineInput;
//// End|If
   }
//// fh|=||String.Replace(String.Trim(parts(1))|,||"#"|,||"")
   fh = (await String.func_Replace( (await String.func_Trim( QB.arrayValue(parts, [ 1]).value)) ,   "#" ,   ""));
//// retvar|=||String.Trim(parts(2))
   retvar = (await String.func_Trim( QB.arrayValue(parts, [ 2]).value));
//// vname|=||GenJSVar
   vname = await func_GenJSVar();
//// js|=||"var "|+||vname|+||" = new Array(1); "
   js = "var "  +  vname + " = new Array(1); ";
//// js|=||js|+||CallMethod(m)|+||"("|+||fh|+||", "|+||vname|+||"); "
   js =  js + (await func_CallMethod(  m))  + "("  +  fh + ", "  +  vname + "); ";
//// js|=||js|+||ConvertExpression(retvar|,||lineNumber)|+||" = "|+||vname|+||"[0]; "
   js =  js + (await func_ConvertExpression(  retvar,    lineNumber))  + " = "  +  vname + "[0]; ";
//// ConvertFileLineInput|=||js
   ConvertFileLineInput =  js;
return ConvertFileLineInput;
}
async function func_ConvertInput(m/*METHOD*/,args/*STRING*/,lineNumber/*INTEGER*/) {
if (QB.halted()) { return; }; lineNumber = Math.round(lineNumber); 
var ConvertInput = null;
/* implicit variables: */ 
//// Dim|js|As|String
   var js = '';  /* STRING */ 
//// Dim|vname|As|String
   var vname = '';  /* STRING */ 
//// Dim|pcount|As|Integer
   var pcount = 0;  /* INTEGER */ 
//// ReDim|parts(0)|As|String
   var parts = QB.initArray([{l:0,u: 0}], '');  /* STRING */ 
//// ReDim|vars(0)|As|String
   var vars = QB.initArray([{l:0,u: 0}], '');  /* STRING */ 
//// Dim|varIndex|As|Integer
   var varIndex = 0;  /* INTEGER */ 
//// varIndex|=||1
   varIndex = Math.round(  1 );
//// Dim|preventNewline|As|String
   var preventNewline = '';  /* STRING */ 
//// preventNewline|=||"false"
   preventNewline = "false";
//// Dim|addQuestionPrompt|As|String
   var addQuestionPrompt = '';  /* STRING */ 
//// addQuestionPrompt|=||"false"
   addQuestionPrompt = "false";
//// Dim|promptStr|As|String
   var promptStr = '';  /* STRING */ 
//// promptStr|=||"undefined"
   promptStr = "undefined";
//// Dim|vcount|As|Integer
   var vcount = 0;  /* INTEGER */ 
//// Dim|p|As|String
   var p = '';  /* STRING */ 
//// pcount|=||PrintSplit(args|,||parts())
   pcount = Math.round( (await func_PrintSplit(  args,   parts)) );
//// Dim|i|As|Integer
   var i = 0;  /* INTEGER */ 
//// For|i|=||1|To|pcount
   var ___v000000006E = 0; ___l000000006D: for ( i=  1; (1 > 0) ? ( i <=  pcount) : ( i >=  pcount);  i+=1) { if (QB.halted()) { return; } ___v000000006E++;   if (___v000000006E % 100 == 0) { await QB.autoLimit(); }
//// p|=||String.Trim(parts(i))
      p = (await String.func_Trim( QB.arrayValue(parts, [ i]).value));
//// If|p|=||";"|Then
      if ( p ==  ";" ) {
//// If|i|=||1|Then
         if ( i ==   1) {
//// preventNewline|=||"true"
            preventNewline = "true";
//// Else
         } else {
//// addQuestionPrompt|=||"true"
            addQuestionPrompt = "true";
//// End|If
         }
//// ElseIf|String.StartsWith(p|,||Chr$(34))|Then
      } else if ((await String.func_StartsWith(  p,   (QB.func_Chr(  34)))) ) {
//// promptStr|=||p
         promptStr =  p;
//// ElseIf|p|<>||","|Then
      } else if ( p !=  "," ) {
//// vcount|=||UBound(vars)|+||1
         vcount = Math.round( (QB.func_UBound(  vars))  +  1 );
//// ReDim|_Preserve|As|String|vars(vcount)
         QB.resizeArray(vars, [{l:0,u: vcount}], '', true);  /* STRING */ 
//// vars(vcount)|=||p
         QB.arrayValue(vars, [ vcount]).value =  p;
//// End|If
      }
//// Next|i
   } 
//// vname|=||GenJSVar
   vname = await func_GenJSVar();
//// js|=||"var "|+||vname|+||" = new Array("|+||Str$(UBound(vars))|+||"); "
   js = "var "  +  vname + " = new Array("  + (QB.func_Str( (QB.func_UBound(  vars))))  + "); ";
//// js|=||js|+||CallMethod(m)|+||"("|+||vname|+||", "|+||preventNewline|+||", "|+||addQuestionPrompt|+||", "|+||promptStr|+||"); "
   js =  js + (await func_CallMethod(  m))  + "("  +  vname + ", "  +  preventNewline + ", "  +  addQuestionPrompt + ", "  +  promptStr + "); ";
//// For|i|=||1|To|UBound(vars)
   var ___v0000000070 = 0; ___l000000006F: for ( i=  1; (1 > 0) ? ( i <= (QB.func_UBound(  vars))) : ( i >= (QB.func_UBound(  vars)));  i+=1) { if (QB.halted()) { return; } ___v0000000070++;   if (___v0000000070 % 100 == 0) { await QB.autoLimit(); }
//// Dim|vartype|As|String
      var vartype = '';  /* STRING */ 
//// vartype|=||GetVarType(vars(i))
      vartype = (await func_GetVarType( QB.arrayValue(vars, [ i]).value));
//// If|vartype|=||"_BIT"|Or|vartype|=||"_BYTE"|Or|vartype|=||"INTEGER"|Or|vartype|=||"LONG"|Or|vartype|=||"_INTEGER64"|Or|vartype|=||"_OFFSET"|Or|vartype|=||"_UNSIGNED _BIT"|Or|vartype|=||"_UNSIGNED _BYTE"|Or|vartype|=||"_UNSIGNED INTEGER"|Or|vartype|=||"_UNSIGNED LONG"|Or|vartype|=||"_UNSIGNED _INTEGER64"|Or|vartype|=||"_UNSIGNED _OFFSET"|Then
      if ( vartype ==  "_BIT"  |  vartype ==  "_BYTE"  |  vartype ==  "INTEGER"  |  vartype ==  "LONG"  |  vartype ==  "_INTEGER64"  |  vartype ==  "_OFFSET"  |  vartype ==  "_UNSIGNED _BIT"  |  vartype ==  "_UNSIGNED _BYTE"  |  vartype ==  "_UNSIGNED INTEGER"  |  vartype ==  "_UNSIGNED LONG"  |  vartype ==  "_UNSIGNED _INTEGER64"  |  vartype ==  "_UNSIGNED _OFFSET" ) {
//// js|=||js|+||ConvertExpression(vars(i)|,||lineNumber)|+||" = QB.toInteger("|+||vname|+||"["|+||Str$(i|-||1)|+||"]); "
         js =  js + (await func_ConvertExpression( QB.arrayValue(vars, [ i]).value ,    lineNumber))  + " = QB.toInteger("  +  vname + "["  + (QB.func_Str(  i -  1))  + "]); ";
//// ElseIf|vartype|=||"SINGLE"|Or|vartype|=||"DOUBLE"|Or|vartype|=||"_FLOAT"|Then
      } else if ( vartype ==  "SINGLE"  |  vartype ==  "DOUBLE"  |  vartype ==  "_FLOAT" ) {
//// js|=||js|+||ConvertExpression(vars(i)|,||lineNumber)|+||" = QB.toFloat("|+||vname|+||"["|+||Str$(i|-||1)|+||"]); "
         js =  js + (await func_ConvertExpression( QB.arrayValue(vars, [ i]).value ,    lineNumber))  + " = QB.toFloat("  +  vname + "["  + (QB.func_Str(  i -  1))  + "]); ";
//// Else
      } else {
//// js|=||js|+||ConvertExpression(vars(i)|,||lineNumber)|+||" = "|+||vname|+||"["|+||Str$(i|-||1)|+||"]; "
         js =  js + (await func_ConvertExpression( QB.arrayValue(vars, [ i]).value ,    lineNumber))  + " = "  +  vname + "["  + (QB.func_Str(  i -  1))  + "]; ";
//// End|If
      }
//// Next|i
   } 
//// ConvertInput|=||js
   ConvertInput =  js;
return ConvertInput;
}
async function func_ConvertFileInput(m/*METHOD*/,args/*STRING*/,lineNumber/*INTEGER*/) {
if (QB.halted()) { return; }; lineNumber = Math.round(lineNumber); 
var ConvertFileInput = null;
/* implicit variables: */ 
//// Dim|js|As|String
   var js = '';  /* STRING */ 
//// Dim|fh|As|String
   var fh = '';  /* STRING */ 
//// Dim|vname|As|String
   var vname = '';  /* STRING */ 
//// Dim|retvar|As|String
   var retvar = '';  /* STRING */ 
//// Dim|pcount|As|Integer
   var pcount = 0;  /* INTEGER */ 
//// ReDim|parts(0)|As|String
   var parts = QB.initArray([{l:0,u: 0}], '');  /* STRING */ 
//// pcount|=||ListSplit(args|,||parts())
   pcount = Math.round( (await func_ListSplit(  args,   parts)) );
//// If|pcount|<|2|Then
   if ( pcount < 2) {
//// AddWarning|lineNumber|,||"Syntax error"
      await sub_AddWarning(  lineNumber,   "Syntax error");
//// ConvertFileInput|=||""
      ConvertFileInput = "";
//// Exit|Function
      return ConvertFileInput;
//// End|If
   }
//// fh|=||String.Replace(String.Trim(parts(1))|,||"#"|,||"")
   fh = (await String.func_Replace( (await String.func_Trim( QB.arrayValue(parts, [ 1]).value)) ,   "#" ,   ""));
//// retvar|=||String.Trim(parts(2))
   retvar = (await String.func_Trim( QB.arrayValue(parts, [ 2]).value));
//// vname|=||GenJSVar
   vname = await func_GenJSVar();
//// js|=||"var "|+||vname|+||" = new Array("|+||Str$(UBound(parts)|-||1)|+||"); "
   js = "var "  +  vname + " = new Array("  + (QB.func_Str( (QB.func_UBound(  parts))  -  1))  + "); ";
//// js|=||js|+||CallMethod(m)|+||"("|+||fh|+||", "|+||vname|+||"); "
   js =  js + (await func_CallMethod(  m))  + "("  +  fh + ", "  +  vname + "); ";
//// Dim|i|As|Integer
   var i = 0;  /* INTEGER */ 
//// For|i|=||2|To|UBound(parts)
   var ___v0000000072 = 0; ___l0000000071: for ( i=  2; (1 > 0) ? ( i <= (QB.func_UBound(  parts))) : ( i >= (QB.func_UBound(  parts)));  i+=1) { if (QB.halted()) { return; } ___v0000000072++;   if (___v0000000072 % 100 == 0) { await QB.autoLimit(); }
//// Dim|vartype|As|String
      var vartype = '';  /* STRING */ 
//// vartype|=||GetVarType(parts(i))
      vartype = (await func_GetVarType( QB.arrayValue(parts, [ i]).value));
//// If|vartype|=||"_BIT"|Or|vartype|=||"_BYTE"|Or|vartype|=||"INTEGER"|Or|vartype|=||"LONG"|Or|vartype|=||"_INTEGER64"|Or|vartype|=||"_OFFSET"|Or|vartype|=||"_UNSIGNED _BIT"|Or|vartype|=||"_UNSIGNED _BYTE"|Or|vartype|=||"_UNSIGNED INTEGER"|Or|vartype|=||"_UNSIGNED LONG"|Or|vartype|=||"_UNSIGNED _INTEGER64"|Or|vartype|=||"_UNSIGNED _OFFSET"|Then
      if ( vartype ==  "_BIT"  |  vartype ==  "_BYTE"  |  vartype ==  "INTEGER"  |  vartype ==  "LONG"  |  vartype ==  "_INTEGER64"  |  vartype ==  "_OFFSET"  |  vartype ==  "_UNSIGNED _BIT"  |  vartype ==  "_UNSIGNED _BYTE"  |  vartype ==  "_UNSIGNED INTEGER"  |  vartype ==  "_UNSIGNED LONG"  |  vartype ==  "_UNSIGNED _INTEGER64"  |  vartype ==  "_UNSIGNED _OFFSET" ) {
//// js|=||js|+||ConvertExpression(parts(i)|,||lineNumber)|+||" = QB.toInteger("|+||vname|+||"["|+||Str$(i|-||2)|+||"]); "
         js =  js + (await func_ConvertExpression( QB.arrayValue(parts, [ i]).value ,    lineNumber))  + " = QB.toInteger("  +  vname + "["  + (QB.func_Str(  i -  2))  + "]); ";
//// ElseIf|vartype|=||"SINGLE"|Or|vartype|=||"DOUBLE"|Or|vartype|=||"_FLOAT"|Then
      } else if ( vartype ==  "SINGLE"  |  vartype ==  "DOUBLE"  |  vartype ==  "_FLOAT" ) {
//// js|=||js|+||ConvertExpression(parts(i)|,||lineNumber)|+||" = QB.toFloat("|+||vname|+||"["|+||Str$(i|-||2)|+||"]); "
         js =  js + (await func_ConvertExpression( QB.arrayValue(parts, [ i]).value ,    lineNumber))  + " = QB.toFloat("  +  vname + "["  + (QB.func_Str(  i -  2))  + "]); ";
//// Else
      } else {
//// js|=||js|+||ConvertExpression(parts(i)|,||lineNumber)|+||" = "|+||vname|+||"["|+||Str$(i|-||2)|+||"]; "
         js =  js + (await func_ConvertExpression( QB.arrayValue(parts, [ i]).value ,    lineNumber))  + " = "  +  vname + "["  + (QB.func_Str(  i -  2))  + "]; ";
//// End|If
      }
//// Next|i
   } 
//// ConvertFileInput|=||js
   ConvertFileInput =  js;
return ConvertFileInput;
}
async function func_GetVarType(vname/*STRING*/) {
if (QB.halted()) { return; }; 
var GetVarType = null;
/* implicit variables: */ 
//// Dim|vartype|As|String
   var vartype = '';  /* STRING */ 
//// vartype|=||"UNKNOWN"
   vartype = "UNKNOWN";
//// ReDim|parts(0)|As|String
   var parts = QB.initArray([{l:0,u: 0}], '');  /* STRING */ 
//// Dim|pcount|As|Integer
   var pcount = 0;  /* INTEGER */ 
//// Dim|found|As|Integer
   var found = 0;  /* INTEGER */ 
//// Dim|v|As|Variable
   var v = {type:'',name:'',jsname:'',isConst:0,isArray:0,arraySize:0,typeId:0};  /* VARIABLE */ 
//// Dim|pidx|As|Integer
   var pidx = 0;  /* INTEGER */ 
//// pcount|=||Split(vname|,||"."|,||parts())
   pcount = Math.round( (await func_Split(  vname,   "." ,   parts)) );
//// If|pcount|=||1|Or|Not|IsMemberRef(vname)|Then
   if ( pcount ==   1 | ~(await func_IsMemberRef(  vname)) ) {
//// pidx|=||InStr(vname|,||"(")
      pidx = Math.round( (QB.func_InStr(  vname,   "(")) );
//// If|pidx|Then
      if ( pidx) {
//// vname|=||Left$(vname|,||pidx|-||1)
         vname = (QB.func_Left(  vname,    pidx -  1));
//// End|If
      }
//// found|=||FindVariable(vname|,||v|,||False)
      found = Math.round( (await func_FindVariable(  vname,    v,    False)) );
//// If|Not|found|Then
      if (~ found) {
//// found|=||FindVariable(vname|,||v|,||True)
         found = Math.round( (await func_FindVariable(  vname,    v,    True)) );
//// End|If
      }
//// If|found|Then
      if ( found) {
//// vartype|=||v.type
         vartype =  v.type;
//// End|If
      }
//// Else
   } else {
//// vname|=||parts(1)
      vname = QB.arrayValue(parts, [ 1]).value;
//// pidx|=||InStr(vname|,||"(")
      pidx = Math.round( (QB.func_InStr(  vname,   "(")) );
//// If|pidx|Then
      if ( pidx) {
//// vname|=||Left$(vname|,||pidx|-||1)
         vname = (QB.func_Left(  vname,    pidx -  1));
//// End|If
      }
//// found|=||FindVariable(vname|,||v|,||False)
      found = Math.round( (await func_FindVariable(  vname,    v,    False)) );
//// If|Not|found|Then
      if (~ found) {
//// found|=||FindVariable(vname|,||v|,||True)
         found = Math.round( (await func_FindVariable(  vname,    v,    True)) );
//// End|If
      }
//// If|found|Then
      if ( found) {
//// Dim|typeId|As|Integer
         var typeId = 0;  /* INTEGER */ 
//// typeId|=||FindTypeId(v.type)
         typeId = Math.round( (await func_FindTypeId(  v.type)) );
//// Dim|i|As|Integer
         var i = 0;  /* INTEGER */ 
//// Dim|j|As|Integer
         var j = 0;  /* INTEGER */ 
//// For|i|=||2|To|pcount
         var ___v0000000074 = 0; ___l0000000073: for ( i=  2; (1 > 0) ? ( i <=  pcount) : ( i >=  pcount);  i+=1) { if (QB.halted()) { return; } ___v0000000074++;   if (___v0000000074 % 100 == 0) { await QB.autoLimit(); }
//// For|j|=||1|To|UBound(typeVars)
            var ___v0000000076 = 0; ___l0000000075: for ( j=  1; (1 > 0) ? ( j <= (QB.func_UBound(  typeVars))) : ( j >= (QB.func_UBound(  typeVars)));  j+=1) { if (QB.halted()) { return; } ___v0000000076++;   if (___v0000000076 % 100 == 0) { await QB.autoLimit(); }
//// If|typeVars(j).typeId|=||typeId|And|typeVars(j).name|=||parts(i)|Then
               if (QB.arrayValue(typeVars, [ j]).value .typeId ==   typeId & QB.arrayValue(typeVars, [ j]).value .name ==  QB.arrayValue(parts, [ i]).value ) {
//// vartype|=||typeVars(j).type
                  vartype = QB.arrayValue(typeVars, [ j]).value .type;
//// typeId|=||FindTypeId(vartype)
                  typeId = Math.round( (await func_FindTypeId(  vartype)) );
//// End|If
               }
//// Next|j
            } 
//// Next|i
         } 
//// End|If
      }
//// End|If
   }
//// GetVarType|=||vartype
   GetVarType =  vartype;
return GetVarType;
}
async function func_ConvertSwap(m/*METHOD*/,args/*STRING*/,lineNumber/*INTEGER*/) {
if (QB.halted()) { return; }; lineNumber = Math.round(lineNumber); 
var ConvertSwap = null;
/* implicit variables: */ 
//// Dim|js|As|String
   var js = '';  /* STRING */ 
//// Dim|swapArray|As|String
   var swapArray = '';  /* STRING */ 
//// swapArray|=||GenJSVar
   swapArray = await func_GenJSVar();
//// Dim|swapArgs(0)|As|String
   var swapArgs = QB.initArray([{l:0,u: 0}], '');  /* STRING */ 
//// Dim|swapCount|As|Integer
   var swapCount = 0;  /* INTEGER */ 
//// swapCount|=||ListSplit(args|,||swapArgs())
   swapCount = Math.round( (await func_ListSplit(  args,   swapArgs)) );
//// Dim|var1|As|String
   var var1 = '';  /* STRING */ 
//// Dim|var2|As|String
   var var2 = '';  /* STRING */ 
//// var1|=||ConvertExpression(swapArgs(1)|,||lineNumber)
   var1 = (await func_ConvertExpression( QB.arrayValue(swapArgs, [ 1]).value ,    lineNumber));
//// var2|=||ConvertExpression(swapArgs(2)|,||lineNumber)
   var2 = (await func_ConvertExpression( QB.arrayValue(swapArgs, [ 2]).value ,    lineNumber));
//// js|=||"var "|+||swapArray|+||" = ["|+||var1|+||","|+||var2|+||"]; "
   js = "var "  +  swapArray + " = ["  +  var1 + ","  +  var2 + "]; ";
//// js|=||js|+||CallMethod(m)|+||"("|+||swapArray|+||"); "
   js =  js + (await func_CallMethod(  m))  + "("  +  swapArray + "); ";
//// js|=||js|+||var1|+||" = "|+||swapArray|+||"[0]; "
   js =  js +  var1 + " = "  +  swapArray + "[0]; ";
//// js|=||js|+||var2|+||" = "|+||swapArray|+||"[1];"
   js =  js +  var2 + " = "  +  swapArray + "[1];";
//// ConvertSwap|=||js
   ConvertSwap =  js;
return ConvertSwap;
}
async function func_GenJSVar() {
if (QB.halted()) { return; }; 
var GenJSVar = null;
/* implicit variables: */ 
//// GenJSVar|=||"___v"|+||GenJSName
   GenJSVar = "___v"  + await func_GenJSName();
return GenJSVar;
}
async function func_GenJSLabel() {
if (QB.halted()) { return; }; 
var GenJSLabel = null;
/* implicit variables: */ 
//// GenJSLabel|=||"___l"|+||GenJSName
   GenJSLabel = "___l"  + await func_GenJSName();
return GenJSLabel;
}
async function func_GenJSName() {
if (QB.halted()) { return; }; 
var GenJSName = null;
/* implicit variables: */ 
//// Static|i|As|Integer
   /* static variable(s): Static i As Integer */
//// If|i|<|1|Then
   if ( $GenJSName__i < 1) {
//// i|=||1
      $GenJSName__i = Math.round(  1 );
//// End|If
   }
//// GenJSName$|=||String.PadStart(Hex$(i)|,||10|,||"0")
   GenJSName = (await String.func_PadStart( (QB.func_Hex(  $GenJSName__i)) ,    10,   "0"));
//// i|=||i|+||1
   $GenJSName__i = Math.round(  $GenJSName__i +  1 );
return GenJSName;
}
async function func_FindParamChar(s/*STRING*/,ch/*STRING*/) {
if (QB.halted()) { return; }; 
var FindParamChar = null;
/* implicit variables: */ 
//// Dim|idx|As|Integer
   var idx = 0;  /* INTEGER */ 
//// idx|=||-|1
   idx = Math.round(  - 1 );
//// Dim|c|As|String
   var c = '';  /* STRING */ 
//// Dim|quote|As|Integer
   var quote = 0;  /* INTEGER */ 
//// Dim|paren|As|Integer
   var paren = 0;  /* INTEGER */ 
//// Dim|i|As|Integer
   var i = 0;  /* INTEGER */ 
//// For|i|=||1|To|Len(s)
   var ___v0000000078 = 0; ___l0000000077: for ( i=  1; (1 > 0) ? ( i <= (QB.func_Len(  s))) : ( i >= (QB.func_Len(  s)));  i+=1) { if (QB.halted()) { return; } ___v0000000078++;   if (___v0000000078 % 100 == 0) { await QB.autoLimit(); }
//// c|=||Mid$(s|,||i|,||1)
      c = (QB.func_Mid(  s,    i,    1));
//// If|c|=||Chr$(34)|Then
      if ( c ==  (QB.func_Chr(  34)) ) {
//// quote|=||Not|quote
         quote = Math.round( ~ quote );
//// ElseIf|Not|quote|And|c|=||"("|Then
      } else if (~ quote &  c ==  "(" ) {
//// paren|=||paren|+||1
         paren = Math.round(  paren +  1 );
//// ElseIf|Not|quote|And|c|=||")"|Then
      } else if (~ quote &  c ==  ")" ) {
//// paren|=||paren|-||1
         paren = Math.round(  paren -  1 );
//// ElseIf|Not|quote|And|paren|=||0|And|c|=||ch|Then
      } else if (~ quote &  paren ==   0 &  c ==   ch) {
//// idx|=||i
         idx = Math.round(  i );
//// Exit|For
         break ___l0000000077;
//// End|If
      }
//// Next|i
   } 
//// FindParamChar|=||idx
   FindParamChar =  idx;
return FindParamChar;
}
async function sub_DeclareTypeVar(parts/*STRING*/,typeId/*INTEGER*/,lineNumber/*INTEGER*/) {
if (QB.halted()) { return; }; typeId = Math.round(typeId); lineNumber = Math.round(lineNumber); 
/* implicit variables: */ 
//// Dim|vname|As|String
   var vname = '';  /* STRING */ 
//// Dim|vtype|As|String
   var vtype = '';  /* STRING */ 
//// vtype|=||""
   vtype = "";
//// Dim|vtypeIndex|As|Integer
   var vtypeIndex = 0;  /* INTEGER */ 
//// vtypeIndex|=||4
   vtypeIndex = Math.round(  4 );
//// Dim|isGlobal|As|Integer
   var isGlobal = 0;  /* INTEGER */ 
//// isGlobal|=||False
   isGlobal = Math.round(  False );
//// Dim|isArray|As|Integer
   var isArray = 0;  /* INTEGER */ 
//// isArray|=||False
   isArray = Math.round(  False );
//// Dim|isStatic|As|Integer
   var isStatic = 0;  /* INTEGER */ 
//// isStatic|=||False
   isStatic = Math.round(  False );
//// Dim|arraySize|As|String
   var arraySize = '';  /* STRING */ 
//// Dim|pstart|As|Integer
   var pstart = 0;  /* INTEGER */ 
//// Dim|bvar|As|Variable
   var bvar = {type:'',name:'',jsname:'',isConst:0,isArray:0,arraySize:0,typeId:0};  /* VARIABLE */ 
//// Dim|varnames(0)|As|String
   var varnames = QB.initArray([{l:0,u: 0}], '');  /* STRING */ 
//// Dim|vnamecount|As|Integer
   var vnamecount = 0;  /* INTEGER */ 
//// Dim|findVar|As|Variable
   var findVar = {type:'',name:'',jsname:'',isConst:0,isArray:0,arraySize:0,typeId:0};  /* VARIABLE */ 
//// Dim|asIdx|As|Integer
   var asIdx = 0;  /* INTEGER */ 
//// asIdx|=||0
   asIdx = Math.round(  0 );
//// bvar.typeId|=||typeId
   bvar.typeId = Math.round(  typeId );
//// Dim|i|As|Integer
   var i = 0;  /* INTEGER */ 
//// For|i|=||1|To|UBound(parts)
   var ___v000000007A = 0; ___l0000000079: for ( i=  1; (1 > 0) ? ( i <= (QB.func_UBound(  parts))) : ( i >= (QB.func_UBound(  parts)));  i+=1) { if (QB.halted()) { return; } ___v000000007A++;   if (___v000000007A % 100 == 0) { await QB.autoLimit(); }
//// If|UCase$(parts(i))|=||"AS"|Then
      if ((QB.func_UCase( QB.arrayValue(parts, [ i]).value))  ==  "AS" ) {
//// asIdx|=||i
         asIdx = Math.round(  i );
//// End|If
      }
//// Next|i
   } 
//// If|asIdx|=||1|Then
   if ( asIdx ==   1) {
//// bvar.type|=||UCase$(parts(asIdx|+||1))
      bvar.type = (QB.func_UCase( QB.arrayValue(parts, [ asIdx +  1]).value));
//// Dim|nextIdx|As|Integer
      var nextIdx = 0;  /* INTEGER */ 
//// nextIdx|=||asIdx|+||2
      nextIdx = Math.round(  asIdx +  2 );
//// If|bvar.type|=||"_UNSIGNED"|Or|bvar.type|=||"UNSIGNED"|Then
      if ( bvar.type ==  "_UNSIGNED"  |  bvar.type ==  "UNSIGNED" ) {
//// bvar.type|=||NormalizeType("_UNSIGNED "|+||UCase$(parts(asIdx|+||2)))
         bvar.type = (await func_NormalizeType( "_UNSIGNED "  + (QB.func_UCase( QB.arrayValue(parts, [ asIdx +  2]).value))));
//// nextIdx|=||asIdx|+||3
         nextIdx = Math.round(  asIdx +  3 );
//// End|If
      }
//// vnamecount|=||ListSplit(Join(parts()|,||nextIdx|,||-|1|,||" ")|,||varnames())
      vnamecount = Math.round( (await func_ListSplit( (await func_Join( parts ,    nextIdx,    - 1,   " ")) ,   varnames)) );
//// For|i|=||1|To|vnamecount
      var ___v000000007C = 0; ___l000000007B: for ( i=  1; (1 > 0) ? ( i <=  vnamecount) : ( i >=  vnamecount);  i+=1) { if (QB.halted()) { return; } ___v000000007C++;   if (___v000000007C % 100 == 0) { await QB.autoLimit(); }
//// vname|=||String.Trim(varnames(i))
         vname = (await String.func_Trim( QB.arrayValue(varnames, [ i]).value));
//// pstart|=||InStr(vname|,||"(")
         pstart = Math.round( (QB.func_InStr(  vname,   "(")) );
//// If|pstart|>|0|Then
         if ( pstart > 0) {
//// bvar.isArray|=||True
            bvar.isArray = Math.round(  True );
//// arraySize|=||ConvertExpression(Mid$(vname|,||pstart|+||1|,||Len(vname)|-||pstart|-||1)|,||lineNumber)
            arraySize = (await func_ConvertExpression( (QB.func_Mid(  vname,    pstart +  1,   (QB.func_Len(  vname))  -  pstart -  1)) ,    lineNumber));
//// bvar.name|=||RemoveSuffix(Left$(vname|,||pstart|-||1))
            bvar.name = (await func_RemoveSuffix( (QB.func_Left(  vname,    pstart -  1))));
//// Else
         } else {
//// bvar.isArray|=||False
            bvar.isArray = Math.round(  False );
//// arraySize|=||""
            arraySize = "";
//// bvar.name|=||vname
            bvar.name =  vname;
//// End|If
         }
//// AddVariable|bvar|,||typeVars()
         await sub_AddVariable(  bvar,   typeVars);
//// Next|i
      } 
//// Else
   } else {
//// bvar.name|=||parts(1)
      bvar.name = QB.arrayValue(parts, [ 1]).value;
//// bvar.type|=||UCase$(parts(3))
      bvar.type = (QB.func_UCase( QB.arrayValue(parts, [ 3]).value));
//// If|bvar.type|=||"_UNSIGNED"|Or|bvar.type|=||"UNSIGNED"|Then
      if ( bvar.type ==  "_UNSIGNED"  |  bvar.type ==  "UNSIGNED" ) {
//// bvar.type|=||NormalizeType("_UNSIGNED "|+||UCase$(parts(4)))
         bvar.type = (await func_NormalizeType( "_UNSIGNED "  + (QB.func_UCase( QB.arrayValue(parts, [ 4]).value))));
//// End|If
      }
//// AddVariable|bvar|,||typeVars()
      await sub_AddVariable(  bvar,   typeVars);
//// End|If
   }
}
async function func_DeclareVar(parts/*STRING*/,lineNumber/*INTEGER*/) {
if (QB.halted()) { return; }; lineNumber = Math.round(lineNumber); 
var DeclareVar = null;
/* implicit variables: */ 
//// Dim|vname|As|String
   var vname = '';  /* STRING */ 
//// Dim|vtype|As|String
   var vtype = '';  /* STRING */ 
//// vtype|=||""
   vtype = "";
//// Dim|vtypeIndex|As|Integer
   var vtypeIndex = 0;  /* INTEGER */ 
//// vtypeIndex|=||4
   vtypeIndex = Math.round(  4 );
//// Dim|isGlobal|As|Integer
   var isGlobal = 0;  /* INTEGER */ 
//// isGlobal|=||False
   isGlobal = Math.round(  False );
//// Dim|isShared|As|Integer
   var isShared = 0;  /* INTEGER */ 
//// isShared|=||False
   isShared = Math.round(  False );
//// Dim|isArray|As|Integer
   var isArray = 0;  /* INTEGER */ 
//// isArray|=||False
   isArray = Math.round(  False );
//// Dim|isStatic|As|Integer
   var isStatic = 0;  /* INTEGER */ 
//// isStatic|=||False
   isStatic = Math.round(  False );
//// Dim|arraySize|As|String
   var arraySize = '';  /* STRING */ 
//// Dim|pstart|As|Integer
   var pstart = 0;  /* INTEGER */ 
//// Dim|bvar|As|Variable
   var bvar = {type:'',name:'',jsname:'',isConst:0,isArray:0,arraySize:0,typeId:0};  /* VARIABLE */ 
//// Dim|varnames(0)|As|String
   var varnames = QB.initArray([{l:0,u: 0}], '');  /* STRING */ 
//// Dim|vnamecount|As|Integer
   var vnamecount = 0;  /* INTEGER */ 
//// Dim|findVar|As|Variable
   var findVar = {type:'',name:'',jsname:'',isConst:0,isArray:0,arraySize:0,typeId:0};  /* VARIABLE */ 
//// Dim|asIdx|As|Integer
   var asIdx = 0;  /* INTEGER */ 
//// asIdx|=||0
   asIdx = Math.round(  0 );
//// Dim|js|As|String
   var js = '';  /* STRING */ 
//// js|=||""
   js = "";
//// Dim|bPreserve|As|String
   var bPreserve = '';  /* STRING */ 
//// bPreserve|=||"false"
   bPreserve = "false";
//// If|UCase$(parts(1))|=||"STATIC"|Then
   if ((QB.func_UCase( QB.arrayValue(parts, [ 1]).value))  ==  "STATIC" ) {
//// If|currentMethod|=||""|Then
      if ( currentMethod ==  "" ) {
//// AddWarning|lineNumber|,||"STATIC must be used within a SUB/FUNCTION"
         await sub_AddWarning(  lineNumber,   "STATIC must be used within a SUB/FUNCTION");
//// DeclareVar|=||""
         DeclareVar = "";
//// Exit|Function
         return DeclareVar;
//// Else
      } else {
//// isStatic|=||True
         isStatic = Math.round(  True );
//// End|If
      }
//// ElseIf|UCase$(parts(1))|=||"SHARED"|Then
   } else if ((QB.func_UCase( QB.arrayValue(parts, [ 1]).value))  ==  "SHARED" ) {
//// If|currentMethod|=||""|Then
      if ( currentMethod ==  "" ) {
//// AddWarning|lineNumber|,||"SHARED must be used within a SUB/FUNCTION"
         await sub_AddWarning(  lineNumber,   "SHARED must be used within a SUB/FUNCTION");
//// DeclareVar|=||""
         DeclareVar = "";
//// Exit|Function
         return DeclareVar;
//// Else
      } else {
//// isShared|=||True
         isShared = Math.round(  True );
//// End|If
      }
//// End|If
   }
//// Dim|i|As|Integer
   var i = 0;  /* INTEGER */ 
//// For|i|=||1|To|UBound(parts)
   var ___v000000007E = 0; ___l000000007D: for ( i=  1; (1 > 0) ? ( i <= (QB.func_UBound(  parts))) : ( i >= (QB.func_UBound(  parts)));  i+=1) { if (QB.halted()) { return; } ___v000000007E++;   if (___v000000007E % 100 == 0) { await QB.autoLimit(); }
//// If|UCase$(parts(i))|=||"AS"|Then
      if ((QB.func_UCase( QB.arrayValue(parts, [ i]).value))  ==  "AS" ) {
//// asIdx|=||i
         asIdx = Math.round(  i );
//// End|If
      }
//// If|UCase$(parts(i))|=||"_PRESERVE"|Or|UCase$(parts(i))|=||"PRESERVE"|Then
      if ((QB.func_UCase( QB.arrayValue(parts, [ i]).value))  ==  "_PRESERVE"  | (QB.func_UCase( QB.arrayValue(parts, [ i]).value))  ==  "PRESERVE" ) {
//// bPreserve|=||"true"
         bPreserve = "true";
//// End|If
      }
//// If|UCase$(parts(i))|=||"SHARED"|Then
      if ((QB.func_UCase( QB.arrayValue(parts, [ i]).value))  ==  "SHARED" ) {
//// isGlobal|=||True
         isGlobal = Math.round(  True );
//// End|If
      }
//// Next|i
   } 
//// If|asIdx|=||2|Or|(asIdx|=||3|And|(isGlobal|Or|bPreserve|=||"true")|And|Not|isShared)|Or|(asIdx|=||4|And|isGlobal|And|bPreserve|=||"true")|Then
   if ( asIdx ==   2 | ( asIdx ==   3 & ( isGlobal |  bPreserve ==  "true")  & ~ isShared)  | ( asIdx ==   4 &  isGlobal &  bPreserve ==  "true") ) {
//// bvar.type|=||UCase$(parts(asIdx|+||1))
      bvar.type = (QB.func_UCase( QB.arrayValue(parts, [ asIdx +  1]).value));
//// Dim|nextIdx|As|Integer
      var nextIdx = 0;  /* INTEGER */ 
//// nextIdx|=||asIdx|+||2
      nextIdx = Math.round(  asIdx +  2 );
//// If|bvar.type|=||"_UNSIGNED"|Or|bvar.type|=||"UNSIGNED"|Then
      if ( bvar.type ==  "_UNSIGNED"  |  bvar.type ==  "UNSIGNED" ) {
//// bvar.type|=||bvar.type|+||" "|+||UCase$(parts(asIdx|+||2))
         bvar.type =  bvar.type + " "  + (QB.func_UCase( QB.arrayValue(parts, [ asIdx +  2]).value));
//// nextIdx|=||asIdx|+||3
         nextIdx = Math.round(  asIdx +  3 );
//// End|If
      }
//// bvar.typeId|=||FindTypeId(bvar.type)
      bvar.typeId = Math.round( (await func_FindTypeId(  bvar.type)) );
//// vnamecount|=||ListSplit(Join(parts()|,||nextIdx|,||-|1|,||" ")|,||varnames())
      vnamecount = Math.round( (await func_ListSplit( (await func_Join( parts ,    nextIdx,    - 1,   " ")) ,   varnames)) );
//// For|i|=||1|To|vnamecount
      var ___v0000000080 = 0; ___l000000007F: for ( i=  1; (1 > 0) ? ( i <=  vnamecount) : ( i >=  vnamecount);  i+=1) { if (QB.halted()) { return; } ___v0000000080++;   if (___v0000000080 % 100 == 0) { await QB.autoLimit(); }
//// vname|=||String.Trim(varnames(i))
         vname = (await String.func_Trim( QB.arrayValue(varnames, [ i]).value));
//// pstart|=||InStr(vname|,||"(")
         pstart = Math.round( (QB.func_InStr(  vname,   "(")) );
//// If|pstart|>|0|Then
         if ( pstart > 0) {
//// bvar.isArray|=||True
            bvar.isArray = Math.round(  True );
//// arraySize|=||Mid$(vname|,||pstart|+||1|,||Len(vname)|-||pstart|-||1)
            arraySize = (QB.func_Mid(  vname,    pstart +  1,   (QB.func_Len(  vname))  -  pstart -  1));
//// bvar.name|=||RemoveSuffix(Left$(vname|,||pstart|-||1))
            bvar.name = (await func_RemoveSuffix( (QB.func_Left(  vname,    pstart -  1))));
//// Else
         } else {
//// bvar.isArray|=||False
            bvar.isArray = Math.round(  False );
//// arraySize|=||""
            arraySize = "";
//// bvar.name|=||vname
            bvar.name =  vname;
//// End|If
         }
//// If|gotoMode|AndAlso|Not|isGlobal|AndAlso|Not|isStatic|Then
         if ( gotoMode && ~ isGlobal && ~ isStatic) {
//// RegisterImplicitVar|bvar.name|,||bvar.typeName|,||arraySize|,||lineNumber
            await sub_RegisterImplicitVar(  bvar.name,    bvar.typeName,    arraySize,    lineNumber);
//// Else
         } else {
//// js|=||RegisterVar(bvar|,||js|,||isGlobal|,||isStatic|,||bPreserve|,||arraySize|,||lineNumber)
            js = (await func_RegisterVar(  bvar,    js,    isGlobal,    isStatic,    bPreserve,    arraySize,    lineNumber));
//// End|If
         }
//// Next|i
      } 
//// Else
   } else {
//// Dim|vpartcount|As|Integer
      var vpartcount = 0;  /* INTEGER */ 
//// Dim|vparts(0)|As|String
      var vparts = QB.initArray([{l:0,u: 0}], '');  /* STRING */ 
//// nextIdx|=||0
      nextIdx = Math.round(  0 );
//// For|i|=||1|To|UBound(parts)
      var ___v0000000082 = 0; ___l0000000081: for ( i=  1; (1 > 0) ? ( i <= (QB.func_UBound(  parts))) : ( i >= (QB.func_UBound(  parts)));  i+=1) { if (QB.halted()) { return; } ___v0000000082++;   if (___v0000000082 % 100 == 0) { await QB.autoLimit(); }
//// Dim|p|As|String
         var p = '';  /* STRING */ 
//// p|=||UCase$(parts(i))
         p = (QB.func_UCase( QB.arrayValue(parts, [ i]).value));
//// If|p|=||"DIM"|Or|p|=||"REDIM"|Or|p|=||"SHARED"|Or|p|=||"_PRESERVE"|Or|p|=||"PRESERVE"|Or|p|=||"STATIC"|Or|p|=||"COMMON"|Then
         if ( p ==  "DIM"  |  p ==  "REDIM"  |  p ==  "SHARED"  |  p ==  "_PRESERVE"  |  p ==  "PRESERVE"  |  p ==  "STATIC"  |  p ==  "COMMON" ) {
//// nextIdx|=||i|+||1
            nextIdx = Math.round(  i +  1 );
//// End|If
         }
//// Next|i
      } 
//// vnamecount|=||ListSplit(Join(parts()|,||nextIdx|,||-|1|,||" ")|,||varnames())
      vnamecount = Math.round( (await func_ListSplit( (await func_Join( parts ,    nextIdx,    - 1,   " ")) ,   varnames)) );
//// For|i|=||1|To|vnamecount
      var ___v0000000084 = 0; ___l0000000083: for ( i=  1; (1 > 0) ? ( i <=  vnamecount) : ( i >=  vnamecount);  i+=1) { if (QB.halted()) { return; } ___v0000000084++;   if (___v0000000084 % 100 == 0) { await QB.autoLimit(); }
//// vpartcount|=||SLSplit2(varnames(i)|,||vparts())
         vpartcount = Math.round( (await func_SLSplit2( QB.arrayValue(varnames, [ i]).value ,   vparts)) );
//// If|vpartcount|=||1|Then
         if ( vpartcount ==   1) {
//// bvar.type|=||DataTypeFromName(vparts(1))
            bvar.type = (await func_DataTypeFromName( QB.arrayValue(vparts, [ 1]).value));
//// ElseIf|vpartcount|=||3|Then
         } else if ( vpartcount ==   3) {
//// bvar.type|=||UCase$(vparts(3))
            bvar.type = (QB.func_UCase( QB.arrayValue(vparts, [ 3]).value));
//// ElseIf|vpartcount|=||4|Then
         } else if ( vpartcount ==   4) {
//// bvar.type|=||UCase$(Join(vparts()|,||3|,||-|1|,||" "))
            bvar.type = (QB.func_UCase( (await func_Join( vparts ,    3,    - 1,   " "))));
//// Else
         } else {
//// AddError|lineNumber|,||"Syntax Error"
            await sub_AddError(  lineNumber,   "Syntax Error");
//// End|If
         }
//// bvar.name|=||RemoveSuffix(vparts(1))
         bvar.name = (await func_RemoveSuffix( QB.arrayValue(vparts, [ 1]).value));
//// bvar.typeId|=||FindTypeId(bvar.type)
         bvar.typeId = Math.round( (await func_FindTypeId(  bvar.type)) );
//// pstart|=||InStr(bvar.name|,||"(")
         pstart = Math.round( (QB.func_InStr(  bvar.name,   "(")) );
//// If|pstart|>|0|Then
         if ( pstart > 0) {
//// bvar.isArray|=||True
            bvar.isArray = Math.round(  True );
//// arraySize|=||Mid$(bvar.name|,||pstart|+||1|,||Len(bvar.name)|-||pstart|-||1)
            arraySize = (QB.func_Mid(  bvar.name,    pstart +  1,   (QB.func_Len(  bvar.name))  -  pstart -  1));
//// bvar.name|=||RemoveSuffix(Left$(bvar.name|,||pstart|-||1))
            bvar.name = (await func_RemoveSuffix( (QB.func_Left(  bvar.name,    pstart -  1))));
//// Else
         } else {
//// bvar.isArray|=||False
            bvar.isArray = Math.round(  False );
//// arraySize|=||""
            arraySize = "";
//// End|If
         }
//// If|gotoMode|AndAlso|Not|isGlobal|AndAlso|Not|isStatic|Then
         if ( gotoMode && ~ isGlobal && ~ isStatic) {
//// RegisterImplicitVar|bvar.name|,||bvar.type|,||arraySize|,||lineNumber
            await sub_RegisterImplicitVar(  bvar.name,    bvar.type,    arraySize,    lineNumber);
//// Else
         } else {
//// js|=||RegisterVar(bvar|,||js|,||isGlobal|,||isStatic|,||bPreserve|,||arraySize|,||lineNumber)
            js = (await func_RegisterVar(  bvar,    js,    isGlobal,    isStatic,    bPreserve,    arraySize,    lineNumber));
//// End|If
         }
//// Next|i
      } 
//// End|If
   }
//// If|isStatic|Then
   if ( isStatic) {
//// jsLines(staticVarLine).text|=||jsLines(staticVarLine).text|+||js
      QB.arrayValue(jsLines, [ staticVarLine]).value .text = QB.arrayValue(jsLines, [ staticVarLine]).value .text +  js;
//// DeclareVar|=||"/* static variable(s): "|+||Join(parts()|,||1|,||-|1|,||" ")|+||" */"
      DeclareVar = "/* static variable(s): "  + (await func_Join( parts ,    1,    - 1,   " "))  + " */";
//// ElseIf|isShared|Then
   } else if ( isShared) {
//// DeclareVar|=||"/* shared variable(s): "|+||Join(parts()|,||1|,||-|1|,||" ")|+||" */"
      DeclareVar = "/* shared variable(s): "  + (await func_Join( parts ,    1,    - 1,   " "))  + " */";
//// Else
   } else {
//// DeclareVar|=||js
      DeclareVar =  js;
//// End|If
   }
return DeclareVar;
}
async function func_RegisterVar(bvar/*VARIABLE*/,js/*STRING*/,isGlobal/*INTEGER*/,isStatic/*INTEGER*/,bPreserve/*STRING*/,arraySize/*STRING*/,lineNumber/*INTEGER*/) {
if (QB.halted()) { return; }; isGlobal = Math.round(isGlobal); isStatic = Math.round(isStatic); lineNumber = Math.round(lineNumber); 
var RegisterVar = null;
/* implicit variables: */ 
//// Dim|findVar|As|Variable
   var findVar = {type:'',name:'',jsname:'',isConst:0,isArray:0,arraySize:0,typeId:0};  /* VARIABLE */ 
//// Dim|varExists|As|Integer
   var varExists = 0;  /* INTEGER */ 
//// bvar.jsname|=||VarJSName(bvar.name)
   bvar.jsname = (await func_VarJSName(  bvar.name));
//// If|isStatic|Then
   if ( isStatic) {
//// bvar.jsname|=||"$"|+||currentMethod|+||"__"|+||bvar.jsname
      bvar.jsname = "$"  +  currentMethod + "__"  +  bvar.jsname;
//// End|If
   }
//// bvar.type|=||NormalizeType(bvar.type)
   bvar.type = (await func_NormalizeType(  bvar.type));
//// varExists|=||FindVariable(bvar.name|,||findVar|,||bvar.isArray)
   varExists = Math.round( (await func_FindVariable(  bvar.name,    findVar,    bvar.isArray)) );
//// If|isGlobal|Then
   if ( isGlobal) {
//// AddVariable|bvar|,||globalVars()
      await sub_AddVariable(  bvar,   globalVars);
//// Else
   } else {
//// AddVariable|bvar|,||localVars()
      await sub_AddVariable(  bvar,   localVars);
//// End|If
   }
//// If|Not|bvar.isArray|Then
   if (~ bvar.isArray) {
//// Dim|v|As|String
      var v = '';  /* STRING */ 
//// v|=||"var "
      v = "var ";
//// If|isGlobal|Then
      if ( isGlobal) {
//// If|Not|varExists|Then
         if (~ varExists) {
//// jsLines(sharedVarLine).text|=||jsLines(sharedVarLine).text|+||"var "|+||bvar.jsname|+||" = "|+||InitTypeValue(bvar.type|,||lineNumber)|+||"; "
            QB.arrayValue(jsLines, [ sharedVarLine]).value .text = QB.arrayValue(jsLines, [ sharedVarLine]).value .text + "var "  +  bvar.jsname + " = "  + (await func_InitTypeValue(  bvar.type,    lineNumber))  + "; ";
//// End|If
         }
//// v|=||""
         v = "";
//// End|If
      }
//// js|=||js|+||v|+||bvar.jsname|+||" = "|+||InitTypeValue(bvar.type|,||lineNumber)|+||"; "
      js =  js +  v +  bvar.jsname + " = "  + (await func_InitTypeValue(  bvar.type,    lineNumber))  + "; ";
//// If|bvar.type|=||"SUB"|Or|bvar.type|=||"FUNCTION"|Then
      if ( bvar.type ==  "SUB"  |  bvar.type ==  "FUNCTION" ) {
//// Dim|m|As|Method
         var m = {line:0,lastLine:0,type:'',returnType:'',name:'',uname:'',argc:0,args:'',jsname:'',sync:0,builtin:0,dynamic:0};  /* METHOD */ 
//// If|FindMethod(bvar.name|,||m|,||bvar.type|,||False)|<|1|Then
         if ((await func_FindMethod(  bvar.name,    m,    bvar.type,    False))  < 1) {
//// m.name|=||bvar.name
            m.name =  bvar.name;
//// m.type|=||bvar.type
            m.type =  bvar.type;
//// If|isGlobal|Then
            if ( isGlobal) {
//// m.dynamic|=||True
               m.dynamic = Math.round(  True );
//// AddMethod|m|,||""|,||True
               await sub_AddMethod(  m,   "" ,    True);
//// Else
            } else {
//// AddLocalMethod|m
               await sub_AddLocalMethod(  m);
//// End|If
            }
//// End|If
         }
//// End|If
      }
//// Else
   } else {
//// If|isGlobal|And|Not|varExists|Then
      if ( isGlobal & ~ varExists) {
//// jsLines(sharedVarLine).text|=||jsLines(sharedVarLine).text|+||"var "|+||bvar.jsname|+||" = QB.initArray([0], "|+||InitTypeValue(bvar.type|,||lineNumber)|+||"); "
         QB.arrayValue(jsLines, [ sharedVarLine]).value .text = QB.arrayValue(jsLines, [ sharedVarLine]).value .text + "var "  +  bvar.jsname + " = QB.initArray([0], "  + (await func_InitTypeValue(  bvar.type,    lineNumber))  + "); ";
//// varExists|=||True
         varExists = Math.round(  True );
//// End|If
      }
//// If|varExists|Then
      if ( varExists) {
//// js|=||js|+||"QB.resizeArray("|+||bvar.jsname|+||", ["|+||FormatArraySize(arraySize|,||lineNumber)|+||"], "|+||InitTypeValue(bvar.type|,||lineNumber)|+||", "|+||bPreserve|+||"); "
         js =  js + "QB.resizeArray("  +  bvar.jsname + ", ["  + (await func_FormatArraySize(  arraySize,    lineNumber))  + "], "  + (await func_InitTypeValue(  bvar.type,    lineNumber))  + ", "  +  bPreserve + "); ";
//// Else
      } else {
//// js|=||js|+||"var "|+||bvar.jsname|+||" = QB.initArray(["|+||FormatArraySize(arraySize|,||lineNumber)|+||"], "|+||InitTypeValue(bvar.type|,||lineNumber)|+||"); "
         js =  js + "var "  +  bvar.jsname + " = QB.initArray(["  + (await func_FormatArraySize(  arraySize,    lineNumber))  + "], "  + (await func_InitTypeValue(  bvar.type,    lineNumber))  + "); ";
//// End|If
      }
//// End|If
   }
//// If|PrintDataTypes|Then
   if ( PrintDataTypes) {
//// js|=||js|+||" /* "|+||bvar.type|+||" */ "
      js =  js + " /* "  +  bvar.type + " */ ";
//// End|If
   }
//// RegisterVar|=||js
   RegisterVar =  js;
return RegisterVar;
}
async function sub_RegisterImplicitVar(varname/*STRING*/,dataType/*STRING*/,arraySize/*STRING*/,lineNumber/*INTEGER*/) {
if (QB.halted()) { return; }; lineNumber = Math.round(lineNumber); 
/* implicit variables: */ 
//// Dim|ivar|As|Variable
   var ivar = {type:'',name:'',jsname:'',isConst:0,isArray:0,arraySize:0,typeId:0};  /* VARIABLE */ 
//// ivar.name|=||RemoveSuffix(varname)
   ivar.name = (await func_RemoveSuffix(  varname));
//// ivar.type|=||dataType
   ivar.type =  dataType;
//// If|arraySize|<>||""|Then
   if ( arraySize !=  "" ) {
//// ivar.isArray|=||True
      ivar.isArray = Math.round(  True );
//// End|If
   }
//// jsLines(implicitVarLine).text|=||jsLines(implicitVarLine).text|+||RegisterVar(ivar|,||""|,||False|,||False|,||""|,||arraySize|,||lineNumber)
   QB.arrayValue(jsLines, [ implicitVarLine]).value .text = QB.arrayValue(jsLines, [ implicitVarLine]).value .text + (await func_RegisterVar(  ivar,   "" ,    False,    False,   "" ,    arraySize,    lineNumber));
}
async function func_FormatArraySize(sizeString/*STRING*/,lineNumber/*INTEGER*/) {
if (QB.halted()) { return; }; lineNumber = Math.round(lineNumber); 
var FormatArraySize = null;
/* implicit variables: */ 
//// Dim|sizeParams|As|String
   var sizeParams = '';  /* STRING */ 
//// sizeParams|=||""
   sizeParams = "";
//// ReDim|parts(0)|As|String
   var parts = QB.initArray([{l:0,u: 0}], '');  /* STRING */ 
//// Dim|pcount|As|Integer
   var pcount = 0;  /* INTEGER */ 
//// pcount|=||ListSplit(sizeString|,||parts())
   pcount = Math.round( (await func_ListSplit(  sizeString,   parts)) );
//// Dim|i|As|Integer
   var i = 0;  /* INTEGER */ 
//// For|i|=||1|To|pcount
   var ___v0000000086 = 0; ___l0000000085: for ( i=  1; (1 > 0) ? ( i <=  pcount) : ( i >=  pcount);  i+=1) { if (QB.halted()) { return; } ___v0000000086++;   if (___v0000000086 % 100 == 0) { await QB.autoLimit(); }
//// ReDim|subparts(0)|As|String
      var subparts = QB.initArray([{l:0,u: 0}], '');  /* STRING */ 
//// Dim|scount|As|Integer
      var scount = 0;  /* INTEGER */ 
//// scount|=||SLSplit2(parts(i)|,||subparts())
      scount = Math.round( (await func_SLSplit2( QB.arrayValue(parts, [ i]).value ,   subparts)) );
//// If|i|>|1|Then
      if ( i > 1) {
//// sizeParams|=||sizeParams|+||","
         sizeParams =  sizeParams + ",";
//// End|If
      }
//// Dim|As|Integer|j|,||toIndex
      var j = 0;  /* INTEGER */ var toIndex = 0;  /* INTEGER */ 
//// toIndex|=||0
      toIndex = Math.round(  0 );
//// For|j|=||0|To|scount
      var ___v0000000088 = 0; ___l0000000087: for ( j=  0; (1 > 0) ? ( j <=  scount) : ( j >=  scount);  j+=1) { if (QB.halted()) { return; } ___v0000000088++;   if (___v0000000088 % 100 == 0) { await QB.autoLimit(); }
//// If|"TO"|=||UCase$(subparts(j))|Then
         if ("TO"  ==  (QB.func_UCase( QB.arrayValue(subparts, [ j]).value)) ) {
//// toIndex|=||j
            toIndex = Math.round(  j );
//// Exit|For
            break ___l0000000087;
//// End|If
         }
//// Next|j
      } 
//// If|toIndex|=||0|Then
      if ( toIndex ==   0) {
//// sizeParams|=||sizeParams|+||"{l:0,u:"|+||ConvertExpression(parts(i)|,||lineNumber)|+||"}"
         sizeParams =  sizeParams + "{l:0,u:"  + (await func_ConvertExpression( QB.arrayValue(parts, [ i]).value ,    lineNumber))  + "}";
//// Else
      } else {
//// Dim|As|String|lb|,||ub
         var lb = '';  /* STRING */ var ub = '';  /* STRING */ 
//// lb|=||ConvertExpression(Join(subparts()|,||1|,||toIndex|-||1|,||" ")|,||lineNumber)
         lb = (await func_ConvertExpression( (await func_Join( subparts ,    1,    toIndex -  1,   " ")) ,    lineNumber));
//// ub|=||ConvertExpression(Join(subparts()|,||toIndex|+||1|,||-|1|,||" ")|,||lineNumber)
         ub = (await func_ConvertExpression( (await func_Join( subparts ,    toIndex +  1,    - 1,   " ")) ,    lineNumber));
//// sizeParams|=||sizeParams|+||"{l:"|+||lb|+||",u:"|+||ub|+||"}"
         sizeParams =  sizeParams + "{l:"  +  lb + ",u:"  +  ub + "}";
//// End|If
      }
//// Next|i
   } 
//// FormatArraySize|=||sizeParams
   FormatArraySize =  sizeParams;
return FormatArraySize;
}
async function func_InitTypeValue(vtype/*STRING*/,lineNumber/*INTEGER*/) {
if (QB.halted()) { return; }; lineNumber = Math.round(lineNumber); 
var InitTypeValue = null;
/* implicit variables: */ 
//// Dim|value|As|String
   var value = '';  /* STRING */ 
//// If|vtype|=||"STRING"|Then
   if ( vtype ==  "STRING" ) {
//// value|=||"''"
      value = "''";
//// ElseIf|vtype|=||"OBJECT"|Then
   } else if ( vtype ==  "OBJECT" ) {
//// value|=||"{}"
      value = "{}";
//// ElseIf|vtype|=||"_BIT"|Or|vtype|=||"_UNSIGNED _BIT"|Or|vtype|=||"_BYTE"|Or|vtype|=||"_UNSIGNED _BYTE"|Or|vtype|=||"INTEGER"|Or|vtype|=||"_UNSIGNED INTEGER"|Or|vtype|=||"LONG"|Or|vtype|=||"_UNSIGNED LONG"|Or|vtype|=||"_INTEGER64"|Or|vtype|=||"_UNSIGNED INTEGER64"|Or|vtype|=||"SINGLE"|Or|vtype|=||"DOUBLE"|Or|vtype|=||"_FLOAT"|Or|vtype|=||"_OFFSET"|Or|vtype|=||"_UNSIGNED _OFFSET"|Then
   } else if ( vtype ==  "_BIT"  |  vtype ==  "_UNSIGNED _BIT"  |  vtype ==  "_BYTE"  |  vtype ==  "_UNSIGNED _BYTE"  |  vtype ==  "INTEGER"  |  vtype ==  "_UNSIGNED INTEGER"  |  vtype ==  "LONG"  |  vtype ==  "_UNSIGNED LONG"  |  vtype ==  "_INTEGER64"  |  vtype ==  "_UNSIGNED INTEGER64"  |  vtype ==  "SINGLE"  |  vtype ==  "DOUBLE"  |  vtype ==  "_FLOAT"  |  vtype ==  "_OFFSET"  |  vtype ==  "_UNSIGNED _OFFSET" ) {
//// value|=||"0"
      value = "0";
//// ElseIf|vtype|=||"FUNCTION"|Or|vtype|=||"SUB"|Then
   } else if ( vtype ==  "FUNCTION"  |  vtype ==  "SUB" ) {
//// value|=||"function() { return 0; }"
      value = "function() { return 0; }";
//// Else
   } else {
//// Dim|typeId|As|Integer
      var typeId = 0;  /* INTEGER */ 
//// typeId|=||FindTypeId(vtype)
      typeId = Math.round( (await func_FindTypeId(  vtype)) );
//// If|typeId|=||-|1|Then
      if ( typeId ==   - 1) {
//// AddError|lineNumber|,||"Unknown type: "|+||vtype
         await sub_AddError(  lineNumber,   "Unknown type: "  +  vtype);
//// value|=||"''"
         value = "''";
//// Else
      } else {
//// value|=||"{"
         value = "{";
//// Dim|i|As|Integer
         var i = 0;  /* INTEGER */ 
//// For|i|=||1|To|UBound(typeVars)
         var ___v000000008A = 0; ___l0000000089: for ( i=  1; (1 > 0) ? ( i <= (QB.func_UBound(  typeVars))) : ( i >= (QB.func_UBound(  typeVars)));  i+=1) { if (QB.halted()) { return; } ___v000000008A++;   if (___v000000008A % 100 == 0) { await QB.autoLimit(); }
//// If|typeId|=||typeVars(i).typeId|Then
            if ( typeId ==  QB.arrayValue(typeVars, [ i]).value .typeId) {
//// value|=||value|+||typeVars(i).name|+||":"|+||InitTypeValue(typeVars(i).type|,||lineNumber)|+||","
               value =  value + QB.arrayValue(typeVars, [ i]).value .name + ":"  + (await func_InitTypeValue( QB.arrayValue(typeVars, [ i]).value .type,    lineNumber))  + ",";
//// End|If
            }
//// Next|i
         } 
//// value|=||Left$(value|,||Len(value)|-||1)|+||"}"
         value = (QB.func_Left(  value,   (QB.func_Len(  value))  -  1))  + "}";
//// End|If
      }
//// End|If
   }
//// InitTypeValue|=||value
   InitTypeValue =  value;
return InitTypeValue;
}
async function func_FindTypeId(typeName/*STRING*/) {
if (QB.halted()) { return; }; 
var FindTypeId = null;
/* implicit variables: */ 
//// Dim|id|As|Integer
   var id = 0;  /* INTEGER */ 
//// id|=||-|1
   id = Math.round(  - 1 );
//// Dim|i|As|Integer
   var i = 0;  /* INTEGER */ 
//// For|i|=||1|To|UBound(types)
   var ___v000000008C = 0; ___l000000008B: for ( i=  1; (1 > 0) ? ( i <= (QB.func_UBound(  types))) : ( i >= (QB.func_UBound(  types)));  i+=1) { if (QB.halted()) { return; } ___v000000008C++;   if (___v000000008C % 100 == 0) { await QB.autoLimit(); }
//// If|types(i).name|=||typeName|Then
      if (QB.arrayValue(types, [ i]).value .name ==   typeName) {
//// id|=||i
         id = Math.round(  i );
//// Exit|For
         break ___l000000008B;
//// End|If
      }
//// Next|i
   } 
//// FindTypeId|=||id
   FindTypeId =  id;
return FindTypeId;
}
async function func_ConvertExpression(ex/*STRING*/,lineNumber/*INTEGER*/) {
if (QB.halted()) { return; }; lineNumber = Math.round(lineNumber); 
var ConvertExpression = null;
/* implicit variables: */ 
//// Dim|c|As|String
   var c = '';  /* STRING */ 
//// Dim|js|As|String
   var js = '';  /* STRING */ 
//// js|=||""
   js = "";
//// Dim|word|As|String
   var word = '';  /* STRING */ 
//// word|=||""
   word = "";
//// Dim|bvar|As|Variable
   var bvar = {type:'',name:'',jsname:'',isConst:0,isArray:0,arraySize:0,typeId:0};  /* VARIABLE */ 
//// Dim|m|As|Method
   var m = {line:0,lastLine:0,type:'',returnType:'',name:'',uname:'',argc:0,args:'',jsname:'',sync:0,builtin:0,dynamic:0};  /* METHOD */ 
//// Dim|intdiv|As|Integer
   var intdiv = 0;  /* INTEGER */ 
//// Dim|stringLiteral|As|Integer
   var stringLiteral = 0;  /* INTEGER */ 
//// Dim|i|As|Integer
   var i = 0;  /* INTEGER */ 
//// i|=||1
   i = Math.round(  1 );
//// While|i|<=||Len(ex)
   var ___v000000008E = 0; ___l000000008D: while ( i <= (QB.func_Len(  ex))) { if (QB.halted()) { return; }___v000000008E++;   if (___v000000008E % 100 == 0) { await QB.autoLimit(); }
//// c|=||Mid$(ex|,||i|,||1)
      c = (QB.func_Mid(  ex,    i,    1));
//// If|c|=||Chr$(34)|Then
      if ( c ==  (QB.func_Chr(  34)) ) {
//// js|=||js|+||c
         js =  js +  c;
//// stringLiteral|=||Not|stringLiteral
         stringLiteral = Math.round( ~ stringLiteral );
//// ElseIf|stringLiteral|Then
      } else if ( stringLiteral) {
//// js|=||js|+||c
         js =  js +  c;
//// Else
      } else {
//// If|c|=||" "|Or|c|=||","|Or|i|=||Len(ex)|Then
         if ( c ==  " "  |  c ==  ","  |  i ==  (QB.func_Len(  ex)) ) {
//// If|i|=||Len(ex)|Then
            if ( i ==  (QB.func_Len(  ex)) ) {
//// word|=||word|+||c
               word =  word +  c;
//// End|If
            }
//// Dim|uword|As|String
            var uword = '';  /* STRING */ 
//// uword|=||UCase$(String.Trim(word))
            uword = (QB.func_UCase( (await String.func_Trim(  word))));
//// If|uword|=||"NOT"|Then
            if ( uword ==  "NOT" ) {
//// js|=||js|+||"~"
               js =  js + "~";
//// ElseIf|uword|=||"NEGATE"|Or|uword|=||"_NEGATE"|Then
            } else if ( uword ==  "NEGATE"  |  uword ==  "_NEGATE" ) {
//// js|=||js|+||"!"
               js =  js + "!";
//// ElseIf|uword|=||"AND"|Then
            } else if ( uword ==  "AND" ) {
//// js|=||js|+||" & "
               js =  js + " & ";
//// ElseIf|uword|=||"OR"|Then
            } else if ( uword ==  "OR" ) {
//// js|=||js|+||" | "
               js =  js + " | ";
//// ElseIf|uword|=||"ANDALSO"|Or|uword|=||"_ANDALSO"|Then
            } else if ( uword ==  "ANDALSO"  |  uword ==  "_ANDALSO" ) {
//// js|=||js|+||" && "
               js =  js + " && ";
//// ElseIf|uword|=||"ORELSE"|Or|uword|=||"_ORELSE"|Then
            } else if ( uword ==  "ORELSE"  |  uword ==  "_ORELSE" ) {
//// js|=||js|+||" || "
               js =  js + " || ";
//// ElseIf|uword|=||"MOD"|Then
            } else if ( uword ==  "MOD" ) {
//// js|=||js|+||" % "
               js =  js + " % ";
//// ElseIf|uword|=||"XOR"|Then
            } else if ( uword ==  "XOR" ) {
//// js|=||js|+||" ^ "
               js =  js + " ^ ";
//// ElseIf|uword|=||"EQV"|Then
            } else if ( uword ==  "EQV" ) {
//// js|=||js|+||" === "
               js =  js + " === ";
//// AddWarning|lineNumber|,||"EQV bitwise operator is unsupported, replaced with boolean equivalence '==='"
               await sub_AddWarning(  lineNumber,   "EQV bitwise operator is unsupported, replaced with boolean equivalence '==='");
//// ElseIf|uword|=||"IMP"|Then
            } else if ( uword ==  "IMP" ) {
//// js|=||js|+||" | "
               js =  js + " | ";
//// AddError|lineNumber|,||"IMP operator is unsupported"
               await sub_AddError(  lineNumber,   "IMP operator is unsupported");
//// ElseIf|uword|=||"="|Then
            } else if ( uword ==  "=" ) {
//// js|=||js|+||" == "
               js =  js + " == ";
//// ElseIf|uword|=||"<>"|Then
            } else if ( uword ==  "<>" ) {
//// js|=||js|+||" != "
               js =  js + " != ";
//// ElseIf|uword|=||"^"|Then
            } else if ( uword ==  "^" ) {
//// js|=||js|+||" ** "
               js =  js + " ** ";
//// ElseIf|uword|=||"\\"|Then
            } else if ( uword ==  "\\" ) {
//// js|=||js|+||" \\ "
               js =  js + " \\ ";
//// intdiv|=||True
               intdiv = Math.round(  True );
//// ElseIf|String.StartsWith(uword|,||"&H")|Or|String.StartsWith(uword|,||"&O")|Or|String.StartsWith(uword|,||"&B")|Then
            } else if ((await String.func_StartsWith(  uword,   "&H"))  | (await String.func_StartsWith(  uword,   "&O"))  | (await String.func_StartsWith(  uword,   "&B")) ) {
//// js|=||js|+||" QB.func_Val('"|+||uword|+||"') "
               js =  js + " QB.func_Val('"  +  uword + "') ";
//// ElseIf|String.StartsWith(uword|,||"@")|Then
            } else if ((await String.func_StartsWith(  uword,   "@")) ) {
//// Dim|mref|As|String
               var mref = '';  /* STRING */ 
//// Dim|fres|As|Integer
               var fres = 0;  /* INTEGER */ 
//// mref|=||Mid$(String.Trim(word)|,||2)
               mref = (QB.func_Mid( (await String.func_Trim(  word)) ,    2));
//// fres|=||FindMethod(mref|,||m|,||"FUNCTION"|,||False)
               fres = Math.round( (await func_FindMethod(  mref,    m,   "FUNCTION" ,    False)) );
//// If|fres|<|1|Then
               if ( fres < 1) {
//// fres|=||FindMethod(mref|,||m|,||"SUB"|,||False)
                  fres = Math.round( (await func_FindMethod(  mref,    m,   "SUB" ,    False)) );
//// End|If
               }
//// If|fres|Then
               if ( fres) {
//// js|=||js|+||" "|+||m.jsname
                  js =  js + " "  +  m.jsname;
//// Else
               } else {
//// AddError|lineNumber|,||"Missing or invalid method reference ("|+||mref|+||")"
                  await sub_AddError(  lineNumber,   "Missing or invalid method reference ("  +  mref + ")");
//// End|If
               }
//// Else
            } else {
//// Dim|memberRef|As|Integer
               var memberRef = 0;  /* INTEGER */ 
//// memberRef|=||IsMemberRef(word)
               memberRef = Math.round( (await func_IsMemberRef(  word)) );
//// If|Not|memberRef|AndAlso|FindVariable(word|,||bvar|,||False)|Then
               if (~ memberRef && (await func_FindVariable(  word,    bvar,    False)) ) {
//// js|=||js|+||" "|+||bvar.jsname
                  js =  js + " "  +  bvar.jsname;
//// Else
               } else {
//// If|FindMethod(word|,||m|,||"FUNCTION"|,||True)|Then
                  if ((await func_FindMethod(  word,    m,   "FUNCTION" ,    True)) ) {
//// If|m.name|<>||currentMethod|Then
                     if ( m.name !=   currentMethod) {
//// js|=||js|+||CallMethod$(m)|+||"()"
                        js =  js + (await func_CallMethod(  m))  + "()";
//// Else
                     } else {
//// js|=||js|+||" "|+||word
                        js =  js + " "  +  word;
//// End|If
                     }
//// Else
                  } else {
//// If|Not|memberRef|AndAlso|FindVariable(word|,||bvar|,||True)|Then
                     if (~ memberRef && (await func_FindVariable(  word,    bvar,    True)) ) {
//// js|=||js|+||" "|+||bvar.jsname
                        js =  js + " "  +  bvar.jsname;
//// Else
                     } else {
//// Dim|varname|As|String
                        var varname = '';  /* STRING */ 
//// varname|=||String.Trim(word)
                        varname = (await String.func_Trim(  word));
//// If|Not|memberRef|AndAlso|IsValidVarname(varname)|Then
                        if (~ memberRef && (await func_IsValidVarname(  varname)) ) {
//// Dim|dt|As|String
                           var dt = '';  /* STRING */ 
//// dt|=||DataTypeFromName(varname)
                           dt = (await func_DataTypeFromName(  varname));
//// If|optionExplicit|Then
                           if ( optionExplicit) {
//// AddError|lineNumber|,||"Variable '"|+||RemoveSuffix(varname)|+||"' ("|+||dt|+||") not defined"
                              await sub_AddError(  lineNumber,   "Variable '"  + (await func_RemoveSuffix(  varname))  + "' ("  +  dt + ") not defined");
//// Else
                           } else {
//// RegisterImplicitVar|varname|,||dt|,||""|,||lineNumber
                              await sub_RegisterImplicitVar(  varname,    dt,   "" ,    lineNumber);
//// If|FindVariable(varname|,||bvar|,||False)|Then
                              if ((await func_FindVariable(  varname,    bvar,    False)) ) {
//// js|=||js|+||" "|+||bvar.jsname
                                 js =  js + " "  +  bvar.jsname;
//// Else
                              } else {
//// AddError|i|,||"Implicit variable declaration error"
                                 await sub_AddError(  i,   "Implicit variable declaration error");
//// End|If
                              }
//// End|If
                           }
//// Else
                        } else {
//// js|=||js|+||" "|+||RemoveSuffix(word)
                           js =  js + " "  + (await func_RemoveSuffix(  word));
//// End|If
                        }
//// End|If
                     }
//// End|If
                  }
//// End|If
               }
//// End|If
            }
//// If|c|=||","|And|i|<>||Len(ex)|Then
            if ( c ==  ","  &  i !=  (QB.func_Len(  ex)) ) {
//// js|=||js|+||","
               js =  js + ",";
//// End|If
            }
//// word|=||""
            word = "";
//// ElseIf|c|=||"("|Then
         } else if ( c ==  "(" ) {
//// Dim|done|As|Integer
            var done = 0;  /* INTEGER */ 
//// done|=||False
            done = Math.round(  False );
//// Dim|pcount|As|Integer
            var pcount = 0;  /* INTEGER */ 
//// pcount|=||0
            pcount = Math.round(  0 );
//// Dim|c2|As|String
            var c2 = '';  /* STRING */ 
//// Dim|ex2|As|String
            var ex2 = '';  /* STRING */ 
//// ex2|=||""
            ex2 = "";
//// Dim|stringLiteral2|As|Integer
            var stringLiteral2 = 0;  /* INTEGER */ 
//// stringLiteral2|=||False
            stringLiteral2 = Math.round(  False );
//// i|=||i|+||1
            i = Math.round(  i +  1 );
//// While|Not|done|And|i|<=||Len(ex)
            var ___v0000000090 = 0; ___l000000008F: while (~ done &  i <= (QB.func_Len(  ex))) { if (QB.halted()) { return; }___v0000000090++;   if (___v0000000090 % 100 == 0) { await QB.autoLimit(); }
//// c2|=||Mid$(ex|,||i|,||1)
               c2 = (QB.func_Mid(  ex,    i,    1));
//// If|c2|=||Chr$(34)|Then
               if ( c2 ==  (QB.func_Chr(  34)) ) {
//// stringLiteral2|=||Not|stringLiteral2
                  stringLiteral2 = Math.round( ~ stringLiteral2 );
//// ElseIf|Not|stringLiteral2|And|c2|=||"("|Then
               } else if (~ stringLiteral2 &  c2 ==  "(" ) {
//// pcount|=||pcount|+||1
                  pcount = Math.round(  pcount +  1 );
//// ElseIf|Not|stringLiteral2|And|c2|=||")"|Then
               } else if (~ stringLiteral2 &  c2 ==  ")" ) {
//// If|pcount|=||0|Then
                  if ( pcount ==   0) {
//// done|=||True
                     done = Math.round(  True );
//// Else
                  } else {
//// pcount|=||pcount|-||1
                     pcount = Math.round(  pcount -  1 );
//// End|If
                  }
//// End|If
               }
//// If|Not|done|Then
               if (~ done) {
//// ex2|=||ex2|+||c2
                  ex2 =  ex2 +  c2;
//// i|=||i|+||1
                  i = Math.round(  i +  1 );
//// End|If
               }
//// Wend
            }
//// Dim|fneg|As|String
            var fneg = '';  /* STRING */ 
//// fneg|=||""
            fneg = "";
//// If|Len(word)|>|0|Then
            if ((QB.func_Len(  word))  > 0) {
//// If|Left$(word|,||1)|=||"-"|Then
               if ((QB.func_Left(  word,    1))  ==  "-" ) {
//// fneg|=||"-"
                  fneg = "-";
//// word|=||Mid$(word|,||2)
                  word = (QB.func_Mid(  word,    2));
//// End|If
               }
//// End|If
            }
//// memberRef|=||IsMemberRef(word)
            memberRef = Math.round( (await func_IsMemberRef(  word)) );
//// If|Not|memberRef|AndAlso|FindVariable(word|,||bvar|,||True)|Then
            if (~ memberRef && (await func_FindVariable(  word,    bvar,    True)) ) {
//// If|String.Trim(ex2)|=||""|Then
               if ((await String.func_Trim(  ex2))  ==  "" ) {
//// js|=||js|+||fneg|+||bvar.jsname
                  js =  js +  fneg +  bvar.jsname;
//// Else
               } else {
//// js|=||js|+||fneg|+||"QB.arrayValue("|+||bvar.jsname|+||", ["|+||ConvertExpression(ex2|,||lineNumber)|+||"]).value"
                  js =  js +  fneg + "QB.arrayValue("  +  bvar.jsname + ", ["  + (await func_ConvertExpression(  ex2,    lineNumber))  + "]).value";
//// End|If
               }
//// ElseIf|FindMethod(word|,||m|,||"FUNCTION"|,||True)|Then
            } else if ((await func_FindMethod(  word,    m,   "FUNCTION" ,    True)) ) {
//// js|=||js|+||fneg|+||"("|+||CallMethod(m)|+||"("|+||ConvertMethodParams(ex2|,||lineNumber)|+||"))"
               js =  js +  fneg + "("  + (await func_CallMethod(  m))  + "("  + (await func_ConvertMethodParams(  ex2,    lineNumber))  + "))";
//// Else
            } else {
//// varname|=||String.Trim(word)
               varname = (await String.func_Trim(  word));
//// If|varname|<>||""|Then
               if ( varname !=  "" ) {
//// If|optionExplicit|Or|optionExplicitArray|Then
                  if ( optionExplicit |  optionExplicitArray) {
//// AddError|lineNumber|,||"Missing function or array ["|+||word|+||"]"
                     await sub_AddError(  lineNumber,   "Missing function or array ["  +  word + "]");
//// js|=||js|+||fneg|+||"("|+||ConvertExpression(ex2|,||lineNumber)|+||")"
                     js =  js +  fneg + "("  + (await func_ConvertExpression(  ex2,    lineNumber))  + ")";
//// ElseIf|memberRef|Then
                  } else if ( memberRef) {
//// js|=||js|+||fneg|+||"QB.arrayValue("|+||varname|+||", ["|+||ConvertExpression(ex2|,||lineNumber)|+||"]).value"
                     js =  js +  fneg + "QB.arrayValue("  +  varname + ", ["  + (await func_ConvertExpression(  ex2,    lineNumber))  + "]).value";
//// Else
                  } else {
//// ReDim|params(0)|As|String
                     var params = QB.initArray([{l:0,u: 0}], '');  /* STRING */ 
//// Dim|As|String|arraySize
                     var arraySize = '';  /* STRING */ 
//// Dim|As|Integer|argc|,||ai
                     var argc = 0;  /* INTEGER */ var ai = 0;  /* INTEGER */ 
//// argc|=||ListSplit(ex2|,||params())
                     argc = Math.round( (await func_ListSplit(  ex2,   params)) );
//// arraySize|=||"10"
                     arraySize = "10";
//// For|ai|=||2|To|argc
                     var ___v0000000092 = 0; ___l0000000091: for ( ai=  2; (1 > 0) ? ( ai <=  argc) : ( ai >=  argc);  ai+=1) { if (QB.halted()) { return; } ___v0000000092++;   if (___v0000000092 % 100 == 0) { await QB.autoLimit(); }
//// arraySize|=||arraySize|+||", 10"
                        arraySize =  arraySize + ", 10";
//// Next|ai
                     } 
//// dt|=||DataTypeFromName(varname)
                     dt = (await func_DataTypeFromName(  varname));
//// RegisterImplicitVar|varname|,||dt|,||arraySize|,||lineNumber
                     await sub_RegisterImplicitVar(  varname,    dt,    arraySize,    lineNumber);
//// If|FindVariable(varname|,||bvar|,||True)|Then
                     if ((await func_FindVariable(  varname,    bvar,    True)) ) {
//// If|String.Trim(ex2)|=||""|Then
                        if ((await String.func_Trim(  ex2))  ==  "" ) {
//// js|=||js|+||fneg|+||bvar.jsname
                           js =  js +  fneg +  bvar.jsname;
//// Else
                        } else {
//// js|=||js|+||fneg|+||"QB.arrayValue("|+||bvar.jsname|+||", ["|+||ConvertExpression(ex2|,||lineNumber)|+||"]).value"
                           js =  js +  fneg + "QB.arrayValue("  +  bvar.jsname + ", ["  + (await func_ConvertExpression(  ex2,    lineNumber))  + "]).value";
//// End|If
                        }
//// Else
                     } else {
//// AddError|i|,||"Implicit variable declaration error"
                        await sub_AddError(  i,   "Implicit variable declaration error");
//// End|If
                     }
//// End|If
                  }
//// Else
               } else {
//// js|=||js|+||fneg|+||"("|+||ConvertExpression(ex2|,||lineNumber)|+||")"
                  js =  js +  fneg + "("  + (await func_ConvertExpression(  ex2,    lineNumber))  + ")";
//// End|If
               }
//// End|If
            }
//// word|=||""
            word = "";
//// Else
         } else {
//// word|=||word|+||c
            word =  word +  c;
//// End|If
         }
//// End|If
      }
//// i|=||i|+||1
      i = Math.round(  i +  1 );
//// Wend
   }
//// If|intdiv|Then
   if ( intdiv) {
//// js|=||ConvertIntDiv(js)
      js = (await func_ConvertIntDiv(  js));
//// End|If
   }
//// ConvertExpression|=||js
   ConvertExpression =  js;
return ConvertExpression;
}
async function func_ConvertIntDiv(s/*STRING*/) {
if (QB.halted()) { return; }; 
var ConvertIntDiv = null;
/* implicit variables: */ 
//// Dim|As|Integer|idx|,||sidx|,||eidx|,||smode|,||qmode|,||pcount|,||ci
   var idx = 0;  /* INTEGER */ var sidx = 0;  /* INTEGER */ var eidx = 0;  /* INTEGER */ var smode = 0;  /* INTEGER */ var qmode = 0;  /* INTEGER */ var pcount = 0;  /* INTEGER */ var ci = 0;  /* INTEGER */ 
//// Dim|As|String|c
   var c = '';  /* STRING */ 
//// idx|=||InStr(s|,||"\\")
   idx = Math.round( (QB.func_InStr(  s,   "\\")) );
//// While|idx|>|0
   var ___v0000000094 = 0; ___l0000000093: while ( idx > 0) { if (QB.halted()) { return; }___v0000000094++;   if (___v0000000094 % 100 == 0) { await QB.autoLimit(); }
//// smode|=||0
      smode = Math.round(  0 );
//// qmode|=||0
      qmode = Math.round(  0 );
//// pcount|=||0
      pcount = Math.round(  0 );
//// For|sidx|=||idx|-||1|To|1|Step|-|1
      var ___v0000000096 = 0; ___l0000000095: for ( sidx=  idx -  1; ( - 1 > 0) ? ( sidx <=  1) : ( sidx >=  1);  sidx+= - 1) { if (QB.halted()) { return; } ___v0000000096++;   if (___v0000000096 % 100 == 0) { await QB.autoLimit(); }
//// c|=||Mid$(s|,||sidx|,||1)
         c = (QB.func_Mid(  s,    sidx,    1));
//// If|c|=||" "|Then
         if ( c ==  " " ) {
//// If|smode|=||0|Then
            if ( smode ==   0) {
//// ElseIf|smode|=||1|Then
            } else if ( smode ==   1) {
//// If|pcount|<=||0|Then
               if ( pcount <=  0) {
//// For|ci|=||sidx|-||1|To|1|Step|-|1
                  var ___v0000000098 = 0; ___l0000000097: for ( ci=  sidx -  1; ( - 1 > 0) ? ( ci <=  1) : ( ci >=  1);  ci+= - 1) { if (QB.halted()) { return; } ___v0000000098++;   if (___v0000000098 % 100 == 0) { await QB.autoLimit(); }
//// c|=||Mid$(s|,||ci|,||1)
                     c = (QB.func_Mid(  s,    ci,    1));
//// If|c|<>||" "|Then
                     if ( c !=  " " ) {
//// If|c|=||"-"|Then
                        if ( c ==  "-" ) {
//// sidx|=||ci
                           sidx = Math.round(  ci );
//// End|If
                        }
//// Exit|For
                        break ___l0000000097;
//// End|If
                     }
//// Next|ci
                  } 
//// Exit|For
                  break ___l0000000095;
//// End|If
               }
//// smode|=||0
               smode = Math.round(  0 );
//// End|If
            }
//// Else
         } else {
//// If|smode|=||0|Then
            if ( smode ==   0) {
//// smode|=||1
               smode = Math.round(  1 );
//// End|If
            }
//// If|c|=||Chr$(34)|Then
            if ( c ==  (QB.func_Chr(  34)) ) {
//// qmode|=||Not|qmode
               qmode = Math.round( ~ qmode );
//// ElseIf|c|=||")"|And|Not|qmode|Then
            } else if ( c ==  ")"  & ~ qmode) {
//// pcount|=||pcount|+||1
               pcount = Math.round(  pcount +  1 );
//// ElseIf|c|=||"("|And|Not|qmode|Then
            } else if ( c ==  "("  & ~ qmode) {
//// pcount|=||pcount|-||1
               pcount = Math.round(  pcount -  1 );
//// End|If
            }
//// End|If
         }
//// Next|sidx
      } 
//// pcount|=||Abs(pcount)
      pcount = Math.round( (QB.func_Abs(  pcount)) );
//// smode|=||0
      smode = Math.round(  0 );
//// qmode|=||0
      qmode = Math.round(  0 );
//// For|eidx|=||idx|+||1|To|Len(s)
      var ___v000000009A = 0; ___l0000000099: for ( eidx=  idx +  1; (1 > 0) ? ( eidx <= (QB.func_Len(  s))) : ( eidx >= (QB.func_Len(  s)));  eidx+=1) { if (QB.halted()) { return; } ___v000000009A++;   if (___v000000009A % 100 == 0) { await QB.autoLimit(); }
//// c|=||Mid$(s|,||eidx|,||1)
         c = (QB.func_Mid(  s,    eidx,    1));
//// If|c|=||" "|Or|c|=||"-"|Then
         if ( c ==  " "  |  c ==  "-" ) {
//// If|smode|=||0|Then
            if ( smode ==   0) {
//// ElseIf|smode|=||1|Then
            } else if ( smode ==   1) {
//// If|pcount|=||0|Then
               if ( pcount ==   0) {
//// Exit|For
                  break ___l0000000099;
//// End|If
               }
//// smode|=||0
               smode = Math.round(  0 );
//// End|If
            }
//// Else
         } else {
//// If|smode|=||0|Then
            if ( smode ==   0) {
//// smode|=||1
               smode = Math.round(  1 );
//// End|If
            }
//// If|c|=||Chr$(34)|Then
            if ( c ==  (QB.func_Chr(  34)) ) {
//// qmode|=||Not|qmode
               qmode = Math.round( ~ qmode );
//// ElseIf|c|=||")"|And|Not|qmode|Then
            } else if ( c ==  ")"  & ~ qmode) {
//// pcount|=||pcount|-||1
               pcount = Math.round(  pcount -  1 );
//// ElseIf|c|=||"("|And|Not|qmode|Then
            } else if ( c ==  "("  & ~ qmode) {
//// pcount|=||pcount|+||1
               pcount = Math.round(  pcount +  1 );
//// End|If
            }
//// End|If
         }
//// Next|eidx
      } 
//// s|=||Left$(s|,||sidx)|+||" QB.func_Fix(QB.func_Cint("|+||Mid$(s|,||sidx|+||1|,||idx|-||sidx|-||1)|+||") / QB.func_Cint("|+||Mid$(s|,||idx|+||1|,||eidx|-||idx|-||1)|+||"))"|+||Mid$(s|,||eidx)
      s = (QB.func_Left(  s,    sidx))  + " QB.func_Fix(QB.func_Cint("  + (QB.func_Mid(  s,    sidx +  1,    idx -  sidx -  1))  + ") / QB.func_Cint("  + (QB.func_Mid(  s,    idx +  1,    eidx -  idx -  1))  + "))"  + (QB.func_Mid(  s,    eidx));
//// idx|=||InStr(s|,||"\\")
      idx = Math.round( (QB.func_InStr(  s,   "\\")) );
//// Wend
   }
//// ConvertIntDiv|=||s
   ConvertIntDiv =  s;
return ConvertIntDiv;
}
async function func_ConvertMethodParams(args/*STRING*/,lineNumber/*INTEGER*/) {
if (QB.halted()) { return; }; lineNumber = Math.round(lineNumber); 
var ConvertMethodParams = null;
/* implicit variables: */ 
//// Dim|js|As|String
   var js = '';  /* STRING */ 
//// ReDim|params(0)|As|String
   var params = QB.initArray([{l:0,u: 0}], '');  /* STRING */ 
//// Dim|argc|As|Integer
   var argc = 0;  /* INTEGER */ 
//// argc|=||ListSplit(args|,||params())
   argc = Math.round( (await func_ListSplit(  args,   params)) );
//// Dim|i|As|Integer
   var i = 0;  /* INTEGER */ 
//// For|i|=||1|To|argc
   var ___v000000009C = 0; ___l000000009B: for ( i=  1; (1 > 0) ? ( i <=  argc) : ( i >=  argc);  i+=1) { if (QB.halted()) { return; } ___v000000009C++;   if (___v000000009C % 100 == 0) { await QB.autoLimit(); }
//// If|i|>|1|Then
      if ( i > 1) {
//// js|=||js|+||","
         js =  js + ",";
//// End|If
      }
//// If|String.Trim(params(i))|=||""|Then
      if ((await String.func_Trim( QB.arrayValue(params, [ i]).value))  ==  "" ) {
//// js|=||js|+||" undefined"
         js =  js + " undefined";
//// Else
      } else {
//// js|=||js|+||" "|+||ConvertExpression(params(i)|,||lineNumber)
         js =  js + " "  + (await func_ConvertExpression( QB.arrayValue(params, [ i]).value ,    lineNumber));
//// End|If
      }
//// Next|i
   } 
//// ConvertMethodParams|=||js
   ConvertMethodParams =  js;
return ConvertMethodParams;
}
async function func_CallMethod(m/*METHOD*/) {
if (QB.halted()) { return; }; 
var CallMethod = null;
/* implicit variables: */ 
//// Dim|js|As|String
   var js = '';  /* STRING */ 
//// If|m.sync|Then
   if ( m.sync) {
//// js|=||"await "
      js = "await ";
//// End|If
   }
//// js|=||js|+||m.jsname
   js =  js +  m.jsname;
//// CallMethod|=||js
   CallMethod =  js;
return CallMethod;
}
async function func_FindVariable(varname/*STRING*/,bvar/*VARIABLE*/,isArray/*INTEGER*/) {
if (QB.halted()) { return; }; isArray = Math.round(isArray); 
var FindVariable = null;
/* implicit variables: */ 
//// Dim|found|As|Integer
   var found = 0;  /* INTEGER */ 
//// found|=||False
   found = Math.round(  False );
//// Dim|i|As|Integer
   var i = 0;  /* INTEGER */ 
//// Dim|fvarname|As|String
   var fvarname = '';  /* STRING */ 
//// fvarname|=||String.Trim(UCase$(RemoveSuffix(varname)))
   fvarname = (await String.func_Trim( (QB.func_UCase( (await func_RemoveSuffix(  varname))))));
//// For|i|=||1|To|UBound(localVars)
   var ___v000000009E = 0; ___l000000009D: for ( i=  1; (1 > 0) ? ( i <= (QB.func_UBound(  localVars))) : ( i >= (QB.func_UBound(  localVars)));  i+=1) { if (QB.halted()) { return; } ___v000000009E++;   if (___v000000009E % 100 == 0) { await QB.autoLimit(); }
//// If|localVars(i).isArray|=||isArray|And|UCase$(localVars(i).name)|=||fvarname|Then
      if (QB.arrayValue(localVars, [ i]).value .isArray ==   isArray & (QB.func_UCase( QB.arrayValue(localVars, [ i]).value .name))  ==   fvarname) {
//// found|=||True
         found = Math.round(  True );
//// bvar.type|=||localVars(i).type
         bvar.type = QB.arrayValue(localVars, [ i]).value .type;
//// bvar.name|=||localVars(i).name
         bvar.name = QB.arrayValue(localVars, [ i]).value .name;
//// bvar.jsname|=||localVars(i).jsname
         bvar.jsname = QB.arrayValue(localVars, [ i]).value .jsname;
//// bvar.isConst|=||localVars(i).isConst
         bvar.isConst = Math.round( QB.arrayValue(localVars, [ i]).value .isConst );
//// bvar.isArray|=||localVars(i).isArray
         bvar.isArray = Math.round( QB.arrayValue(localVars, [ i]).value .isArray );
//// bvar.arraySize|=||localVars(i).arraySize
         bvar.arraySize = Math.round( QB.arrayValue(localVars, [ i]).value .arraySize );
//// bvar.typeId|=||localVars(i).typeId
         bvar.typeId = Math.round( QB.arrayValue(localVars, [ i]).value .typeId );
//// Exit|For
         break ___l000000009D;
//// End|If
      }
//// Next|i
   } 
//// If|Not|found|Then
   if (~ found) {
//// For|i|=||1|To|UBound(globalVars)
      var ___v00000000A0 = 0; ___l000000009F: for ( i=  1; (1 > 0) ? ( i <= (QB.func_UBound(  globalVars))) : ( i >= (QB.func_UBound(  globalVars)));  i+=1) { if (QB.halted()) { return; } ___v00000000A0++;   if (___v00000000A0 % 100 == 0) { await QB.autoLimit(); }
//// If|globalVars(i).isArray|=||isArray|And|UCase$(globalVars(i).name)|=||fvarname|Then
         if (QB.arrayValue(globalVars, [ i]).value .isArray ==   isArray & (QB.func_UCase( QB.arrayValue(globalVars, [ i]).value .name))  ==   fvarname) {
//// found|=||True
            found = Math.round(  True );
//// bvar.type|=||globalVars(i).type
            bvar.type = QB.arrayValue(globalVars, [ i]).value .type;
//// bvar.name|=||globalVars(i).name
            bvar.name = QB.arrayValue(globalVars, [ i]).value .name;
//// bvar.jsname|=||globalVars(i).jsname
            bvar.jsname = QB.arrayValue(globalVars, [ i]).value .jsname;
//// bvar.isConst|=||globalVars(i).isConst
            bvar.isConst = Math.round( QB.arrayValue(globalVars, [ i]).value .isConst );
//// bvar.isArray|=||globalVars(i).isArray
            bvar.isArray = Math.round( QB.arrayValue(globalVars, [ i]).value .isArray );
//// bvar.arraySize|=||globalVars(i).arraySize
            bvar.arraySize = Math.round( QB.arrayValue(globalVars, [ i]).value .arraySize );
//// bvar.typeId|=||globalVars(i).typeId
            bvar.typeId = Math.round( QB.arrayValue(globalVars, [ i]).value .typeId );
//// Exit|For
            break ___l000000009F;
//// End|If
         }
//// Next|i
      } 
//// End|If
   }
//// FindVariable|=||found
   FindVariable =  found;
return FindVariable;
}
async function func_FindMethod(mname/*STRING*/,m/*METHOD*/,t/*STRING*/,includeBuiltIn/*INTEGER*/) {
if (QB.halted()) { return; }; includeBuiltIn = Math.round(includeBuiltIn); 
var FindMethod = null;
/* implicit variables: */ 
//// Dim|umname|As|String
   var umname = '';  /* STRING */ 
//// umname|=||String.Trim(UCase$(RemoveSuffix(mname)))
   umname = (await String.func_Trim( (QB.func_UCase( (await func_RemoveSuffix(  mname))))));
//// Dim|found|As|Integer
   var found = 0;  /* INTEGER */ 
//// found|=||0
   found = Math.round(  0 );
//// Dim|i|As|Integer
   var i = 0;  /* INTEGER */ 
//// For|i|=||1|To|UBound(localMethods)
   var ___v00000000A2 = 0; ___l00000000A1: for ( i=  1; (1 > 0) ? ( i <= (QB.func_UBound(  localMethods))) : ( i >= (QB.func_UBound(  localMethods)));  i+=1) { if (QB.halted()) { return; } ___v00000000A2++;   if (___v00000000A2 % 100 == 0) { await QB.autoLimit(); }
//// If|localMethods(i).uname|=||umname|Then
      if (QB.arrayValue(localMethods, [ i]).value .uname ==   umname) {
//// found|=||True
         found = Math.round(  True );
//// m.line|=||localMethods(i).line
         m.line = Math.round( QB.arrayValue(localMethods, [ i]).value .line );
//// m.type|=||localMethods(i).type
         m.type = QB.arrayValue(localMethods, [ i]).value .type;
//// m.returnType|=||localMethods(i).returnType
         m.returnType = QB.arrayValue(localMethods, [ i]).value .returnType;
//// m.name|=||localMethods(i).name
         m.name = QB.arrayValue(localMethods, [ i]).value .name;
//// m.jsname|=||localMethods(i).jsname
         m.jsname = QB.arrayValue(localMethods, [ i]).value .jsname;
//// m.uname|=||localMethods(i).uname
         m.uname = QB.arrayValue(localMethods, [ i]).value .uname;
//// m.argc|=||localMethods(i).argc
         m.argc = Math.round( QB.arrayValue(localMethods, [ i]).value .argc );
//// m.args|=||localMethods(i).args
         m.args = QB.arrayValue(localMethods, [ i]).value .args;
//// m.sync|=||localMethods(i).sync
         m.sync = Math.round( QB.arrayValue(localMethods, [ i]).value .sync );
//// found|=||i
         found = Math.round(  i );
//// Exit|For
         break ___l00000000A1;
//// End|If
      }
//// Next|i
   } 
//// If|Not|found|Then
   if (~ found) {
//// For|i|=||1|To|UBound(methods)
      var ___v00000000A4 = 0; ___l00000000A3: for ( i=  1; (1 > 0) ? ( i <= (QB.func_UBound(  methods))) : ( i >= (QB.func_UBound(  methods)));  i+=1) { if (QB.halted()) { return; } ___v00000000A4++;   if (___v00000000A4 % 100 == 0) { await QB.autoLimit(); }
//// If|(Not|includeBuiltIn)|And|methods(i).builtin|Then
         if ((~ includeBuiltIn)  & QB.arrayValue(methods, [ i]).value .builtin) {
//// ElseIf|methods(i).uname|=||umname|And|methods(i).type|=||t|Then
         } else if (QB.arrayValue(methods, [ i]).value .uname ==   umname & QB.arrayValue(methods, [ i]).value .type ==   t) {
//// found|=||True
            found = Math.round(  True );
//// m.line|=||methods(i).line
            m.line = Math.round( QB.arrayValue(methods, [ i]).value .line );
//// m.type|=||methods(i).type
            m.type = QB.arrayValue(methods, [ i]).value .type;
//// m.returnType|=||methods(i).returnType
            m.returnType = QB.arrayValue(methods, [ i]).value .returnType;
//// m.name|=||methods(i).name
            m.name = QB.arrayValue(methods, [ i]).value .name;
//// m.jsname|=||methods(i).jsname
            m.jsname = QB.arrayValue(methods, [ i]).value .jsname;
//// m.uname|=||methods(i).uname
            m.uname = QB.arrayValue(methods, [ i]).value .uname;
//// m.argc|=||methods(i).argc
            m.argc = Math.round( QB.arrayValue(methods, [ i]).value .argc );
//// m.args|=||methods(i).args
            m.args = QB.arrayValue(methods, [ i]).value .args;
//// m.sync|=||methods(i).sync
            m.sync = Math.round( QB.arrayValue(methods, [ i]).value .sync );
//// found|=||i
            found = Math.round(  i );
//// Exit|For
            break ___l00000000A3;
//// End|If
         }
//// Next|i
      } 
//// If|Not|found|Then
      if (~ found) {
//// For|i|=||1|To|UBound(exportMethods)
         var ___v00000000A6 = 0; ___l00000000A5: for ( i=  1; (1 > 0) ? ( i <= (QB.func_UBound(  exportMethods))) : ( i >= (QB.func_UBound(  exportMethods)));  i+=1) { if (QB.halted()) { return; } ___v00000000A6++;   if (___v00000000A6 % 100 == 0) { await QB.autoLimit(); }
//// If|exportMethods(i).uname|=||umname|And|exportMethods(i).type|=||t|Then
            if (QB.arrayValue(exportMethods, [ i]).value .uname ==   umname & QB.arrayValue(exportMethods, [ i]).value .type ==   t) {
//// found|=||True
               found = Math.round(  True );
//// m.line|=||exportMethods(i).line
               m.line = Math.round( QB.arrayValue(exportMethods, [ i]).value .line );
//// m.type|=||exportMethods(i).type
               m.type = QB.arrayValue(exportMethods, [ i]).value .type;
//// m.returnType|=||exportMethods(i).returnType
               m.returnType = QB.arrayValue(exportMethods, [ i]).value .returnType;
//// m.name|=||exportMethods(i).name
               m.name = QB.arrayValue(exportMethods, [ i]).value .name;
//// m.jsname|=||exportMethods(i).jsname
               m.jsname = QB.arrayValue(exportMethods, [ i]).value .jsname;
//// m.uname|=||exportMethods(i).uname
               m.uname = QB.arrayValue(exportMethods, [ i]).value .uname;
//// m.argc|=||exportMethods(i).argc
               m.argc = Math.round( QB.arrayValue(exportMethods, [ i]).value .argc );
//// m.args|=||exportMethods(i).args
               m.args = QB.arrayValue(exportMethods, [ i]).value .args;
//// m.sync|=||exportMethods(i).sync
               m.sync = Math.round( QB.arrayValue(exportMethods, [ i]).value .sync );
//// found|=||i
               found = Math.round(  i );
//// Exit|For
               break ___l00000000A5;
//// End|If
            }
//// Next|i
         } 
//// End|If
      }
//// End|If
   }
//// FindMethod|=||found
   FindMethod =  found;
return FindMethod;
}
async function sub_ConvertMethods() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
//// AddJSLine|0|,||""
   await sub_AddJSLine(  0,   "");
//// Dim|i|As|Integer
   var i = 0;  /* INTEGER */ 
//// For|i|=||1|To|UBound(methods)
   var ___v00000000A8 = 0; ___l00000000A7: for ( i=  1; (1 > 0) ? ( i <= (QB.func_UBound(  methods))) : ( i >= (QB.func_UBound(  methods)));  i+=1) { if (QB.halted()) { return; } ___v00000000A8++;   if (___v00000000A8 % 100 == 0) { await QB.autoLimit(); }
//// If|(methods(i).line|<>||0)|Then
      if ((QB.arrayValue(methods, [ i]).value .line !=   0) ) {
//// Dim|lastLine|As|Integer
         var lastLine = 0;  /* INTEGER */ 
//// lastLine|=||methods(i).lastLine
         lastLine = Math.round( QB.arrayValue(methods, [ i]).value .lastLine );
//// If|lastLine|=||-|1|Then
         if ( lastLine ==   - 1) {
//// lastLine|=||methods(i|+||1).line|-||1
            lastLine = Math.round( QB.arrayValue(methods, [ i +  1]).value .line -  1 );
//// If|lastLine|<|0|Then
            if ( lastLine < 0) {
//// lastLine|=||UBound(lines)
               lastLine = Math.round( (QB.func_UBound(  lines)) );
//// End|If
            }
//// End|If
         }
//// ReDim|As|Method|localMethods(0)
         QB.resizeArray(localMethods, [{l:0,u: 0}], {line:0,lastLine:0,type:'',returnType:'',name:'',uname:'',argc:0,args:'',jsname:'',sync:0,builtin:0,dynamic:0}, false);  /* METHOD */ 
//// ReDim|As|Variable|localVars(0)
         QB.resizeArray(localVars, [{l:0,u: 0}], {type:'',name:'',jsname:'',isConst:0,isArray:0,arraySize:0,typeId:0}, false);  /* VARIABLE */ 
//// Dim|intConv|As|String
         var intConv = '';  /* STRING */ 
//// intConv|=||""
         intConv = "";
//// Dim|methodDec|As|String
         var methodDec = '';  /* STRING */ 
//// methodDec|=||"async function "|+||methods(i).jsname|+||"("
         methodDec = "async function "  + QB.arrayValue(methods, [ i]).value .jsname + "(";
//// If|methods(i).argc|>|0|Then
         if (QB.arrayValue(methods, [ i]).value .argc > 0) {
//// ReDim|As|String|args(0)
            var args = QB.initArray([{l:0,u: 0}], '');  /* STRING */ 
//// Dim|c|As|Integer
            var c = 0;  /* INTEGER */ 
//// c|=||Split(methods(i).args|,||","|,||args())
            c = Math.round( (await func_Split( QB.arrayValue(methods, [ i]).value .args,   "," ,   args)) );
//// Dim|a|As|Integer
            var a = 0;  /* INTEGER */ 
//// For|a|=||1|To|c
            var ___v00000000AA = 0; ___l00000000A9: for ( a=  1; (1 > 0) ? ( a <=  c) : ( a >=  c);  a+=1) { if (QB.halted()) { return; } ___v00000000AA++;   if (___v00000000AA % 100 == 0) { await QB.autoLimit(); }
//// Dim|v|As|Integer
               var v = 0;  /* INTEGER */ 
//// ReDim|As|String|parts(0)
               var parts = QB.initArray([{l:0,u: 0}], '');  /* STRING */ 
//// v|=||Split(args(a)|,||":"|,||parts())
               v = Math.round( (await func_Split( QB.arrayValue(args, [ a]).value ,   ":" ,   parts)) );
//// Dim|bvar|As|Variable
               var bvar = {type:'',name:'',jsname:'',isConst:0,isArray:0,arraySize:0,typeId:0};  /* VARIABLE */ 
//// bvar.name|=||RemoveSuffix(parts(1))
               bvar.name = (await func_RemoveSuffix( QB.arrayValue(parts, [ 1]).value));
//// bvar.type|=||NormalizeType(parts(2))
               bvar.type = (await func_NormalizeType( QB.arrayValue(parts, [ 2]).value));
//// bvar.typeId|=||FindTypeId(bvar.type)
               bvar.typeId = Math.round( (await func_FindTypeId(  bvar.type)) );
//// If|parts(3)|=||"true"|Then
               if (QB.arrayValue(parts, [ 3]).value  ==  "true" ) {
//// bvar.isArray|=||True
                  bvar.isArray = Math.round(  True );
//// End|If
               }
//// bvar.jsname|=||""
               bvar.jsname = "";
//// AddVariable|bvar|,||localVars()
               await sub_AddVariable(  bvar,   localVars);
//// methodDec|=||methodDec|+||bvar.jsname|+||"/*"|+||parts(2)|+||"*/"
               methodDec =  methodDec +  bvar.jsname + "/*"  + QB.arrayValue(parts, [ 2]).value  + "*/";
//// If|a|<|c|Then
               if ( a < c) {
//// methodDec|=||methodDec|+||","
                  methodDec =  methodDec + ",";
//// End|If
               }
//// If|Not|bvar.isArray|Then
               if (~ bvar.isArray) {
//// Dim|typeName|As|String
                  var typeName = '';  /* STRING */ 
//// typeName|=||UCase$(bvar.type)
                  typeName = (QB.func_UCase(  bvar.type));
//// If|typeName|=||"_BIT"|Or|typeName|=||"_UNSIGNED _BIT"|Or|typeName|=||"_BYTE"|Or|typeName|=||"_UNSIGNED _BYTE"|Or|typeName|=||"INTEGER"|Or|typeName|=||"_UNSIGNED INTEGER"|Or|typeName|=||"LONG"|Or|typeName|=||"_UNSIGNED LONG"|Or|typeName|=||"_INTEGER64"|Or|typeName|=||"_UNSIGNED _INTEGER64"|Then
                  if ( typeName ==  "_BIT"  |  typeName ==  "_UNSIGNED _BIT"  |  typeName ==  "_BYTE"  |  typeName ==  "_UNSIGNED _BYTE"  |  typeName ==  "INTEGER"  |  typeName ==  "_UNSIGNED INTEGER"  |  typeName ==  "LONG"  |  typeName ==  "_UNSIGNED LONG"  |  typeName ==  "_INTEGER64"  |  typeName ==  "_UNSIGNED _INTEGER64" ) {
//// Dim|varIsArray|As|Integer
                     var varIsArray = 0;  /* INTEGER */ 
//// If|FindVariable(bvar.name|,||bvar|,||varIsArray)|Then
                     if ((await func_FindVariable(  bvar.name,    bvar,    varIsArray)) ) {
//// intConv|=||intConv|+||bvar.jsname|+||" = Math.round("|+||bvar.jsname|+||"); "
                        intConv =  intConv +  bvar.jsname + " = Math.round("  +  bvar.jsname + "); ";
//// End|If
                     }
//// ElseIf|typeName|=||"FUNCTION"|Or|typeName|=||"SUB"|Then
                  } else if ( typeName ==  "FUNCTION"  |  typeName ==  "SUB" ) {
//// Dim|m|As|Method
                     var m = {line:0,lastLine:0,type:'',returnType:'',name:'',uname:'',argc:0,args:'',jsname:'',sync:0,builtin:0,dynamic:0};  /* METHOD */ 
//// m.name|=||bvar.name
                     m.name =  bvar.name;
//// m.type|=||bvar.type
                     m.type =  bvar.type;
//// AddLocalMethod|m
                     await sub_AddLocalMethod(  m);
//// End|If
                  }
//// End|If
               }
//// Next|a
            } 
//// End|If
         }
//// methodDec|=||methodDec|+||") {"
         methodDec =  methodDec + ") {";
//// AddJSLine|methods(i).line|,||methodDec
         await sub_AddJSLine( QB.arrayValue(methods, [ i]).value .line,    methodDec);
//// AddJSLine|methods(i).line|,||"if (QB.halted()) { return; }; "|+||intConv
         await sub_AddJSLine( QB.arrayValue(methods, [ i]).value .line,   "if (QB.halted()) { return; }; "  +  intConv);
//// If|methods(i).type|=||"FUNCTION"|Then
         if (QB.arrayValue(methods, [ i]).value .type ==  "FUNCTION" ) {
//// AddJSLine|methods(i).line|,||"var "|+||RemoveSuffix(methods(i).name)|+||" = null;"
            await sub_AddJSLine( QB.arrayValue(methods, [ i]).value .line,   "var "  + (await func_RemoveSuffix( QB.arrayValue(methods, [ i]).value .name))  + " = null;");
//// Dim|fvar|As|Variable
            var fvar = {type:'',name:'',jsname:'',isConst:0,isArray:0,arraySize:0,typeId:0};  /* VARIABLE */ 
//// fvar.name|=||RemoveSuffix(methods(i).name)
            fvar.name = (await func_RemoveSuffix( QB.arrayValue(methods, [ i]).value .name));
//// fvar.type|=||DataTypeFromName(methods(i).name)
            fvar.type = (await func_DataTypeFromName( QB.arrayValue(methods, [ i]).value .name));
//// AddVariable|fvar|,||localVars()
            await sub_AddVariable(  fvar,   localVars);
//// End|If
         }
//// currentMethod|=||RemoveSuffix(methods(i).name)
         currentMethod = (await func_RemoveSuffix( QB.arrayValue(methods, [ i]).value .name));
//// ConvertLines|methods(i).line|+||1|,||lastLine|-||1|,||methods(i).name
         await sub_ConvertLines( QB.arrayValue(methods, [ i]).value .line +  1,    lastLine -  1,   QB.arrayValue(methods, [ i]).value .name);
//// If|methods(i).type|=||"FUNCTION"|Then
         if (QB.arrayValue(methods, [ i]).value .type ==  "FUNCTION" ) {
//// AddJSLine|lastLine|,||"return "|+||RemoveSuffix(methods(i).name)|+||";"
            await sub_AddJSLine(  lastLine,   "return "  + (await func_RemoveSuffix( QB.arrayValue(methods, [ i]).value .name))  + ";");
//// End|If
         }
//// AddJSLine|lastLine|,||"}"
         await sub_AddJSLine(  lastLine,   "}");
//// End|If
      }
//// Next|i
   } 
//// If|UBound(exportLines)|>|0|Then
   if ((QB.func_UBound(  exportLines))  > 0) {
//// AddJSLine|0|,||"return {"
      await sub_AddJSLine(  0,   "return {");
//// For|i|=||1|To|UBound(exportLines)
      var ___v00000000AC = 0; ___l00000000AB: for ( i=  1; (1 > 0) ? ( i <= (QB.func_UBound(  exportLines))) : ( i >= (QB.func_UBound(  exportLines)));  i+=1) { if (QB.halted()) { return; } ___v00000000AC++;   if (___v00000000AC % 100 == 0) { await QB.autoLimit(); }
//// AddJSLine|i|,||exportLines(i)
         await sub_AddJSLine(  i,   QB.arrayValue(exportLines, [ i]).value);
//// Next|i
      } 
//// AddJSLine|0|,||"};"
      await sub_AddJSLine(  0,   "};");
//// ReDim|exportLines(0)|As|String
      QB.resizeArray(exportLines, [{l:0,u: 0}], '', false);  /* STRING */ 
//// End|If
   }
}
async function sub_RegisterImports(sourceText/*STRING*/,parentModule/*OBJECT*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
//// ReDim|As|String|sourceLines(0)
   var sourceLines = QB.initArray([{l:0,u: 0}], '');  /* STRING */ 
//// Dim|rawJS
   var rawJS = 0;  /* SINGLE */ 
//// Dim|lcount|As|Integer
   var lcount = 0;  /* INTEGER */ 
//// Dim|i|As|Integer
   var i = 0;  /* INTEGER */ 
//// lcount|=||Split(sourceText|,||LF|,||sourceLines())
   lcount = Math.round( (await func_Split(  sourceText,    LF,   sourceLines)) );
//// For|i|=||1|To|lcount
   var ___v00000000AE = 0; ___l00000000AD: for ( i=  1; (1 > 0) ? ( i <=  lcount) : ( i >=  lcount);  i+=1) { if (QB.halted()) { return; } ___v00000000AE++;   if (___v00000000AE % 100 == 0) { await QB.autoLimit(); }
//// Dim|fline|As|String
      var fline = '';  /* STRING */ 
//// fline|=||sourceLines(i)
      fline = QB.arrayValue(sourceLines, [ i]).value;
//// If|String.StartsWith(LTrim$(UCase$(fline))|,||"IMPORT ")|Then
      if ((await String.func_StartsWith( (QB.func_LTrim( (QB.func_UCase(  fline)))) ,   "IMPORT ")) ) {
//// ReDim|parts(0)|As|String
         var parts = QB.initArray([{l:0,u: 0}], '');  /* STRING */ 
//// Dim|pcount|As|Integer
         var pcount = 0;  /* INTEGER */ 
//// pcount|=||SLSplit(fline|,||parts()|,||False)
         pcount = Math.round( (await func_SLSplit(  fline,   parts ,    False)) );
//// If|pcount|=||4|Then
         if ( pcount ==   4) {
//// Dim|sourceUrl|As|String
            var sourceUrl = '';  /* STRING */ 
//// Dim|importRes|As|FetchResponse
            var importRes = {ok:0,status:0,statusText:'',text:''};  /* FETCHRESPONSE */ 
//// sourceUrl|=||NormalizeImportPath(Mid$(parts(4)|,||2|,||Len(parts(4))|-||2)|,||parentModule)
            sourceUrl = (await func_NormalizeImportPath( (QB.func_Mid( QB.arrayValue(parts, [ 4]).value ,    2,   (QB.func_Len( QB.arrayValue(parts, [ 4]).value))  -  2)) ,    parentModule));
//// Dim|m|As|Module
            var m = {name:'',path:'',source:'',exportMethods:{},exportConsts:{},imports:{},processed:0};  /* MODULE */ 
//// m.path|=||sourceUrl
            m.path =  sourceUrl;
//// m.name|=||String.Replace(LCase$(sourceUrl)|,||"://"|,||"_")
            m.name = (await String.func_Replace( (QB.func_LCase(  sourceUrl)) ,   "://" ,   "_"));
//// m.name|=||String.Replace(m.name|,||"/"|,||"_")
            m.name = (await String.func_Replace(  m.name,   "/" ,   "_"));
//// m.name|=||String.Replace(m.name|,||"\\"|,||"_")
            m.name = (await String.func_Replace(  m.name,   "\\" ,   "_"));
//// m.name|=||String.Replace(m.name|,||"."|,||"_")
            m.name = (await String.func_Replace(  m.name,   "." ,   "_"));
//// m.name|=||String.Replace(m.name|,||"-"|,||"_")
            m.name = (await String.func_Replace(  m.name,   "-" ,   "_"));
//// Dim|mm|As|Module
            var mm = {name:'',path:'',source:'',exportMethods:{},exportConsts:{},imports:{},processed:0};  /* MODULE */ 
//// mm|=||moduleMap(m.path)
            mm = QB.arrayValue(moduleMap, [ m.path]).value;
//// If|mm.name|=||""|Then
            if ( mm.name ==  "" ) {
//// Dim|As|Method|mmethods(0)
               var mmethods = QB.initArray([{l:0,u: 0}], {line:0,lastLine:0,type:'',returnType:'',name:'',uname:'',argc:0,args:'',jsname:'',sync:0,builtin:0,dynamic:0});  /* METHOD */ 
//// Dim|As|Variable|mconsts(0)
               var mconsts = QB.initArray([{l:0,u: 0}], {type:'',name:'',jsname:'',isConst:0,isArray:0,arraySize:0,typeId:0});  /* VARIABLE */ 
//// m.exportMethods|=||mmethods
               m.exportMethods =  mmethods;
//// m.exportConsts|=||mconsts
               m.exportConsts =  mconsts;
//// moduleMap(m.path)|=||m
               QB.arrayValue(moduleMap, [ m.path]).value =  m;
//// Dim|importRes|As|FetchResponse
               var importRes = {ok:0,status:0,statusText:'',text:''};  /* FETCHRESPONSE */ 
//// Fetch|sourceUrl|,||importRes
               await QB.sub_Fetch(  sourceUrl,    importRes);
//// If|importRes.status|<>||200|Then
               if ( importRes.status !=   200) {
//// AddError|i|,||"File not found: "|+||sourceUrl
                  await sub_AddError(  i,   "File not found: "  +  sourceUrl);
//// _Continue
                  continue;
//// End|If
               }
//// m.source|=||importRes.text
               m.source =  importRes.text;
//// RegisterImports|m.source|,||m
               await sub_RegisterImports(  m.source,    m);
//// End|If
            }
//// If|parentModule|<>||undefined|Then
            if ( parentModule !=   undefined) {
//// OBJ.SetProperty|parentModule.imports|,||m.path|,||m.path
               await OBJ.sub_SetProperty(  parentModule.imports,    m.path,    m.path);
//// End|If
            }
//// End|If
         }
//// ElseIf|InStr(UCase$(fline)|,||"$INCLUDE")|Then
      } else if ((QB.func_InStr( (QB.func_UCase(  fline)) ,   "$INCLUDE")) ) {
//// ReDim|cparts(0)|As|String
         var cparts = QB.initArray([{l:0,u: 0}], '');  /* STRING */ 
//// Dim|As|Integer|ccount
         var ccount = 0;  /* INTEGER */ 
//// ccount|=||Split(fline|,||":"|,||cparts)
         ccount = Math.round( (await func_Split(  fline,   ":" ,    cparts)) );
//// If|UBound(cparts)|=||2|Then
         if ((QB.func_UBound(  cparts))  ==   2) {
//// Dim|As|String|includePath|,||includeFilename
            var includePath = '';  /* STRING */ var includeFilename = '';  /* STRING */ 
//// includePath|=||NormalizeImportPath(String.Replace(String.Trim(cparts(2))|,||"'"|,||""))
            includePath = (await func_NormalizeImportPath( (await String.func_Replace( (await String.func_Trim( QB.arrayValue(cparts, [ 2]).value)) ,   "'" ,   ""))));
//// includeFilename|=||LCase$(FS.GetFilename(includePath))
            includeFilename = (QB.func_LCase( (await FS.func_GetFilename(  includePath))));
//// If|includeFilename|=||"gx.bi"|Or|includeFilename|=||"gx.bm"|Then
            if ( includeFilename ==  "gx.bi"  |  includeFilename ==  "gx.bm" ) {
//// _Continue
               continue;
//// End|If
            }
//// Dim|importRes|As|FetchResponse
            var importRes = {ok:0,status:0,statusText:'',text:''};  /* FETCHRESPONSE */ 
//// Fetch|includePath|,||importRes
            await QB.sub_Fetch(  includePath,    importRes);
//// If|importRes.status|<>||200|Then
            if ( importRes.status !=   200) {
//// _Continue
               continue;
//// End|If
            }
//// RegisterImports|importRes.text|,||parentModule
            await sub_RegisterImports(  importRes.text,    parentModule);
//// End|If
         }
//// End|If
      }
//// Next|i
   } 
}
async function func_NormalizeImportPath(sourceUrl/*SINGLE*/,parentModule/*SINGLE*/) {
if (QB.halted()) { return; }; 
var NormalizeImportPath = null;
/* implicit variables: */ 
//// If|Left$(sourceUrl|,||1)|=||"."|Then
   if ((QB.func_Left(  sourceUrl,    1))  ==  "." ) {
//// Dim|ppath|As|String
      var ppath = '';  /* STRING */ 
//// If|parentModule|<>||undefined|Then
      if ( parentModule !=   undefined) {
//// ppath|=||FS.GetParentPath(parentModule.path)
         ppath = (await FS.func_GetParentPath(  parentModule.path));
//// If|Mid$(parentModule.path|,||1|,||1)|<>||"/"|Then
         if ((QB.func_Mid(  parentModule.path,    1,    1))  !=  "/" ) {
//// ppath|=||Mid$(ppath|,||2)
            ppath = (QB.func_Mid(  ppath,    2));
//// End|If
         }
//// End|If
      }
//// If|ppath|<>||""|Then
      if ( ppath !=  "" ) {
//// ppath|=||ppath|+||"/"
         ppath =  ppath + "/";
//// End|If
      }
//// sourceUrl|=||FS.NormalizePath(ppath|+||sourceUrl)
      sourceUrl = (await FS.func_NormalizePath(  ppath +  sourceUrl));
//// End|If
   }
//// NormalizeImportPath|=||sourceUrl
   NormalizeImportPath =  sourceUrl;
return NormalizeImportPath;
}
async function sub_ReadLinesFromText(sourceText/*STRING*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
//// ReDim|As|String|sourceLines(0)
   var sourceLines = QB.initArray([{l:0,u: 0}], '');  /* STRING */ 
//// Dim|rawJS
   var rawJS = 0;  /* SINGLE */ 
//// Dim|lcount|As|Integer
   var lcount = 0;  /* INTEGER */ 
//// Dim|i|As|Integer
   var i = 0;  /* INTEGER */ 
//// lcount|=||Split(sourceText|,||LF|,||sourceLines())
   lcount = Math.round( (await func_Split(  sourceText,    LF,   sourceLines)) );
//// For|i|=||1|To|lcount
   var ___v00000000B0 = 0; ___l00000000AF: for ( i=  1; (1 > 0) ? ( i <=  lcount) : ( i >=  lcount);  i+=1) { if (QB.halted()) { return; } ___v00000000B0++;   if (___v00000000B0 % 100 == 0) { await QB.autoLimit(); }
//// Dim|fline|As|String
      var fline = '';  /* STRING */ 
//// fline|=||sourceLines(i)
      fline = QB.arrayValue(sourceLines, [ i]).value;
//// If|String.Trim(fline)|<>||""|Then
      if ((await String.func_Trim(  fline))  !=  "" ) {
//// Dim|lineIndex|As|Integer
         var lineIndex = 0;  /* INTEGER */ 
//// lineIndex|=||i
         lineIndex = Math.round(  i );
//// If|String.StartsWith(LTrim$(UCase$(fline))|,||"IMPORT ")|Then
         if ((await String.func_StartsWith( (QB.func_LTrim( (QB.func_UCase(  fline)))) ,   "IMPORT ")) ) {
//// ReDim|parts(0)|As|String
            var parts = QB.initArray([{l:0,u: 0}], '');  /* STRING */ 
//// Dim|pcount|As|Integer
            var pcount = 0;  /* INTEGER */ 
//// pcount|=||SLSplit(fline|,||parts()|,||False)
            pcount = Math.round( (await func_SLSplit(  fline,   parts ,    False)) );
//// If|pcount|=||4|Then
            if ( pcount ==   4) {
//// Dim|moduleName|As|String
               var moduleName = '';  /* STRING */ 
//// Dim|sourceUrl|As|String
               var sourceUrl = '';  /* STRING */ 
//// Dim|importRes|As|FetchResponse
               var importRes = {ok:0,status:0,statusText:'',text:''};  /* FETCHRESPONSE */ 
//// sourceUrl|=||NormalizeImportPath(Mid$(parts(4)|,||2|,||Len(parts(4))|-||2)|,||activeModule)
               sourceUrl = (await func_NormalizeImportPath( (QB.func_Mid( QB.arrayValue(parts, [ 4]).value ,    2,   (QB.func_Len( QB.arrayValue(parts, [ 4]).value))  -  2)) ,    activeModule));
//// moduleName|=||parts(2)
               moduleName = QB.arrayValue(parts, [ 2]).value;
//// modLevel|=||modLevel|+||1
               modLevel = Math.round(  modLevel +  1 );
//// Dim|m|As|Module
               var m = {name:'',path:'',source:'',exportMethods:{},exportConsts:{},imports:{},processed:0};  /* MODULE */ 
//// m|=||moduleMap(sourceUrl)
               m = QB.arrayValue(moduleMap, [ sourceUrl]).value;
//// Dim|il|As|Integer
               var il = 0;  /* INTEGER */ 
//// il|=||UBound(importLines)|+||1
               il = Math.round( (QB.func_UBound(  importLines))  +  1 );
//// ReDim|_Preserve|importLines(il)|As|String
               QB.resizeArray(importLines, [{l:0,u: il}], '', true);  /* STRING */ 
//// importLines(il)|=||"var "|+||moduleName|+||" = await __qblib_"|+||m.name|+||"();"
               QB.arrayValue(importLines, [ il]).value = "var "  +  moduleName + " = await __qblib_"  +  m.name + "();";
//// Dim|mcount|As|Integer
               var mcount = 0;  /* INTEGER */ 
//// mcount|=||UBound(modules)|+||1
               mcount = Math.round( (QB.func_UBound(  modules))  +  1 );
//// ReDim|_Preserve|modules(mcount)|As|Module
               QB.resizeArray(modules, [{l:0,u: mcount}], {name:'',path:'',source:'',exportMethods:{},exportConsts:{},imports:{},processed:0}, true);  /* MODULE */ 
//// modules(mcount).name|=||moduleName
               QB.arrayValue(modules, [ mcount]).value .name =  moduleName;
//// modules(mcount).path|=||sourceUrl
               QB.arrayValue(modules, [ mcount]).value .path =  sourceUrl;
//// Dim|j|As|Integer
               var j = 0;  /* INTEGER */ 
//// Dim|moduleMethods(0)|As|Method
               var moduleMethods = QB.initArray([{l:0,u: 0}], {line:0,lastLine:0,type:'',returnType:'',name:'',uname:'',argc:0,args:'',jsname:'',sync:0,builtin:0,dynamic:0});  /* METHOD */ 
//// moduleMethods|=||m.exportMethods
               moduleMethods =  m.exportMethods;
//// For|j|=||1|To|UBound(moduleMethods)
               var ___v00000000B2 = 0; ___l00000000B1: for ( j=  1; (1 > 0) ? ( j <= (QB.func_UBound(  moduleMethods))) : ( j >= (QB.func_UBound(  moduleMethods)));  j+=1) { if (QB.halted()) { return; } ___v00000000B2++;   if (___v00000000B2 % 100 == 0) { await QB.autoLimit(); }
//// AddExportMethod|moduleMethods(j)|,||moduleName|+||"."
                  await sub_AddExportMethod( QB.arrayValue(moduleMethods, [ j]).value ,    moduleName + ".");
//// Next|j
               } 
//// Dim|moduleConsts(0)|As|Method
               var moduleConsts = QB.initArray([{l:0,u: 0}], {line:0,lastLine:0,type:'',returnType:'',name:'',uname:'',argc:0,args:'',jsname:'',sync:0,builtin:0,dynamic:0});  /* METHOD */ 
//// moduleConsts|=||m.exportConsts
               moduleConsts =  m.exportConsts;
//// For|j|=||1|To|UBound(moduleConsts)
               var ___v00000000B4 = 0; ___l00000000B3: for ( j=  1; (1 > 0) ? ( j <= (QB.func_UBound(  moduleConsts))) : ( j >= (QB.func_UBound(  moduleConsts)));  j+=1) { if (QB.halted()) { return; } ___v00000000B4++;   if (___v00000000B4 % 100 == 0) { await QB.autoLimit(); }
//// AddExportConst|moduleConsts(j)|,||moduleName|+||"."
                  await sub_AddExportConst( QB.arrayValue(moduleConsts, [ j]).value ,    moduleName + ".");
//// Next|j
               } 
//// _Continue
               continue;
//// Else
            } else {
//// AddError|i|,||"Syntax Error:  Import [Alias] From "|+||Chr$(34)|+||"[filename]"|+||Chr$(34)
               await sub_AddError(  i,   "Syntax Error:  Import [Alias] From "  + (QB.func_Chr(  34))  + "[filename]"  + (QB.func_Chr(  34)));
//// _Continue
               continue;
//// End|If
            }
//// End|If
         }
//// fline|=||String.Replace(fline|,||CR|,||"")
         fline = (await String.func_Replace(  fline,    CR,   ""));
//// While|String.EndsWith(fline|,||" _")
         var ___v00000000B6 = 0; ___l00000000B5: while ((await String.func_EndsWith(  fline,   " _"))) { if (QB.halted()) { return; }___v00000000B6++;   if (___v00000000B6 % 100 == 0) { await QB.autoLimit(); }
//// i|=||i|+||1
            i = Math.round(  i +  1 );
//// Dim|nextLine|As|String
            var nextLine = '';  /* STRING */ 
//// nextLine|=||String.Replace(sourceLines(i)|,||CR|,||"")
            nextLine = (await String.func_Replace( QB.arrayValue(sourceLines, [ i]).value ,    CR,   ""));
//// fline|=||Left$(fline|,||Len(fline)|-||1)|+||nextLine
            fline = (QB.func_Left(  fline,   (QB.func_Len(  fline))  -  1))  +  nextLine;
//// Wend
         }
//// rawJS|=||ReadLine(i|,||fline|,||rawJS)
         rawJS = (await func_ReadLine(  i,    fline,    rawJS));
//// End|If
      }
//// Next|i
   } 
}
async function func_ReadLine(lineIndex/*INTEGER*/,fline/*STRING*/,rawJS/*INTEGER*/) {
if (QB.halted()) { return; }; lineIndex = Math.round(lineIndex); rawJS = Math.round(rawJS); 
var ReadLine = null;
/* implicit variables: */ 
//// If|String.Trim(UCase$(fline))|=||"$INCLUDEONCE"|Then
   if ((await String.func_Trim( (QB.func_UCase(  fline))))  ==  "$INCLUDEONCE" ) {
//// If|activeModule|<>||undefined|Then
      if ( activeModule !=   undefined) {
//// includeOnceMap(activeModule.path)|=||1
         QB.arrayValue(includeOnceMap, [ activeModule.path]).value =  1;
//// End|If
      }
//// Exit|Function
      return ReadLine;
//// End|If
   }
//// Dim|quoteDepth|As|Integer
   var quoteDepth = 0;  /* INTEGER */ 
//// quoteDepth|=||0
   quoteDepth = Math.round(  0 );
//// Dim|includeExit|As|Integer
   var includeExit = 0;  /* INTEGER */ 
//// Dim|i|As|Integer
   var i = 0;  /* INTEGER */ 
//// For|i|=||1|To|Len(fline)
   var ___v00000000B8 = 0; ___l00000000B7: for ( i=  1; (1 > 0) ? ( i <= (QB.func_Len(  fline))) : ( i >= (QB.func_Len(  fline)));  i+=1) { if (QB.halted()) { return; } ___v00000000B8++;   if (___v00000000B8 % 100 == 0) { await QB.autoLimit(); }
//// Dim|As|String|c|,||c4|,||comment
      var c = '';  /* STRING */ var c4 = '';  /* STRING */ var comment = '';  /* STRING */ 
//// c|=||Mid$(fline|,||i|,||1)
      c = (QB.func_Mid(  fline,    i,    1));
//// c4|=||UCase$(Mid$(fline|,||i|,||4))
      c4 = (QB.func_UCase( (QB.func_Mid(  fline,    i,    4))));
//// If|c|=||Chr$(34)|Then
      if ( c ==  (QB.func_Chr(  34)) ) {
//// If|quoteDepth|=||0|Then
         if ( quoteDepth ==   0) {
//// quoteDepth|=||1
            quoteDepth = Math.round(  1 );
//// Else
         } else {
//// quoteDepth|=||0
            quoteDepth = Math.round(  0 );
//// End|If
         }
//// End|If
      }
//// If|quoteDepth|=||0|And|(c|=||"'"|Or|c4|=||"REM ")|Then
      if ( quoteDepth ==   0 & ( c ==  "'"  |  c4 ==  "REM ") ) {
//// If|c|=||"'"|Then
         if ( c ==  "'" ) {
//// comment|=||Mid$(fline|,||i|+||1)
            comment = (QB.func_Mid(  fline,    i +  1));
//// Else
         } else {
//// comment|=||Mid$(fline|,||i|+||4)
            comment = (QB.func_Mid(  fline,    i +  4));
//// End|If
         }
//// Dim|cidx|As|Integer
         var cidx = 0;  /* INTEGER */ 
//// cidx|=||InStr(UCase$(comment)|,||"$INCLUDE")
         cidx = Math.round( (QB.func_InStr( (QB.func_UCase(  comment)) ,   "$INCLUDE")) );
//// If|cidx|Then
         if ( cidx) {
//// ReDim|cparts(0)|As|String
            var cparts = QB.initArray([{l:0,u: 0}], '');  /* STRING */ 
//// Dim|As|Integer|ccount
            var ccount = 0;  /* INTEGER */ 
//// ccount|=||Split(comment|,||":"|,||cparts)
            ccount = Math.round( (await func_Split(  comment,   ":" ,    cparts)) );
//// If|UBound(cparts)|=||2|Then
            if ((QB.func_UBound(  cparts))  ==   2) {
//// If|UCase$(String.Trim(cparts(1)))|=||"$INCLUDE"|Then
               if ((QB.func_UCase( (await String.func_Trim( QB.arrayValue(cparts, [ 1]).value))))  ==  "$INCLUDE" ) {
//// Dim|As|String|includePath|,||includeFilename
                  var includePath = '';  /* STRING */ var includeFilename = '';  /* STRING */ 
//// includePath|=||NormalizeImportPath(String.Replace(String.Trim(cparts(2))|,||"'"|,||""))
                  includePath = (await func_NormalizeImportPath( (await String.func_Replace( (await String.func_Trim( QB.arrayValue(cparts, [ 2]).value)) ,   "'" ,   ""))));
//// includeFilename|=||LCase$(FS.GetFilename(includePath))
                  includeFilename = (QB.func_LCase( (await FS.func_GetFilename(  includePath))));
//// If|includeOnceMap(includePath)|Then
                  if (QB.arrayValue(includeOnceMap, [ includePath]).value ) {
//// Exit|Function
                     return ReadLine;
//// End|If
                  }
//// If|includeFilename|=||"gx.bi"|OrElse|includeFilename|=||"gx.bm"|Then
                  if ( includeFilename ==  "gx.bi"  ||  includeFilename ==  "gx.bm" ) {
//// AddWarning|lineIndex|,||"Skipping GX $Include '"|+||includePath|+||"', using built-in version."
                     await sub_AddWarning(  lineIndex,   "Skipping GX $Include '"  +  includePath + "', using built-in version.");
//// Exit|Function
                     return ReadLine;
//// End|If
                  }
//// Dim|importRes|As|FetchResponse
                  var importRes = {ok:0,status:0,statusText:'',text:''};  /* FETCHRESPONSE */ 
//// Fetch|includePath|,||importRes
                  await QB.sub_Fetch(  includePath,    importRes);
//// If|importRes.status|<>||200|Then
                  if ( importRes.status !=   200) {
//// AddError|lineIndex|,||"File not found: "|+||includePath
                     await sub_AddError(  lineIndex,   "File not found: "  +  includePath);
//// Exit|Function
                     return ReadLine;
//// End|If
                  }
//// Dim|tempModule|As|Module
                  var tempModule = {name:'',path:'',source:'',exportMethods:{},exportConsts:{},imports:{},processed:0};  /* MODULE */ 
//// If|activeModule|<>||undefined|Then
                  if ( activeModule !=   undefined) {
//// OBJ.Assign|tempModule|,||activeModule
                     await OBJ.sub_Assign(  tempModule,    activeModule);
//// activeModule.path|=||includePath
                     activeModule.path =  includePath;
//// Else
                  } else {
//// tempModule.path|=||includePath
                     tempModule.path =  includePath;
//// activeModule|=||tempModule
                     activeModule =  tempModule;
//// tempModule|=||undefined
                     tempModule =  undefined;
//// End|If
                  }
//// ReadLinesFromText|importRes.text
                  await sub_ReadLinesFromText(  importRes.text);
//// activeModule|=||tempModule
                  activeModule =  tempModule;
//// End|If
               }
//// End|If
            }
//// End|If
         }
//// fline|=||Left$(fline|,||i|-||1)
         fline = (QB.func_Left(  fline,    i -  1));
//// Exit|For
         break ___l00000000B7;
//// End|If
      }
//// Next|i
   } 
//// ReadLine|=||rawJS
   ReadLine =  rawJS;
//// If|String.Trim(fline)|=||""|Then
   if ((await String.func_Trim(  fline))  ==  "" ) {
//// Exit|Function
      return ReadLine;
//// End|If
   }
//// Dim|word|As|String
   var word = '';  /* STRING */ 
//// Dim|words(0)|As|String
   var words = QB.initArray([{l:0,u: 0}], '');  /* STRING */ 
//// Dim|wcount|As|Integer
   var wcount = 0;  /* INTEGER */ 
//// wcount|=||SLSplit(fline|,||words()|,||False)
   wcount = Math.round( (await func_SLSplit(  fline,   words ,    False)) );
//// If|Left$(UCase$(words(1))|,||4)|=||"$END"|Then
   if ((QB.func_Left( (QB.func_UCase( QB.arrayValue(words, [ 1]).value)) ,    4))  ==  "$END" ) {
//// If|rawJS|Then
      if ( rawJS) {
//// rawJS|=||Not|rawJS
         rawJS = Math.round( ~ rawJS );
//// End|If
      }
//// AddLine|lineIndex|,||fline
      await sub_AddLine(  lineIndex,    fline);
//// ReadLine|=||rawJS
      ReadLine =  rawJS;
//// Exit|Function
      return ReadLine;
//// End|If
   }
//// If|rawJS|Then
   if ( rawJS) {
//// AddLine|lineIndex|,||fline
      await sub_AddLine(  lineIndex,    fline);
//// Exit|Function
      return ReadLine;
//// End|If
   }
//// If|UCase$(words(1))|=||"$IF"|And|wcount|>|1|Then
   if ((QB.func_UCase( QB.arrayValue(words, [ 1]).value))  ==  "$IF"  &  wcount > 1) {
//// If|UCase$(words(2))|=||"JAVASCRIPT"|Then
      if ((QB.func_UCase( QB.arrayValue(words, [ 2]).value))  ==  "JAVASCRIPT" ) {
//// rawJS|=||True
         rawJS = Math.round(  True );
//// AddLine|lineIndex|,||fline
         await sub_AddLine(  lineIndex,    fline);
//// ReadLine|=||rawJS
         ReadLine =  rawJS;
//// Exit|Function
         return ReadLine;
//// End|If
      }
//// End|If
   }
//// Dim|index|As|Integer
   var index = 0;  /* INTEGER */ 
//// If|wcount|=||1|Then
   if ( wcount ==   1) {
//// If|String.EndsWith(words(1)|,||":")|Then
      if ((await String.func_EndsWith( QB.arrayValue(words, [ 1]).value ,   ":")) ) {
//// index|=||UBound(dataLabels)|+||1
         index = Math.round( (QB.func_UBound(  dataLabels))  +  1 );
//// ReDim|_Preserve|As|Label|dataLabels(index)
         QB.resizeArray(dataLabels, [{l:0,u: index}], {text:'',index:0}, true);  /* LABEL */ 
//// dataLabels(index).text|=||Left$(UCase$(words(1))|,||Len(words(1))|-||1)
         QB.arrayValue(dataLabels, [ index]).value .text = (QB.func_Left( (QB.func_UCase( QB.arrayValue(words, [ 1]).value)) ,   (QB.func_Len( QB.arrayValue(words, [ 1]).value))  -  1));
//// dataLabels(index).index|=||UBound(dataArray)
         QB.arrayValue(dataLabels, [ index]).value .index = Math.round( (QB.func_UBound(  dataArray)) );
//// AddLine|lineIndex|,||"$$$"|+||dataLabels(index).text
         await sub_AddLine(  lineIndex,   "$$$"  + QB.arrayValue(dataLabels, [ index]).value .text);
//// Exit|Function
         return ReadLine;
//// End|If
      }
//// End|If
   }
//// If|UCase$(words(1))|=||"DATA"|OrElse|(wcount|>|1|AndAlso|UCase$(words(2))|=||"DATA"|AndAlso|Sys.Call(Number.isInteger|,||,||+|words(1)))|Then
   if ((QB.func_UCase( QB.arrayValue(words, [ 1]).value))  ==  "DATA"  || ( wcount > 1 && (QB.func_UCase( QB.arrayValue(words, [ 2]).value))  ==  "DATA"  && (await Sys.func_Call(  Number.isInteger, undefined,    +QB.arrayValue(words, [ 1]).value))) ) {
//// Dim|dstr|As|String
      var dstr = '';  /* STRING */ 
//// If|words(1)|=||"DATA"|Then
      if (QB.arrayValue(words, [ 1]).value  ==  "DATA" ) {
//// dstr|=||Join(words()|,||2|,||-|1|,||" ")
         dstr = (await func_Join( words ,    2,    - 1,   " "));
//// Else
      } else {
//// dstr|=||Join(words()|,||3|,||-|1|,||" ")
         dstr = (await func_Join( words ,    3,    - 1,   " "));
//// End|If
      }
//// Dim|dcount|As|Integer
      var dcount = 0;  /* INTEGER */ 
//// ReDim|As|String|de(0)
      var de = QB.initArray([{l:0,u: 0}], '');  /* STRING */ 
//// dcount|=||ListSplit(dstr|,||de())
      dcount = Math.round( (await func_ListSplit(  dstr,   de)) );
//// For|i|=||1|To|dcount
      var ___v00000000BA = 0; ___l00000000B9: for ( i=  1; (1 > 0) ? ( i <=  dcount) : ( i >=  dcount);  i+=1) { if (QB.halted()) { return; } ___v00000000BA++;   if (___v00000000BA % 100 == 0) { await QB.autoLimit(); }
//// index|=||UBound(dataArray)|+||1
         index = Math.round( (QB.func_UBound(  dataArray))  +  1 );
//// ReDim|_Preserve|As|String|dataArray(index)
         QB.resizeArray(dataArray, [{l:0,u: index}], '', true);  /* STRING */ 
//// dataArray(index)|=||de(i)
         QB.arrayValue(dataArray, [ index]).value = QB.arrayValue(de, [ i]).value;
//// Next|i
      } 
//// Exit|Function
      return ReadLine;
//// End|If
   }
//// Dim|As|Integer|ifIdx|,||thenIdx|,||elseIdx
   var ifIdx = 0;  /* INTEGER */ var thenIdx = 0;  /* INTEGER */ var elseIdx = 0;  /* INTEGER */ 
//// For|i|=||1|To|wcount
   var ___v00000000BC = 0; ___l00000000BB: for ( i=  1; (1 > 0) ? ( i <=  wcount) : ( i >=  wcount);  i+=1) { if (QB.halted()) { return; } ___v00000000BC++;   if (___v00000000BC % 100 == 0) { await QB.autoLimit(); }
//// word|=||UCase$(words(i))
      word = (QB.func_UCase( QB.arrayValue(words, [ i]).value));
//// If|word|=||"IF"|Then
      if ( word ==  "IF" ) {
//// ifIdx|=||i
         ifIdx = Math.round(  i );
//// ElseIf|word|=||"THEN"|Then
      } else if ( word ==  "THEN" ) {
//// thenIdx|=||i
         thenIdx = Math.round(  i );
//// ElseIf|word|=||"ELSE"|Then
      } else if ( word ==  "ELSE" ) {
//// elseIdx|=||i
         elseIdx = Math.round(  i );
//// End|If
      }
//// Next|i
   } 
//// If|ifIdx|=||2|AndAlso|Sys.Call(Number.isInteger|,||,||+||words(ifIdx|-||1))|Then
   if ( ifIdx ==   2 && (await Sys.func_Call(  Number.isInteger, undefined,    + QB.arrayValue(words, [ ifIdx -  1]).value)) ) {
//// ifIdx|=||1
      ifIdx = Math.round(  1 );
//// End|If
   }
//// If|ifIdx|>|1|Then
   if ( ifIdx > 1) {
//// If|UCase$(words(ifIdx|-||1))|<>||"END"|Then
      if ((QB.func_UCase( QB.arrayValue(words, [ ifIdx -  1]).value))  !=  "END" ) {
//// AddSubLines|lineIndex|,||Join(words()|,||1|,||ifIdx|-||1|,||" ")
         await sub_AddSubLines(  lineIndex,   (await func_Join( words ,    1,    ifIdx -  1,   " ")));
//// Exit|Sub
         return;
//// End|If
      }
//// End|If
   }
//// If|thenIdx|>|0|And|thenIdx|<|wcount|Then
   if ( thenIdx > 0 &  thenIdx < wcount) {
//// AddLine|lineIndex|,||Join(words()|,||ifIdx|,||thenIdx|,||" ")
      await sub_AddLine(  lineIndex,   (await func_Join( words ,    ifIdx,    thenIdx,   " ")));
//// If|elseIdx|>|0|Then
      if ( elseIdx > 0) {
//// AddSubLines|lineIndex|,||Join(words()|,||thenIdx|+||1|,||elseIdx|-||1|,||" ")
         await sub_AddSubLines(  lineIndex,   (await func_Join( words ,    thenIdx +  1,    elseIdx -  1,   " ")));
//// AddLine|lineIndex|,||"Else"
         await sub_AddLine(  lineIndex,   "Else");
//// AddSubLines|lineIndex|,||Join(words()|,||elseIdx|+||1|,||-|1|,||" ")
         await sub_AddSubLines(  lineIndex,   (await func_Join( words ,    elseIdx +  1,    - 1,   " ")));
//// Else
      } else {
//// AddSubLines|lineIndex|,||Join(words()|,||thenIdx|+||1|,||-|1|,||" ")
         await sub_AddSubLines(  lineIndex,   (await func_Join( words ,    thenIdx +  1,    - 1,   " ")));
//// End|If
      }
//// AddLine|lineIndex|,||"End If"
      await sub_AddLine(  lineIndex,   "End If");
//// Else
   } else {
//// AddSubLines|lineIndex|,||fline
      await sub_AddSubLines(  lineIndex,    fline);
//// End|If
   }
//// If|quoteDepth|<>||0|Then
   if ( quoteDepth !=   0) {
//// AddError|UBound(lines)|,||"Unterminated string constant"
      await sub_AddError( (QB.func_UBound(  lines)) ,   "Unterminated string constant");
//// End|If
   }
return ReadLine;
}
async function sub_AddSubLines(lineIndex/*INTEGER*/,fline/*STRING*/) {
if (QB.halted()) { return; }; lineIndex = Math.round(lineIndex); 
/* implicit variables: */ 
//// Dim|quoteDepth|As|Integer
   var quoteDepth = 0;  /* INTEGER */ 
//// quoteDepth|=||0
   quoteDepth = Math.round(  0 );
//// Dim|i|As|Integer
   var i = 0;  /* INTEGER */ 
//// For|i|=||1|To|Len(fline)
   var ___v00000000BE = 0; ___l00000000BD: for ( i=  1; (1 > 0) ? ( i <= (QB.func_Len(  fline))) : ( i >= (QB.func_Len(  fline)));  i+=1) { if (QB.halted()) { return; } ___v00000000BE++;   if (___v00000000BE % 100 == 0) { await QB.autoLimit(); }
//// Dim|c|As|String
      var c = '';  /* STRING */ 
//// c|=||Mid$(fline|,||i|,||1)
      c = (QB.func_Mid(  fline,    i,    1));
//// If|c|=||Chr$(34)|Then
      if ( c ==  (QB.func_Chr(  34)) ) {
//// If|quoteDepth|=||0|Then
         if ( quoteDepth ==   0) {
//// quoteDepth|=||1
            quoteDepth = Math.round(  1 );
//// Else
         } else {
//// quoteDepth|=||0
            quoteDepth = Math.round(  0 );
//// End|If
         }
//// End|If
      }
//// If|quoteDepth|=||0|And|c|=||":"|Then
      if ( quoteDepth ==   0 &  c ==  ":" ) {
//// AddLine|lineIndex|,||Left$(fline|,||i|-||1)
         await sub_AddLine(  lineIndex,   (QB.func_Left(  fline,    i -  1)));
//// fline|=||Right$(fline|,||Len(fline)|-||i)
         fline = (QB.func_Right(  fline,   (QB.func_Len(  fline))  -  i));
//// i|=||0
         i = Math.round(  0 );
//// End|If
      }
//// Next|i
   } 
//// AddLine|lineIndex|,||fline
   await sub_AddLine(  lineIndex,    fline);
}
async function sub_FindMethods() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
//// Dim|i|As|Integer
   var i = 0;  /* INTEGER */ 
//// Dim|pcount|As|Integer
   var pcount = 0;  /* INTEGER */ 
//// Dim|rawJS|As|Integer
   var rawJS = 0;  /* INTEGER */ 
//// ReDim|As|String|parts(0)
   var parts = QB.initArray([{l:0,u: 0}], '');  /* STRING */ 
//// For|i|=||1|To|UBound(lines)
   var ___v00000000C0 = 0; ___l00000000BF: for ( i=  1; (1 > 0) ? ( i <= (QB.func_UBound(  lines))) : ( i >= (QB.func_UBound(  lines)));  i+=1) { if (QB.halted()) { return; } ___v00000000C0++;   if (___v00000000C0 % 100 == 0) { await QB.autoLimit(); }
//// pcount|=||Split(lines(i).text|,||" "|,||parts())
      pcount = Math.round( (await func_Split( QB.arrayValue(lines, [ i]).value .text,   " " ,   parts)) );
//// Dim|word|As|String
      var word = '';  /* STRING */ 
//// word|=||UCase$(parts(1))
      word = (QB.func_UCase( QB.arrayValue(parts, [ 1]).value));
//// If|word|=||"$IF"|And|pcount|>|1|Then
      if ( word ==  "$IF"  &  pcount > 1) {
//// If|UCase$(parts(2))|=||"JAVASCRIPT"|Then
         if ((QB.func_UCase( QB.arrayValue(parts, [ 2]).value))  ==  "JAVASCRIPT" ) {
//// rawJS|=||True
            rawJS = Math.round(  True );
//// End|If
         }
//// End|If
      }
//// If|Left$(word|,||4)|=||"$END"|And|rawJS|Then
      if ((QB.func_Left(  word,    4))  ==  "$END"  &  rawJS) {
//// rawJS|=||False
         rawJS = Math.round(  False );
//// End|If
      }
//// If|rawJS|Then
      if ( rawJS) {
//// _Continue
         continue;
//// End|If
      }
//// If|word|=||"FUNCTION"|Or|word|=||"SUB"|Then
      if ( word ==  "FUNCTION"  |  word ==  "SUB" ) {
//// Dim|mstr|As|String
         var mstr = '';  /* STRING */ 
//// Dim|argstr|As|String
         var argstr = '';  /* STRING */ 
//// Dim|pstart|As|Integer
         var pstart = 0;  /* INTEGER */ 
//// Dim|mname|As|String
         var mname = '';  /* STRING */ 
//// Dim|pend
         var pend = 0;  /* SINGLE */ 
//// mstr|=||Join(parts()|,||2|,||-|1|,||" ")
         mstr = (await func_Join( parts ,    2,    - 1,   " "));
//// pstart|=||InStr(mstr|,||"(")
         pstart = Math.round( (QB.func_InStr(  mstr,   "(")) );
//// If|pstart|=||0|Then
         if ( pstart ==   0) {
//// argstr|=||""
            argstr = "";
//// mname|=||mstr
            mname =  mstr;
//// Else
         } else {
//// mname|=||String.Trim(Left$(mstr|,||pstart|-||1))
            mname = (await String.func_Trim( (QB.func_Left(  mstr,    pstart -  1))));
//// mstr|=||Mid$(mstr|,||pstart|+||1)
            mstr = (QB.func_Mid(  mstr,    pstart +  1));
//// pend|=||_InStrRev(mstr|,||")")
            pend = (QB.func__InStrRev(  mstr,   ")"));
//// argstr|=||Left$(mstr|,||pend|-||1)
            argstr = (QB.func_Left(  mstr,    pend -  1));
//// End|If
         }
//// ReDim|As|String|arga(0)
         var arga = QB.initArray([{l:0,u: 0}], '');  /* STRING */ 
//// Dim|m|As|Method
         var m = {line:0,lastLine:0,type:'',returnType:'',name:'',uname:'',argc:0,args:'',jsname:'',sync:0,builtin:0,dynamic:0};  /* METHOD */ 
//// m.line|=||i
         m.line = Math.round(  i );
//// m.lastLine|=||-|1
         m.lastLine = Math.round(  - 1 );
//// m.type|=||word
         m.type =  word;
//// m.name|=||mname
         m.name =  mname;
//// m.argc|=||ListSplit(argstr|,||arga())
         m.argc = Math.round( (await func_ListSplit(  argstr,   arga)) );
//// m.args|=||""
         m.args = "";
//// ReDim|As|Argument|args(0)
         var args = QB.initArray([{l:0,u: 0}], {name:'',type:''});  /* ARGUMENT */ 
//// If|UBound(arga)|>|0|Then
         if ((QB.func_UBound(  arga))  > 0) {
//// Dim|a|As|Integer
            var a = 0;  /* INTEGER */ 
//// Dim|args|As|String
            var args = '';  /* STRING */ 
//// args|=||""
            args = "";
//// For|a|=||1|To|m.argc
            var ___v00000000C2 = 0; ___l00000000C1: for ( a=  1; (1 > 0) ? ( a <=  m.argc) : ( a >=  m.argc);  a+=1) { if (QB.halted()) { return; } ___v00000000C2++;   if (___v00000000C2 % 100 == 0) { await QB.autoLimit(); }
//// ReDim|As|String|aparts(0)
               var aparts = QB.initArray([{l:0,u: 0}], '');  /* STRING */ 
//// Dim|apcount|As|Integer
               var apcount = 0;  /* INTEGER */ 
//// Dim|argname|As|String
               var argname = '';  /* STRING */ 
//// Dim|isArray|As|String
               var isArray = '';  /* STRING */ 
//// isArray|=||"false"
               isArray = "false";
//// apcount|=||Split(arga(a)|,||" "|,||aparts())
               apcount = Math.round( (await func_Split( QB.arrayValue(arga, [ a]).value ,   " " ,   aparts)) );
//// argname|=||aparts(1)
               argname = QB.arrayValue(aparts, [ 1]).value;
//// If|String.EndsWith(argname|,||"()")|Then
               if ((await String.func_EndsWith(  argname,   "()")) ) {
//// isArray|=||"true"
                  isArray = "true";
//// argname|=||Left$(argname|,||Len(argname)|-||2)
                  argname = (QB.func_Left(  argname,   (QB.func_Len(  argname))  -  2));
//// End|If
               }
//// If|apcount|>|2|Then
               if ( apcount > 2) {
//// Dim|typeName|As|String
                  var typeName = '';  /* STRING */ 
//// typeName|=||UCase$(aparts(3))
                  typeName = (QB.func_UCase( QB.arrayValue(aparts, [ 3]).value));
//// If|apcount|>|3|Then
                  if ( apcount > 3) {
//// If|typeName|=||"UNSIGNED"|Or|typeName|=||"_UNSIGNED"|Then
                     if ( typeName ==  "UNSIGNED"  |  typeName ==  "_UNSIGNED" ) {
//// typeName|=||NormalizeType("_UNSIGNED "|+||UCase$(aparts(4)))
                        typeName = (await func_NormalizeType( "_UNSIGNED "  + (QB.func_UCase( QB.arrayValue(aparts, [ 4]).value))));
//// End|If
                     }
//// End|If
                  }
//// args|=||args|+||argname|+||":"|+||typeName|+||":"|+||isArray
                  args =  args +  argname + ":"  +  typeName + ":"  +  isArray;
//// Else
               } else {
//// args|=||args|+||argname|+||":"|+||DataTypeFromName(aparts(1))|+||":"|+||isArray
                  args =  args +  argname + ":"  + (await func_DataTypeFromName( QB.arrayValue(aparts, [ 1]).value))  + ":"  +  isArray;
//// End|If
               }
//// If|a|<>||m.argc|Then
               if ( a !=   m.argc) {
//// args|=||args|+||","
                  args =  args + ",";
//// End|If
               }
//// Next|a
            } 
//// m.args|=||args
            m.args =  args;
//// End|If
         }
//// AddMethod|m|,||""|,||True
         await sub_AddMethod(  m,   "" ,    True);
//// ElseIf|word|=||"END"|AndAlso|UBound(parts)|>|1|Then
      } else if ( word ==  "END"  && (QB.func_UBound(  parts))  > 1) {
//// word|=||UCase$(parts(2))
         word = (QB.func_UCase( QB.arrayValue(parts, [ 2]).value));
//// If|word|=||"FUNCTION"|Or|word|=||"SUB"|Then
         if ( word ==  "FUNCTION"  |  word ==  "SUB" ) {
//// If|UBound(methods)|>|0|Then
            if ((QB.func_UBound(  methods))  > 0) {
//// methods(UBound(methods)).lastLine|=||i
               QB.arrayValue(methods, [(QB.func_UBound(  methods))]).value .lastLine = Math.round(  i );
//// End|If
            }
//// End|If
         }
//// End|If
      }
//// Next|i
   } 
}
async function func_Split(sourceString/*STRING*/,delimiter/*STRING*/,results/*STRING*/) {
if (QB.halted()) { return; }; 
var Split = null;
/* implicit variables: */ 
//// Dim|cstr|As|String
   var cstr = '';  /* STRING */ 
//// Dim|As|Long|p|,||curpos|,||arrpos|,||dpos
   var p = 0;  /* LONG */ var curpos = 0;  /* LONG */ var arrpos = 0;  /* LONG */ var dpos = 0;  /* LONG */ 
//// cstr|=||sourceString
   cstr =  sourceString;
//// If|delimiter|=||" "|Then
   if ( delimiter ==  " " ) {
//// cstr|=||RTrim$(LTrim$(cstr))
      cstr = (QB.func_RTrim( (QB.func_LTrim(  cstr))));
//// p|=||InStr(cstr|,||"  ")
      p = Math.round( (QB.func_InStr(  cstr,   "  ")) );
//// While|p|>|0
      var ___v00000000C4 = 0; ___l00000000C3: while ( p > 0) { if (QB.halted()) { return; }___v00000000C4++;   if (___v00000000C4 % 100 == 0) { await QB.autoLimit(); }
//// cstr|=||Mid$(cstr|,||1|,||p|-||1)|+||Mid$(cstr|,||p|+||1)
         cstr = (QB.func_Mid(  cstr,    1,    p -  1))  + (QB.func_Mid(  cstr,    p +  1));
//// p|=||InStr(cstr|,||"  ")
         p = Math.round( (QB.func_InStr(  cstr,   "  ")) );
//// Wend
      }
//// End|If
   }
//// curpos|=||1
   curpos = Math.round(  1 );
//// arrpos|=||0
   arrpos = Math.round(  0 );
//// dpos|=||InStr(curpos|,||cstr|,||delimiter)
   dpos = Math.round( (QB.func_InStr(  curpos,    cstr,    delimiter)) );
//// Do|Until|dpos|=||0
   var ___v00000000C6 = 0; ___l00000000C5: while (!( dpos ==   0)) { if (QB.halted()) { return; }___v00000000C6++;   if (___v00000000C6 % 100 == 0) { await QB.autoLimit(); }
//// arrpos|=||arrpos|+||1
      arrpos = Math.round(  arrpos +  1 );
//// ReDim|_Preserve|As|String|results(arrpos)
      QB.resizeArray(results, [{l:0,u: arrpos}], '', true);  /* STRING */ 
//// results(arrpos)|=||Mid$(cstr|,||curpos|,||dpos|-||curpos)
      QB.arrayValue(results, [ arrpos]).value = (QB.func_Mid(  cstr,    curpos,    dpos -  curpos));
//// curpos|=||dpos|+||Len(delimiter)
      curpos = Math.round(  dpos + (QB.func_Len(  delimiter)) );
//// dpos|=||InStr(curpos|,||cstr|,||delimiter)
      dpos = Math.round( (QB.func_InStr(  curpos,    cstr,    delimiter)) );
//// Loop
   }
//// arrpos|=||arrpos|+||1
   arrpos = Math.round(  arrpos +  1 );
//// ReDim|_Preserve|As|String|results(arrpos)
   QB.resizeArray(results, [{l:0,u: arrpos}], '', true);  /* STRING */ 
//// results(arrpos)|=||Mid$(cstr|,||curpos)
   QB.arrayValue(results, [ arrpos]).value = (QB.func_Mid(  cstr,    curpos));
//// Split|=||arrpos
   Split =  arrpos;
return Split;
}
async function func_SLSplit(sourceString/*STRING*/,results/*STRING*/,escapeStrings/*INTEGER*/) {
if (QB.halted()) { return; }; escapeStrings = Math.round(escapeStrings); 
var SLSplit = null;
/* implicit variables: */ 
//// Dim|cstr|As|String
   var cstr = '';  /* STRING */ 
//// Dim|As|Long|p|,||curpos|,||arrpos|,||dpos
   var p = 0;  /* LONG */ var curpos = 0;  /* LONG */ var arrpos = 0;  /* LONG */ var dpos = 0;  /* LONG */ 
//// cstr|=||String.Trim(sourceString)
   cstr = (await String.func_Trim(  sourceString));
//// ReDim|As|String|results(0)
   QB.resizeArray(results, [{l:0,u: 0}], '', false);  /* STRING */ 
//// Dim|lastChar|As|String
   var lastChar = '';  /* STRING */ 
//// Dim|quoteMode|As|Integer
   var quoteMode = 0;  /* INTEGER */ 
//// Dim|result|As|String
   var result = '';  /* STRING */ 
//// Dim|count|As|Integer
   var count = 0;  /* INTEGER */ 
//// Dim|i|As|Integer
   var i = 0;  /* INTEGER */ 
//// For|i|=||1|To|Len(cstr)
   var ___v00000000C8 = 0; ___l00000000C7: for ( i=  1; (1 > 0) ? ( i <= (QB.func_Len(  cstr))) : ( i >= (QB.func_Len(  cstr)));  i+=1) { if (QB.halted()) { return; } ___v00000000C8++;   if (___v00000000C8 % 100 == 0) { await QB.autoLimit(); }
//// Dim|As|String|c|,||c2
      var c = '';  /* STRING */ var c2 = '';  /* STRING */ 
//// c|=||Mid$(cstr|,||i|,||1)
      c = (QB.func_Mid(  cstr,    i,    1));
//// c2|=||Mid$(cstr|,||i|,||2)
      c2 = (QB.func_Mid(  cstr,    i,    2));
//// Dim|oplen|As|Integer
      var oplen = 0;  /* INTEGER */ 
//// oplen|=||FindOperator(c|,||c2)
      oplen = Math.round( (await func_FindOperator(  c,    c2)) );
//// If|c|=||Chr$(34)|Then
      if ( c ==  (QB.func_Chr(  34)) ) {
//// quoteMode|=||Not|quoteMode
         quoteMode = Math.round( ~ quoteMode );
//// result|=||result|+||c
         result =  result +  c;
//// If|Not|quoteMode|And|escapeStrings|Then
         if (~ quoteMode &  escapeStrings) {
//// result|=||String.Replace(result|,||"\\"|,||"\\\\")
            result = (await String.func_Replace(  result,   "\\" ,   "\\\\"));
//// End|If
         }
//// ElseIf|c|=||" "|Then
      } else if ( c ==  " " ) {
//// If|quoteMode|Then
         if ( quoteMode) {
//// result|=||result|+||c
            result =  result +  c;
//// ElseIf|lastChar|=||" "|Then
         } else if ( lastChar ==  " " ) {
//// Else
         } else {
//// count|=||UBound(results)|+||1
            count = Math.round( (QB.func_UBound(  results))  +  1 );
//// ReDim|_Preserve|As|String|results(count)
            QB.resizeArray(results, [{l:0,u: count}], '', true);  /* STRING */ 
//// results(count)|=||result
            QB.arrayValue(results, [ count]).value =  result;
//// result|=||""
            result = "";
//// End|If
         }
//// ElseIf|oplen|Then
      } else if ( oplen) {
//// If|quoteMode|Then
         if ( quoteMode) {
//// If|oplen|=||2|Then
            if ( oplen ==   2) {
//// result|=||result|+||c2
               result =  result +  c2;
//// i|=||i|+||1
               i = Math.round(  i +  1 );
//// Else
            } else {
//// result|=||result|+||c
               result =  result +  c;
//// End|If
            }
//// Else
         } else {
//// If|result|<>||""|Then
            if ( result !=  "" ) {
//// count|=||UBound(results)|+||1
               count = Math.round( (QB.func_UBound(  results))  +  1 );
//// ReDim|_Preserve|As|String|results(count)
               QB.resizeArray(results, [{l:0,u: count}], '', true);  /* STRING */ 
//// results(count)|=||result
               QB.arrayValue(results, [ count]).value =  result;
//// End|If
            }
//// count|=||UBound(results)|+||1
            count = Math.round( (QB.func_UBound(  results))  +  1 );
//// ReDim|_Preserve|As|String|results(count)
            QB.resizeArray(results, [{l:0,u: count}], '', true);  /* STRING */ 
//// If|oplen|=||2|Then
            if ( oplen ==   2) {
//// results(count)|=||c2
               QB.arrayValue(results, [ count]).value =  c2;
//// i|=||i|+||1
               i = Math.round(  i +  1 );
//// Else
            } else {
//// results(count)|=||c
               QB.arrayValue(results, [ count]).value =  c;
//// End|If
            }
//// result|=||""
            result = "";
//// End|If
         }
//// Else
      } else {
//// result|=||result|+||c
         result =  result +  c;
//// End|If
      }
//// lastChar|=||c
      lastChar =  c;
//// Next|i
   } 
//// If|result|<>||""|Then
   if ( result !=  "" ) {
//// count|=||UBound(results)|+||1
      count = Math.round( (QB.func_UBound(  results))  +  1 );
//// ReDim|_Preserve|As|String|results(count)
      QB.resizeArray(results, [{l:0,u: count}], '', true);  /* STRING */ 
//// results(count)|=||result
      QB.arrayValue(results, [ count]).value =  result;
//// End|If
   }
//// SLSplit|=||UBound(results)
   SLSplit = (QB.func_UBound(  results));
return SLSplit;
}
async function func_FindOperator(c/*STRING*/,c2/*STRING*/) {
if (QB.halted()) { return; }; 
var FindOperator = null;
/* implicit variables: */ 
//// If|c2|=||">="|Then
   if ( c2 ==  ">=" ) {
//// FindOperator|=||2
      FindOperator =  2;
//// ElseIf|c2|=||"<="|Then
   } else if ( c2 ==  "<=" ) {
//// FindOperator|=||2
      FindOperator =  2;
//// ElseIf|c2|=||"<>"|Then
   } else if ( c2 ==  "<>" ) {
//// FindOperator|=||2
      FindOperator =  2;
//// ElseIf|c|=||"="|Then
   } else if ( c ==  "=" ) {
//// FindOperator|=||1
      FindOperator =  1;
//// ElseIf|c|=||"+"|Then
   } else if ( c ==  "+" ) {
//// FindOperator|=||1
      FindOperator =  1;
//// ElseIf|c|=||"-"|Then
   } else if ( c ==  "-" ) {
//// FindOperator|=||1
      FindOperator =  1;
//// ElseIf|c|=||"/"|Then
   } else if ( c ==  "/" ) {
//// FindOperator|=||1
      FindOperator =  1;
//// ElseIf|c|=||"\\"|Then
   } else if ( c ==  "\\" ) {
//// FindOperator|=||1
      FindOperator =  1;
//// ElseIf|c|=||"*"|Then
   } else if ( c ==  "*" ) {
//// FindOperator|=||1
      FindOperator =  1;
//// ElseIf|c|=||"^"|Then
   } else if ( c ==  "^" ) {
//// FindOperator|=||1
      FindOperator =  1;
//// ElseIf|c|=||","|Then
   } else if ( c ==  "," ) {
//// FindOperator|=||1
      FindOperator =  1;
//// Else
   } else {
//// FindOperator|=||0
      FindOperator =  0;
//// End|If
   }
return FindOperator;
}
async function sub_CheckParen(sourceString/*STRING*/,lineNumber/*LONG*/) {
if (QB.halted()) { return; }; lineNumber = Math.round(lineNumber); 
/* implicit variables: */ 
//// Dim|i|As|Integer
   var i = 0;  /* INTEGER */ 
//// Dim|quoteMode|As|Integer
   var quoteMode = 0;  /* INTEGER */ 
//// Dim|paren|As|Integer
   var paren = 0;  /* INTEGER */ 
//// For|i|=||1|To|Len(sourceString)
   var ___v00000000CA = 0; ___l00000000C9: for ( i=  1; (1 > 0) ? ( i <= (QB.func_Len(  sourceString))) : ( i >= (QB.func_Len(  sourceString)));  i+=1) { if (QB.halted()) { return; } ___v00000000CA++;   if (___v00000000CA % 100 == 0) { await QB.autoLimit(); }
//// Dim|c|As|String
      var c = '';  /* STRING */ 
//// c|=||Mid$(sourceString|,||i|,||1)
      c = (QB.func_Mid(  sourceString,    i,    1));
//// If|c|=||Chr$(34)|Then
      if ( c ==  (QB.func_Chr(  34)) ) {
//// quoteMode|=||Not|quoteMode
         quoteMode = Math.round( ~ quoteMode );
//// ElseIf|quoteMode|Then
      } else if ( quoteMode) {
//// ElseIf|c|=||"("|Then
      } else if ( c ==  "(" ) {
//// paren|=||paren|+||1
         paren = Math.round(  paren +  1 );
//// ElseIf|c|=||")"|Then
      } else if ( c ==  ")" ) {
//// paren|=||paren|-||1
         paren = Math.round(  paren -  1 );
//// End|If
      }
//// Next|i
   } 
//// If|paren|<|0|Then
   if ( paren < 0) {
//// AddError|lineNumber|,||"Missing ("
      await sub_AddError(  lineNumber,   "Missing (");
//// ElseIf|paren|>|0|Then
   } else if ( paren > 0) {
//// AddError|lineNumber|,||"Missing )"
      await sub_AddError(  lineNumber,   "Missing )");
//// End|If
   }
}
async function func_SLSplit2(sourceString/*STRING*/,results/*STRING*/) {
if (QB.halted()) { return; }; 
var SLSplit2 = null;
/* implicit variables: */ 
//// Dim|cstr|As|String
   var cstr = '';  /* STRING */ 
//// Dim|As|Long|p|,||curpos|,||arrpos|,||dpos
   var p = 0;  /* LONG */ var curpos = 0;  /* LONG */ var arrpos = 0;  /* LONG */ var dpos = 0;  /* LONG */ 
//// cstr|=||String.Trim(sourceString)
   cstr = (await String.func_Trim(  sourceString));
//// ReDim|As|String|results(0)
   QB.resizeArray(results, [{l:0,u: 0}], '', false);  /* STRING */ 
//// Dim|lastChar|As|String
   var lastChar = '';  /* STRING */ 
//// Dim|quoteMode|As|Integer
   var quoteMode = 0;  /* INTEGER */ 
//// Dim|result|As|String
   var result = '';  /* STRING */ 
//// Dim|paren|As|Integer
   var paren = 0;  /* INTEGER */ 
//// Dim|count|As|Integer
   var count = 0;  /* INTEGER */ 
//// Dim|i|As|Integer
   var i = 0;  /* INTEGER */ 
//// For|i|=||1|To|Len(cstr)
   var ___v00000000CC = 0; ___l00000000CB: for ( i=  1; (1 > 0) ? ( i <= (QB.func_Len(  cstr))) : ( i >= (QB.func_Len(  cstr)));  i+=1) { if (QB.halted()) { return; } ___v00000000CC++;   if (___v00000000CC % 100 == 0) { await QB.autoLimit(); }
//// Dim|c|As|String
      var c = '';  /* STRING */ 
//// c|=||Mid$(cstr|,||i|,||1)
      c = (QB.func_Mid(  cstr,    i,    1));
//// If|c|=||Chr$(34)|Then
      if ( c ==  (QB.func_Chr(  34)) ) {
//// quoteMode|=||Not|quoteMode
         quoteMode = Math.round( ~ quoteMode );
//// result|=||result|+||c
         result =  result +  c;
//// ElseIf|quoteMode|Then
      } else if ( quoteMode) {
//// result|=||result|+||c
         result =  result +  c;
//// ElseIf|c|=||"("|Then
      } else if ( c ==  "(" ) {
//// paren|=||paren|+||1
         paren = Math.round(  paren +  1 );
//// result|=||result|+||c
         result =  result +  c;
//// ElseIf|c|=||")"|Then
      } else if ( c ==  ")" ) {
//// paren|=||paren|-||1
         paren = Math.round(  paren -  1 );
//// result|=||result|+||c
         result =  result +  c;
//// ElseIf|paren|>|0|Then
      } else if ( paren > 0) {
//// result|=||result|+||c
         result =  result +  c;
//// ElseIf|c|=||" "|Then
      } else if ( c ==  " " ) {
//// If|lastChar|=||" "|Then
         if ( lastChar ==  " " ) {
//// Else
         } else {
//// count|=||UBound(results)|+||1
            count = Math.round( (QB.func_UBound(  results))  +  1 );
//// ReDim|_Preserve|As|String|results(count)
            QB.resizeArray(results, [{l:0,u: count}], '', true);  /* STRING */ 
//// results(count)|=||result
            QB.arrayValue(results, [ count]).value =  result;
//// result|=||""
            result = "";
//// End|If
         }
//// Else
      } else {
//// result|=||result|+||c
         result =  result +  c;
//// End|If
      }
//// lastChar|=||c
      lastChar =  c;
//// Next|i
   } 
//// If|result|<>||""|Then
   if ( result !=  "" ) {
//// count|=||UBound(results)|+||1
      count = Math.round( (QB.func_UBound(  results))  +  1 );
//// ReDim|_Preserve|As|String|results(count)
      QB.resizeArray(results, [{l:0,u: count}], '', true);  /* STRING */ 
//// results(count)|=||result
      QB.arrayValue(results, [ count]).value =  result;
//// End|If
   }
//// SLSplit2|=||UBound(results)
   SLSplit2 = (QB.func_UBound(  results));
return SLSplit2;
}
async function func_ListSplit(sourceString/*STRING*/,results/*STRING*/) {
if (QB.halted()) { return; }; 
var ListSplit = null;
/* implicit variables: */ 
//// Dim|cstr|As|String
   var cstr = '';  /* STRING */ 
//// Dim|As|Long|p|,||curpos|,||arrpos|,||dpos
   var p = 0;  /* LONG */ var curpos = 0;  /* LONG */ var arrpos = 0;  /* LONG */ var dpos = 0;  /* LONG */ 
//// cstr|=||String.Trim(sourceString)
   cstr = (await String.func_Trim(  sourceString));
//// ReDim|As|String|results(0)
   QB.resizeArray(results, [{l:0,u: 0}], '', false);  /* STRING */ 
//// Dim|quoteMode|As|Integer
   var quoteMode = 0;  /* INTEGER */ 
//// Dim|result|As|String
   var result = '';  /* STRING */ 
//// Dim|count|As|Integer
   var count = 0;  /* INTEGER */ 
//// Dim|paren|As|Integer
   var paren = 0;  /* INTEGER */ 
//// Dim|i|As|Integer
   var i = 0;  /* INTEGER */ 
//// For|i|=||1|To|Len(cstr)
   var ___v00000000CE = 0; ___l00000000CD: for ( i=  1; (1 > 0) ? ( i <= (QB.func_Len(  cstr))) : ( i >= (QB.func_Len(  cstr)));  i+=1) { if (QB.halted()) { return; } ___v00000000CE++;   if (___v00000000CE % 100 == 0) { await QB.autoLimit(); }
//// Dim|c|As|String
      var c = '';  /* STRING */ 
//// c|=||Mid$(cstr|,||i|,||1)
      c = (QB.func_Mid(  cstr,    i,    1));
//// If|c|=||Chr$(34)|Then
      if ( c ==  (QB.func_Chr(  34)) ) {
//// quoteMode|=||Not|quoteMode
         quoteMode = Math.round( ~ quoteMode );
//// result|=||result|+||c
         result =  result +  c;
//// ElseIf|quoteMode|Then
      } else if ( quoteMode) {
//// result|=||result|+||c
         result =  result +  c;
//// ElseIf|c|=||"("|Then
      } else if ( c ==  "(" ) {
//// paren|=||paren|+||1
         paren = Math.round(  paren +  1 );
//// result|=||result|+||c
         result =  result +  c;
//// ElseIf|c|=||")"|Then
      } else if ( c ==  ")" ) {
//// paren|=||paren|-||1
         paren = Math.round(  paren -  1 );
//// result|=||result|+||c
         result =  result +  c;
//// ElseIf|paren|>|0|Then
      } else if ( paren > 0) {
//// result|=||result|+||c
         result =  result +  c;
//// ElseIf|c|=||","|Then
      } else if ( c ==  "," ) {
//// count|=||UBound(results)|+||1
         count = Math.round( (QB.func_UBound(  results))  +  1 );
//// ReDim|_Preserve|As|String|results(count)
         QB.resizeArray(results, [{l:0,u: count}], '', true);  /* STRING */ 
//// results(count)|=||result
         QB.arrayValue(results, [ count]).value =  result;
//// result|=||""
         result = "";
//// Else
      } else {
//// result|=||result|+||c
         result =  result +  c;
//// End|If
      }
//// Next|i
   } 
//// If|result|<>||""|Then
   if ( result !=  "" ) {
//// count|=||UBound(results)|+||1
      count = Math.round( (QB.func_UBound(  results))  +  1 );
//// ReDim|_Preserve|As|String|results(count)
      QB.resizeArray(results, [{l:0,u: count}], '', true);  /* STRING */ 
//// results(count)|=||result
      QB.arrayValue(results, [ count]).value =  result;
//// End|If
   }
//// ListSplit|=||UBound(results)
   ListSplit = (QB.func_UBound(  results));
return ListSplit;
}
async function func_PrintSplit(sourceString/*STRING*/,results/*STRING*/) {
if (QB.halted()) { return; }; 
var PrintSplit = null;
/* implicit variables: */ 
//// Dim|cstr|As|String
   var cstr = '';  /* STRING */ 
//// Dim|As|Long|p|,||curpos|,||arrpos|,||dpos
   var p = 0;  /* LONG */ var curpos = 0;  /* LONG */ var arrpos = 0;  /* LONG */ var dpos = 0;  /* LONG */ 
//// cstr|=||String.Trim(sourceString)
   cstr = (await String.func_Trim(  sourceString));
//// ReDim|As|String|results(0)
   QB.resizeArray(results, [{l:0,u: 0}], '', false);  /* STRING */ 
//// Dim|quoteMode|As|Integer
   var quoteMode = 0;  /* INTEGER */ 
//// Dim|result|As|String
   var result = '';  /* STRING */ 
//// Dim|count|As|Integer
   var count = 0;  /* INTEGER */ 
//// Dim|paren|As|Integer
   var paren = 0;  /* INTEGER */ 
//// Dim|i|As|Integer
   var i = 0;  /* INTEGER */ 
//// For|i|=||1|To|Len(cstr)
   var ___v00000000D0 = 0; ___l00000000CF: for ( i=  1; (1 > 0) ? ( i <= (QB.func_Len(  cstr))) : ( i >= (QB.func_Len(  cstr)));  i+=1) { if (QB.halted()) { return; } ___v00000000D0++;   if (___v00000000D0 % 100 == 0) { await QB.autoLimit(); }
//// Dim|c|As|String
      var c = '';  /* STRING */ 
//// c|=||Mid$(cstr|,||i|,||1)
      c = (QB.func_Mid(  cstr,    i,    1));
//// If|c|=||Chr$(34)|Then
      if ( c ==  (QB.func_Chr(  34)) ) {
//// quoteMode|=||Not|quoteMode
         quoteMode = Math.round( ~ quoteMode );
//// result|=||result|+||c
         result =  result +  c;
//// ElseIf|quoteMode|Then
      } else if ( quoteMode) {
//// result|=||result|+||c
         result =  result +  c;
//// ElseIf|c|=||"("|Then
      } else if ( c ==  "(" ) {
//// paren|=||paren|+||1
         paren = Math.round(  paren +  1 );
//// result|=||result|+||c
         result =  result +  c;
//// ElseIf|c|=||")"|Then
      } else if ( c ==  ")" ) {
//// paren|=||paren|-||1
         paren = Math.round(  paren -  1 );
//// result|=||result|+||c
         result =  result +  c;
//// ElseIf|paren|>|0|Then
      } else if ( paren > 0) {
//// result|=||result|+||c
         result =  result +  c;
//// ElseIf|c|=||","|Or|c|=||";"|Then
      } else if ( c ==  ","  |  c ==  ";" ) {
//// If|result|<>||""|Then
         if ( result !=  "" ) {
//// count|=||UBound(results)|+||1
            count = Math.round( (QB.func_UBound(  results))  +  1 );
//// ReDim|_Preserve|As|String|results(count)
            QB.resizeArray(results, [{l:0,u: count}], '', true);  /* STRING */ 
//// results(count)|=||result
            QB.arrayValue(results, [ count]).value =  result;
//// result|=||""
            result = "";
//// End|If
         }
//// count|=||UBound(results)|+||1
         count = Math.round( (QB.func_UBound(  results))  +  1 );
//// ReDim|_Preserve|As|String|results(count)
         QB.resizeArray(results, [{l:0,u: count}], '', true);  /* STRING */ 
//// results(count)|=||c
         QB.arrayValue(results, [ count]).value =  c;
//// Else
      } else {
//// result|=||result|+||c
         result =  result +  c;
//// If|UCase(Trim$(result))|=||"USING"|Then
         if ((QB.func_UCase( (QB.func__Trim(  result))))  ==  "USING" ) {
//// count|=||UBound(results)|+||1
            count = Math.round( (QB.func_UBound(  results))  +  1 );
//// ReDim|_Preserve|As|String|results(count)
            QB.resizeArray(results, [{l:0,u: count}], '', true);  /* STRING */ 
//// results(count)|=||"USING"
            QB.arrayValue(results, [ count]).value = "USING";
//// result|=||""
            result = "";
//// End|If
         }
//// End|If
      }
//// Next|i
   } 
//// If|result|<>||""|Then
   if ( result !=  "" ) {
//// count|=||UBound(results)|+||1
      count = Math.round( (QB.func_UBound(  results))  +  1 );
//// ReDim|_Preserve|As|String|results(count)
      QB.resizeArray(results, [{l:0,u: count}], '', true);  /* STRING */ 
//// results(count)|=||result
      QB.arrayValue(results, [ count]).value =  result;
//// End|If
   }
//// PrintSplit|=||UBound(results)
   PrintSplit = (QB.func_UBound(  results));
return PrintSplit;
}
async function sub_PrintMethods() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
//// Print|""
   await QB.sub_Print([""]);
//// Print|"Methods"
   await QB.sub_Print(["Methods"]);
//// Print|"------------------------------------------------------------"
   await QB.sub_Print(["------------------------------------------------------------"]);
//// Dim|i|As|Integer
   var i = 0;  /* INTEGER */ 
//// For|i|=||1|To|UBound(methods)
   var ___v00000000D2 = 0; ___l00000000D1: for ( i=  1; (1 > 0) ? ( i <= (QB.func_UBound(  methods))) : ( i >= (QB.func_UBound(  methods)));  i+=1) { if (QB.halted()) { return; } ___v00000000D2++;   if (___v00000000D2 % 100 == 0) { await QB.autoLimit(); }
//// Dim|m|As|Method
      var m = {line:0,lastLine:0,type:'',returnType:'',name:'',uname:'',argc:0,args:'',jsname:'',sync:0,builtin:0,dynamic:0};  /* METHOD */ 
//// m|=||methods(i)
      m = QB.arrayValue(methods, [ i]).value;
//// Print|Str$(m.line)|+||": "|+||m.type|+||" - "|+||m.name|+||" ["|+||m.jsname|+||"] - "|+||m.returnType|+||" - "|+||m.args
      await QB.sub_Print([(QB.func_Str(  m.line))  + ": "  +  m.type + " - "  +  m.name + " ["  +  m.jsname + "] - "  +  m.returnType + " - "  +  m.args]);
//// Next|i
   } 
}
async function sub_PrintTypes() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
//// Print|""
   await QB.sub_Print([""]);
//// Print|"Types"
   await QB.sub_Print(["Types"]);
//// Print|"------------------------------------------------------------"
   await QB.sub_Print(["------------------------------------------------------------"]);
//// Dim|i|As|Integer
   var i = 0;  /* INTEGER */ 
//// For|i|=||1|To|UBound(types)
   var ___v00000000D4 = 0; ___l00000000D3: for ( i=  1; (1 > 0) ? ( i <= (QB.func_UBound(  types))) : ( i >= (QB.func_UBound(  types)));  i+=1) { if (QB.halted()) { return; } ___v00000000D4++;   if (___v00000000D4 % 100 == 0) { await QB.autoLimit(); }
//// Dim|t|As|QBType
      var t = {line:0,name:'',argc:0,args:''};  /* QBTYPE */ 
//// t|=||types(i)
      t = QB.arrayValue(types, [ i]).value;
//// Print|Str$(t.line)|+||": "|+||t.name
      await QB.sub_Print([(QB.func_Str(  t.line))  + ": "  +  t.name]);
//// Dim|v|As|Integer
      var v = 0;  /* INTEGER */ 
//// For|v|=||1|To|UBound(typeVars)
      var ___v00000000D6 = 0; ___l00000000D5: for ( v=  1; (1 > 0) ? ( v <= (QB.func_UBound(  typeVars))) : ( v >= (QB.func_UBound(  typeVars)));  v+=1) { if (QB.halted()) { return; } ___v00000000D6++;   if (___v00000000D6 % 100 == 0) { await QB.autoLimit(); }
//// If|typeVars(i).typeId|=||i|Then
         if (QB.arrayValue(typeVars, [ i]).value .typeId ==   i) {
//// Print|"  -> "|+||typeVars(v).name|+||": "|+||typeVars(v).type
            await QB.sub_Print(["  -> "  + QB.arrayValue(typeVars, [ v]).value .name + ": "  + QB.arrayValue(typeVars, [ v]).value .type]);
//// End|If
         }
//// Next|v
      } 
//// Next|i
   } 
}
async function sub_CopyMethod(fromMethod/*METHOD*/,toMethod/*METHOD*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
//// toMethod.type|=||fromMethod.type
   toMethod.type =  fromMethod.type;
//// toMethod.name|=||fromMethod.name
   toMethod.name =  fromMethod.name;
//// toMethod.returnType|=||fromMethod.returnType
   toMethod.returnType =  fromMethod.returnType;
//// toMethod.name|=||fromMethod.name
   toMethod.name =  fromMethod.name;
//// toMethod.uname|=||fromMethod.uname
   toMethod.uname =  fromMethod.uname;
//// toMethod.argc|=||fromMethod.argc
   toMethod.argc = Math.round(  fromMethod.argc );
//// toMethod.args|=||fromMethod.args
   toMethod.args =  fromMethod.args;
//// toMethod.jsname|=||fromMethod.jsname
   toMethod.jsname =  fromMethod.jsname;
//// toMethod.sync|=||fromMethod.sync
   toMethod.sync = Math.round(  fromMethod.sync );
}
async function sub_AddMethod(m/*METHOD*/,prefix/*STRING*/,sync/*INTEGER*/) {
if (QB.halted()) { return; }; sync = Math.round(sync); 
/* implicit variables: */ 
//// Dim|mcount
   var mcount = 0;  /* SINGLE */ 
//// mcount|=||UBound(methods)|+||1
   mcount = (QB.func_UBound(  methods))  +  1;
//// ReDim|_Preserve|As|Method|methods(mcount)
   QB.resizeArray(methods, [{l:0,u: mcount}], {line:0,lastLine:0,type:'',returnType:'',name:'',uname:'',argc:0,args:'',jsname:'',sync:0,builtin:0,dynamic:0}, true);  /* METHOD */ 
//// If|m.type|=||"FUNCTION"|Then
   if ( m.type ==  "FUNCTION" ) {
//// m.returnType|=||DataTypeFromName(m.name)
      m.returnType = (await func_DataTypeFromName(  m.name));
//// End|If
   }
//// m.uname|=||UCase$(RemoveSuffix(m.name))
   m.uname = (QB.func_UCase( (await func_RemoveSuffix(  m.name))));
//// m.jsname|=||MethodJS(m|,||prefix)
   m.jsname = (await func_MethodJS(  m,    prefix));
//// m.sync|=||sync
   m.sync = Math.round(  sync );
//// methods(mcount)|=||m
   QB.arrayValue(methods, [ mcount]).value =  m;
}
async function sub_AddLocalMethod(m/*METHOD*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
//// Dim|mcount
   var mcount = 0;  /* SINGLE */ 
//// mcount|=||UBound(localMethods)|+||1
   mcount = (QB.func_UBound(  localMethods))  +  1;
//// ReDim|_Preserve|As|Method|localMethods(mcount)
   QB.resizeArray(localMethods, [{l:0,u: mcount}], {line:0,lastLine:0,type:'',returnType:'',name:'',uname:'',argc:0,args:'',jsname:'',sync:0,builtin:0,dynamic:0}, true);  /* METHOD */ 
//// m.uname|=||UCase$(RemoveSuffix(m.name))
   m.uname = (QB.func_UCase( (await func_RemoveSuffix(  m.name))));
//// m.jsname|=||m.name
   m.jsname =  m.name;
//// m.sync|=||True
   m.sync = Math.round(  True );
//// localMethods(mcount)|=||m
   QB.arrayValue(localMethods, [ mcount]).value =  m;
}
async function sub_AddExportMethod(om/*METHOD*/,prefix/*STRING*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
//// Dim|m|As|Method
   var m = {line:0,lastLine:0,type:'',returnType:'',name:'',uname:'',argc:0,args:'',jsname:'',sync:0,builtin:0,dynamic:0};  /* METHOD */ 
//// OBJ.Assign|m|,||om
   await OBJ.sub_Assign(  m,    om);
//// Dim|mcount
   var mcount = 0;  /* SINGLE */ 
//// mcount|=||UBound(exportMethods)|+||1
   mcount = (QB.func_UBound(  exportMethods))  +  1;
//// ReDim|_Preserve|As|Method|exportMethods(mcount)
   QB.resizeArray(exportMethods, [{l:0,u: mcount}], {line:0,lastLine:0,type:'',returnType:'',name:'',uname:'',argc:0,args:'',jsname:'',sync:0,builtin:0,dynamic:0}, true);  /* METHOD */ 
//// If|m.type|=||"FUNCTION"|Then
   if ( m.type ==  "FUNCTION" ) {
//// m.returnType|=||DataTypeFromName(m.name)
      m.returnType = (await func_DataTypeFromName(  m.name));
//// End|If
   }
//// m.uname|=||UCase$(RemoveSuffix(m.name))
   m.uname = (QB.func_UCase( (await func_RemoveSuffix(  m.name))));
//// m.jsname|=||MethodJS(m|,||prefix)
   m.jsname = (await func_MethodJS(  m,    prefix));
//// m.uname|=||UCase$(prefix)|+||m.uname
   m.uname = (QB.func_UCase(  prefix))  +  m.uname;
//// m.name|=||prefix|+||m.name
   m.name =  prefix +  m.name;
//// m.sync|=||True
   m.sync = Math.round(  True );
//// exportMethods(mcount)|=||m
   QB.arrayValue(exportMethods, [ mcount]).value =  m;
}
async function sub_AddLibMethod(m/*METHOD*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
//// If|activeModule|=||undefined|Then
   if ( activeModule ==   undefined) {
//// Exit|Sub
      return;
//// End|If
   }
//// Dim|libMethods(0)|As|Method
   var libMethods = QB.initArray([{l:0,u: 0}], {line:0,lastLine:0,type:'',returnType:'',name:'',uname:'',argc:0,args:'',jsname:'',sync:0,builtin:0,dynamic:0});  /* METHOD */ 
//// libMethods|=||activeModule.exportMethods
   libMethods =  activeModule.exportMethods;
//// Dim|mcount
   var mcount = 0;  /* SINGLE */ 
//// mcount|=||UBound(libMethods)|+||1
   mcount = (QB.func_UBound(  libMethods))  +  1;
//// ReDim|_Preserve|As|Method|libMethods(mcount)
   QB.resizeArray(libMethods, [{l:0,u: mcount}], {line:0,lastLine:0,type:'',returnType:'',name:'',uname:'',argc:0,args:'',jsname:'',sync:0,builtin:0,dynamic:0}, true);  /* METHOD */ 
//// If|m.type|=||"FUNCTION"|Then
   if ( m.type ==  "FUNCTION" ) {
//// m.returnType|=||DataTypeFromName(m.name)
      m.returnType = (await func_DataTypeFromName(  m.name));
//// End|If
   }
//// m.uname|=||UCase$(RemoveSuffix(m.name))
   m.uname = (QB.func_UCase( (await func_RemoveSuffix(  m.name))));
//// m.sync|=||True
   m.sync = Math.round(  True );
//// libMethods(mcount)|=||m
   QB.arrayValue(libMethods, [ mcount]).value =  m;
}
async function sub_AddExportConst(ov/*VARIABLE*/,prefix/*STRING*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
//// Dim|v|As|Variable
   var v = {type:'',name:'',jsname:'',isConst:0,isArray:0,arraySize:0,typeId:0};  /* VARIABLE */ 
//// OBJ.Assign|v|,||ov
   await OBJ.sub_Assign(  v,    ov);
//// v.uname|=||UCase$(prefix)|+||v.uname
   v.uname = (QB.func_UCase(  prefix))  +  v.uname;
//// v.name|=||prefix|+||v.name
   v.name =  prefix +  v.name;
//// AddVariable|v|,||exportConsts()
   await sub_AddVariable(  v,   exportConsts);
}
async function sub_AddLibConst(vname/*STRING*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
//// If|activeModule|=||undefined|Then
   if ( activeModule ==   undefined) {
//// Exit|Sub
      return;
//// End|If
   }
//// Dim|v|As|Variable
   var v = {type:'',name:'',jsname:'',isConst:0,isArray:0,arraySize:0,typeId:0};  /* VARIABLE */ 
//// v.type|=||"CONST"
   v.type = "CONST";
//// v.name|=||vname
   v.name =  vname;
//// v.isConst|=||True
   v.isConst = Math.round(  True );
//// AddVariable|v|,||activeModule.exportConsts
   await sub_AddVariable(  v,    activeModule.exportConsts);
}
async function sub_AddGXMethod(mtype/*STRING*/,mname/*STRING*/,sync/*INTEGER*/) {
if (QB.halted()) { return; }; sync = Math.round(sync); 
/* implicit variables: */ 
//// Dim|mcount
   var mcount = 0;  /* SINGLE */ 
//// mcount|=||UBound(methods)|+||1
   mcount = (QB.func_UBound(  methods))  +  1;
//// ReDim|_Preserve|As|Method|methods(mcount)
   QB.resizeArray(methods, [{l:0,u: mcount}], {line:0,lastLine:0,type:'',returnType:'',name:'',uname:'',argc:0,args:'',jsname:'',sync:0,builtin:0,dynamic:0}, true);  /* METHOD */ 
//// Dim|m|As|Method
   var m = {line:0,lastLine:0,type:'',returnType:'',name:'',uname:'',argc:0,args:'',jsname:'',sync:0,builtin:0,dynamic:0};  /* METHOD */ 
//// m.type|=||mtype
   m.type =  mtype;
//// m.name|=||mname
   m.name =  mname;
//// m.uname|=||UCase$(m.name)
   m.uname = (QB.func_UCase(  m.name));
//// m.sync|=||sync
   m.sync = Math.round(  sync );
//// m.builtin|=||True
   m.builtin = Math.round(  True );
//// m.jsname|=||GXMethodJS(RemoveSuffix(mname))
   m.jsname = (await func_GXMethodJS( (await func_RemoveSuffix(  mname))));
//// If|mtype|=||"FUNCTION"|Then
   if ( mtype ==  "FUNCTION" ) {
//// m.returnType|=||DataTypeFromName(mname)
      m.returnType = (await func_DataTypeFromName(  mname));
//// End|If
   }
//// methods(mcount)|=||m
   QB.arrayValue(methods, [ mcount]).value =  m;
}
async function sub_AddQBMethod(mtype/*STRING*/,mname/*STRING*/,sync/*INTEGER*/) {
if (QB.halted()) { return; }; sync = Math.round(sync); 
/* implicit variables: */ 
//// Dim|m|As|Method
   var m = {line:0,lastLine:0,type:'',returnType:'',name:'',uname:'',argc:0,args:'',jsname:'',sync:0,builtin:0,dynamic:0};  /* METHOD */ 
//// m.type|=||mtype
   m.type =  mtype;
//// m.name|=||mname
   m.name =  mname;
//// m.builtin|=||True
   m.builtin = Math.round(  True );
//// AddMethod|m|,||"QB."|,||sync
   await sub_AddMethod(  m,   "QB." ,    sync);
//// If|InStr(mname|,||"_")|=||1|Then
   if ((QB.func_InStr(  mname,   "_"))  ==   1) {
//// Dim|m2|As|Method
      var m2 = {line:0,lastLine:0,type:'',returnType:'',name:'',uname:'',argc:0,args:'',jsname:'',sync:0,builtin:0,dynamic:0};  /* METHOD */ 
//// CopyMethod|methods(UBound(methods))|,||m2
      await sub_CopyMethod( QB.arrayValue(methods, [(QB.func_UBound(  methods))]).value ,    m2);
//// m2.name|=||Mid$(mname|,||2)
      m2.name = (QB.func_Mid(  mname,    2));
//// m2.uname|=||UCase$(RemoveSuffix(m2.name))
      m2.uname = (QB.func_UCase( (await func_RemoveSuffix(  m2.name))));
//// m2.builtin|=||True
      m2.builtin = Math.round(  True );
//// Dim|mcount
      var mcount = 0;  /* SINGLE */ 
//// mcount|=||UBound(methods)|+||1
      mcount = (QB.func_UBound(  methods))  +  1;
//// ReDim|_Preserve|As|Method|methods(mcount)
      QB.resizeArray(methods, [{l:0,u: mcount}], {line:0,lastLine:0,type:'',returnType:'',name:'',uname:'',argc:0,args:'',jsname:'',sync:0,builtin:0,dynamic:0}, true);  /* METHOD */ 
//// methods(mcount)|=||m2
      QB.arrayValue(methods, [ mcount]).value =  m2;
//// End|If
   }
}
async function sub_AddNativeMethod(mtype/*STRING*/,mname/*STRING*/,jsname/*STRING*/,sync/*INTEGER*/) {
if (QB.halted()) { return; }; sync = Math.round(sync); 
/* implicit variables: */ 
//// Dim|m|As|Method
   var m = {line:0,lastLine:0,type:'',returnType:'',name:'',uname:'',argc:0,args:'',jsname:'',sync:0,builtin:0,dynamic:0};  /* METHOD */ 
//// m.type|=||mtype
   m.type =  mtype;
//// m.name|=||mname
   m.name =  mname;
//// m.uname|=||UCase$(m.name)
   m.uname = (QB.func_UCase(  m.name));
//// m.jsname|=||jsname
   m.jsname =  jsname;
//// m.sync|=||sync
   m.sync = Math.round(  sync );
//// m.builtin|=||True
   m.builtin = Math.round(  True );
//// Dim|mcount
   var mcount = 0;  /* SINGLE */ 
//// mcount|=||UBound(methods)|+||1
   mcount = (QB.func_UBound(  methods))  +  1;
//// ReDim|_Preserve|As|Method|methods(mcount)
   QB.resizeArray(methods, [{l:0,u: mcount}], {line:0,lastLine:0,type:'',returnType:'',name:'',uname:'',argc:0,args:'',jsname:'',sync:0,builtin:0,dynamic:0}, true);  /* METHOD */ 
//// methods(mcount)|=||m
   QB.arrayValue(methods, [ mcount]).value =  m;
}
async function sub_AddLine(lineIndex/*INTEGER*/,fline/*STRING*/) {
if (QB.halted()) { return; }; lineIndex = Math.round(lineIndex); 
/* implicit variables: */ 
//// __AddLine|lineIndex|,||fline
   await sub___AddLine(  lineIndex,    fline);
}
async function sub___AddLine(lineIndex/*INTEGER*/,fline/*STRING*/) {
if (QB.halted()) { return; }; lineIndex = Math.round(lineIndex); 
/* implicit variables: */ 
//// Dim|lcount|As|Integer
   var lcount = 0;  /* INTEGER */ 
//// lcount|=||UBound(lines)|+||1
   lcount = Math.round( (QB.func_UBound(  lines))  +  1 );
//// ReDim|_Preserve|As|CodeLine|lines(lcount)
   QB.resizeArray(lines, [{l:0,u: lcount}], {line:0,text:'',mtype:0,moduleId:0,module:0}, true);  /* CODELINE */ 
//// lines(lcount).line|=||lineIndex
   QB.arrayValue(lines, [ lcount]).value .line = Math.round(  lineIndex );
//// lines(lcount).text|=||fline
   QB.arrayValue(lines, [ lcount]).value .text =  fline;
//// lines(lcount).module|=||activeModule
   QB.arrayValue(lines, [ lcount]).value .module =  activeModule;
}
async function sub_AddJSLine(sourceLine/*INTEGER*/,jsline/*STRING*/) {
if (QB.halted()) { return; }; sourceLine = Math.round(sourceLine); 
/* implicit variables: */ 
//// Dim|lcount|As|Integer
   var lcount = 0;  /* INTEGER */ 
//// lcount|=||UBound(jsLines)|+||1
   lcount = Math.round( (QB.func_UBound(  jsLines))  +  1 );
//// ReDim|_Preserve|As|CodeLine|jsLines(lcount)
   QB.resizeArray(jsLines, [{l:0,u: lcount}], {line:0,text:'',mtype:0,moduleId:0,module:0}, true);  /* CODELINE */ 
//// jsLines(lcount).line|=||sourceLine
   QB.arrayValue(jsLines, [ lcount]).value .line = Math.round(  sourceLine );
//// jsLines(lcount).text|=||jsline
   QB.arrayValue(jsLines, [ lcount]).value .text =  jsline;
}
async function sub_AddWarning(sourceLine/*INTEGER*/,msgText/*STRING*/) {
if (QB.halted()) { return; }; sourceLine = Math.round(sourceLine); 
/* implicit variables: */ 
//// Dim|lcount|As|Integer
   var lcount = 0;  /* INTEGER */ 
//// lcount|=||UBound(warnings)|+||1
   lcount = Math.round( (QB.func_UBound(  warnings))  +  1 );
//// ReDim|_Preserve|As|CodeLine|warnings(lcount)
   QB.resizeArray(warnings, [{l:0,u: lcount}], {line:0,text:'',mtype:0,moduleId:0,module:0}, true);  /* CODELINE */ 
//// Dim|l|As|Integer
   var l = 0;  /* INTEGER */ 
//// If|(sourceLine|>|0)|Then
   if (( sourceLine > 0) ) {
//// l|=||lines(sourceLine).line
      l = Math.round( QB.arrayValue(lines, [ sourceLine]).value .line );
//// End|If
   }
//// warnings(lcount).line|=||l
   QB.arrayValue(warnings, [ lcount]).value .line = Math.round(  l );
//// warnings(lcount).text|=||msgText
   QB.arrayValue(warnings, [ lcount]).value .text =  msgText;
//// warnings(lcount).moduleId|=||currentModuleId
   QB.arrayValue(warnings, [ lcount]).value .moduleId = Math.round(  currentModuleId );
//// warnings(lcount).module|=||lines(sourceLine).module
   QB.arrayValue(warnings, [ lcount]).value .module = QB.arrayValue(lines, [ sourceLine]).value .module;
}
async function sub_AddError(sourceLine/*INTEGER*/,msgText/*STRING*/) {
if (QB.halted()) { return; }; sourceLine = Math.round(sourceLine); 
/* implicit variables: */ 
//// AddWarning|sourceLine|,||msgText
   await sub_AddWarning(  sourceLine,    msgText);
//// warnings(UBound(warnings)).mtype|=||MERROR
   QB.arrayValue(warnings, [(QB.func_UBound(  warnings))]).value .mtype = Math.round(  MERROR );
}
async function sub_AddConst(vname/*STRING*/,methodName/*STRING*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
//// Dim|v|As|Variable
   var v = {type:'',name:'',jsname:'',isConst:0,isArray:0,arraySize:0,typeId:0};  /* VARIABLE */ 
//// v.type|=||"CONST"
   v.type = "CONST";
//// v.name|=||vname
   v.name =  vname;
//// v.isConst|=||True
   v.isConst = Math.round(  True );
//// If|methodName|=||""|Then
   if ( methodName ==  "" ) {
//// AddVariable|v|,||globalVars()
      await sub_AddVariable(  v,   globalVars);
//// Else
   } else {
//// AddVariable|v|,||localVars()
      await sub_AddVariable(  v,   localVars);
//// End|If
   }
}
async function sub_AddGXConst(vname/*STRING*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
//// Dim|v|As|Variable
   var v = {type:'',name:'',jsname:'',isConst:0,isArray:0,arraySize:0,typeId:0};  /* VARIABLE */ 
//// v.type|=||"CONST"
   v.type = "CONST";
//// v.name|=||vname
   v.name =  vname;
//// If|vname|=||"GX_TRUE"|Then
   if ( vname ==  "GX_TRUE" ) {
//// v.jsname|=||"GX.TRUE"
      v.jsname = "GX.TRUE";
//// ElseIf|vname|=||"GX_FALSE"|Then
   } else if ( vname ==  "GX_FALSE" ) {
//// v.jsname|=||"GX.FALSE"
      v.jsname = "GX.FALSE";
//// Else
   } else {
//// Dim|jsname|As|String
      var jsname = '';  /* STRING */ 
//// jsname|=||Mid$(vname|,||3|,||Len(vname)|-||2)
      jsname = (QB.func_Mid(  vname,    3,   (QB.func_Len(  vname))  -  2));
//// If|Left$(jsname|,||1)|=||"_"|Then
      if ((QB.func_Left(  jsname,    1))  ==  "_" ) {
//// jsname|=||Right$(jsname|,||Len(jsname)|-||1)
         jsname = (QB.func_Right(  jsname,   (QB.func_Len(  jsname))  -  1));
//// End|If
      }
//// v.jsname|=||"GX."|+||jsname
      v.jsname = "GX."  +  jsname;
//// End|If
   }
//// v.isConst|=||True
   v.isConst = Math.round(  True );
//// AddVariable|v|,||globalVars()
   await sub_AddVariable(  v,   globalVars);
}
async function sub_AddQBConst(vname/*STRING*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
//// Dim|v|As|Variable
   var v = {type:'',name:'',jsname:'',isConst:0,isArray:0,arraySize:0,typeId:0};  /* VARIABLE */ 
//// v.type|=||"CONST"
   v.type = "CONST";
//// v.name|=||vname
   v.name =  vname;
//// v.jsname|=||"QB."|+||vname
   v.jsname = "QB."  +  vname;
//// v.isConst|=||True
   v.isConst = Math.round(  True );
//// AddVariable|v|,||globalVars()
   await sub_AddVariable(  v,   globalVars);
//// If|InStr(vname|,||"_")|=||1|Then
   if ((QB.func_InStr(  vname,   "_"))  ==   1) {
//// Dim|v2|As|Variable
      var v2 = {type:'',name:'',jsname:'',isConst:0,isArray:0,arraySize:0,typeId:0};  /* VARIABLE */ 
//// v2.type|=||v.type
      v2.type =  v.type;
//// v2.name|=||Mid$(v.name|,||2)
      v2.name = (QB.func_Mid(  v.name,    2));
//// v2.jsname|=||v.jsname
      v2.jsname =  v.jsname;
//// v2.isConst|=||v.isConst
      v2.isConst = Math.round(  v.isConst );
//// AddVariable|v2|,||globalVars()
      await sub_AddVariable(  v2,   globalVars);
//// End|If
   }
}
async function sub_AddGlobal(vname/*STRING*/,vtype/*STRING*/,arraySize/*INTEGER*/) {
if (QB.halted()) { return; }; arraySize = Math.round(arraySize); 
/* implicit variables: */ 
//// Dim|v|As|Variable
   var v = {type:'',name:'',jsname:'',isConst:0,isArray:0,arraySize:0,typeId:0};  /* VARIABLE */ 
//// v.type|=||vtype
   v.type =  vtype;
//// v.name|=||vname
   v.name =  vname;
//// v.isArray|=||arraySize|>|-|1
   v.isArray = Math.round(  arraySize > - 1 );
//// v.arraySize|=||arraySize
   v.arraySize = Math.round(  arraySize );
//// AddVariable|v|,||globalVars()
   await sub_AddVariable(  v,   globalVars);
}
async function sub_AddLocal(vname/*STRING*/,vtype/*STRING*/,arraySize/*INTEGER*/) {
if (QB.halted()) { return; }; arraySize = Math.round(arraySize); 
/* implicit variables: */ 
//// Dim|v|As|Variable
   var v = {type:'',name:'',jsname:'',isConst:0,isArray:0,arraySize:0,typeId:0};  /* VARIABLE */ 
//// v.type|=||vtype
   v.type =  vtype;
//// v.name|=||vname
   v.name =  vname;
//// v.isArray|=||arraySize|>|-|1
   v.isArray = Math.round(  arraySize > - 1 );
//// v.arraySize|=||arraySize
   v.arraySize = Math.round(  arraySize );
//// AddVariable|v|,||localVars()
   await sub_AddVariable(  v,   localVars);
}
async function sub_AddVariable(bvar/*VARIABLE*/,vlist/*VARIABLE*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
//// Dim|vcount
   var vcount = 0;  /* SINGLE */ 
//// vcount|=||UBound(vlist)|+||1
   vcount = (QB.func_UBound(  vlist))  +  1;
//// ReDim|_Preserve|As|Variable|vlist(vcount)
   QB.resizeArray(vlist, [{l:0,u: vcount}], {type:'',name:'',jsname:'',isConst:0,isArray:0,arraySize:0,typeId:0}, true);  /* VARIABLE */ 
//// Dim|nvar|As|Variable
   var nvar = {type:'',name:'',jsname:'',isConst:0,isArray:0,arraySize:0,typeId:0};  /* VARIABLE */ 
//// nvar.type|=||NormalizeType(bvar.type)
   nvar.type = (await func_NormalizeType(  bvar.type));
//// nvar.name|=||bvar.name
   nvar.name =  bvar.name;
//// nvar.jsname|=||bvar.jsname
   nvar.jsname =  bvar.jsname;
//// nvar.isConst|=||bvar.isConst
   nvar.isConst = Math.round(  bvar.isConst );
//// nvar.isArray|=||bvar.isArray
   nvar.isArray = Math.round(  bvar.isArray );
//// nvar.arraySize|=||bvar.arraySize
   nvar.arraySize = Math.round(  bvar.arraySize );
//// nvar.typeId|=||bvar.typeId
   nvar.typeId = Math.round(  bvar.typeId );
//// If|nvar.jsname|=||""|Then
   if ( nvar.jsname ==  "" ) {
//// nvar.jsname|=||VarJSName(nvar.name)
      nvar.jsname = (await func_VarJSName(  nvar.name));
//// bvar.jsname|=||nvar.jsname
      bvar.jsname =  nvar.jsname;
//// End|If
   }
//// If|IsJSReservedWord(nvar.jsname)|Then
   if ((await func_IsJSReservedWord(  nvar.jsname)) ) {
//// nvar.jsname|=||nvar.jsname|+||"_"|+||GenJSName$
      nvar.jsname =  nvar.jsname + "_"  + await func_GenJSName();
//// bvar.jsname|=||nvar.jsname
      bvar.jsname =  nvar.jsname;
//// End|If
   }
//// vlist(vcount)|=||nvar
   QB.arrayValue(vlist, [ vcount]).value =  nvar;
}
async function func_NormalizeType(itype/*STRING*/) {
if (QB.halted()) { return; }; 
var NormalizeType = null;
/* implicit variables: */ 
//// Dim|otype|As|String
   var otype = '';  /* STRING */ 
//// If|itype|=||"BIT"|Then
   if ( itype ==  "BIT" ) {
//// otype|=||"_BIT"
      otype = "_BIT";
//// ElseIf|itype|=||"_UNSIGNED BIT"|Then
   } else if ( itype ==  "_UNSIGNED BIT" ) {
//// otype|=||"_UNSIGNED _BIT"
      otype = "_UNSIGNED _BIT";
//// ElseIf|itype|=||"UNSIGNED _BIT"|Then
   } else if ( itype ==  "UNSIGNED _BIT" ) {
//// otype|=||"_UNSIGNED _BIT"
      otype = "_UNSIGNED _BIT";
//// ElseIf|itype|=||"UNSIGNED BIT"|Then
   } else if ( itype ==  "UNSIGNED BIT" ) {
//// otype|=||"_UNSIGNED _BIT"
      otype = "_UNSIGNED _BIT";
//// ElseIf|itype|=||"BYTE"|Then
   } else if ( itype ==  "BYTE" ) {
//// otype|=||"_BYTE"
      otype = "_BYTE";
//// ElseIf|itype|=||"_UNSIGNED BYTE"|Then
   } else if ( itype ==  "_UNSIGNED BYTE" ) {
//// otype|=||"_UNSIGNED _BYTE"
      otype = "_UNSIGNED _BYTE";
//// ElseIf|itype|=||"UNSIGNED _BYTE"|Then
   } else if ( itype ==  "UNSIGNED _BYTE" ) {
//// otype|=||"_UNSIGNED _BYTE"
      otype = "_UNSIGNED _BYTE";
//// ElseIf|itype|=||"UNSIGNED BYTE"|Then
   } else if ( itype ==  "UNSIGNED BYTE" ) {
//// otype|=||"_UNSIGNED _BYTE"
      otype = "_UNSIGNED _BYTE";
//// ElseIf|itype|=||"UNSIGNED INTEGER"|Then
   } else if ( itype ==  "UNSIGNED INTEGER" ) {
//// otype|=||"_UNSIGNED INTEGER"
      otype = "_UNSIGNED INTEGER";
//// ElseIf|itype|=||"UNSIGNED LONG"|Then
   } else if ( itype ==  "UNSIGNED LONG" ) {
//// otype|=||"_UNSIGNED LONG"
      otype = "_UNSIGNED LONG";
//// ElseIf|itype|=||"INTEGER64"|Then
   } else if ( itype ==  "INTEGER64" ) {
//// otype|=||"_INTEGER64"
      otype = "_INTEGER64";
//// ElseIf|itype|=||"_UNSIGNED INTEGER64"|Then
   } else if ( itype ==  "_UNSIGNED INTEGER64" ) {
//// otype|=||"_UNSIGNED _INTEGER64"
      otype = "_UNSIGNED _INTEGER64";
//// ElseIf|itype|=||"UNSIGNED _INTEGER64"|Then
   } else if ( itype ==  "UNSIGNED _INTEGER64" ) {
//// otype|=||"_UNSIGNED _INTEGER64"
      otype = "_UNSIGNED _INTEGER64";
//// ElseIf|itype|=||"UNSIGNED INTEGER64"|Then
   } else if ( itype ==  "UNSIGNED INTEGER64" ) {
//// otype|=||"_UNSIGNED _INTEGER64"
      otype = "_UNSIGNED _INTEGER64";
//// ElseIf|itype|=||"FLOAT"|Then
   } else if ( itype ==  "FLOAT" ) {
//// otype|=||"_FLOAT"
      otype = "_FLOAT";
//// ElseIf|itype|=||"OFFSET"|Then
   } else if ( itype ==  "OFFSET" ) {
//// otype|=||"_OFFSET"
      otype = "_OFFSET";
//// ElseIf|itype|=||"_UNSIGNED OFFSET"|Then
   } else if ( itype ==  "_UNSIGNED OFFSET" ) {
//// otype|=||"_UNSIGNED _OFFSET"
      otype = "_UNSIGNED _OFFSET";
//// ElseIf|itype|=||"UNSIGNED _OFFSET"|Then
   } else if ( itype ==  "UNSIGNED _OFFSET" ) {
//// otype|=||"_UNSIGNED _OFFSET"
      otype = "_UNSIGNED _OFFSET";
//// ElseIf|itype|=||"UNSIGNED OFFSET"|Then
   } else if ( itype ==  "UNSIGNED OFFSET" ) {
//// otype|=||"_UNSIGNED _OFFSET"
      otype = "_UNSIGNED _OFFSET";
//// Else
   } else {
//// otype|=||itype
      otype =  itype;
//// End|If
   }
//// NormalizeType|=||otype
   NormalizeType =  otype;
return NormalizeType;
}
async function sub_AddType(t/*QBTYPE*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
//// Dim|tcount
   var tcount = 0;  /* SINGLE */ 
//// tcount|=||UBound(types)|+||1
   tcount = (QB.func_UBound(  types))  +  1;
//// ReDim|_Preserve|As|QBType|types(tcount)
   QB.resizeArray(types, [{l:0,u: tcount}], {line:0,name:'',argc:0,args:''}, true);  /* QBTYPE */ 
//// types(tcount)|=||t
   QB.arrayValue(types, [ tcount]).value =  t;
}
async function sub_AddSystemType(tname/*STRING*/,args/*STRING*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
//// Dim|t|As|QBType
   var t = {line:0,name:'',argc:0,args:''};  /* QBTYPE */ 
//// t.name|=||tname
   t.name =  tname;
//// AddType|t
   await sub_AddType(  t);
//// Dim|typeId|As|Integer
   var typeId = 0;  /* INTEGER */ 
//// typeId|=||UBound(types)
   typeId = Math.round( (QB.func_UBound(  types)) );
//// Dim|count|As|Integer
   var count = 0;  /* INTEGER */ 
//// ReDim|As|String|pairs(0)
   var pairs = QB.initArray([{l:0,u: 0}], '');  /* STRING */ 
//// count|=||Split(args|,||","|,||pairs())
   count = Math.round( (await func_Split(  args,   "," ,   pairs)) );
//// Dim|i|As|Integer
   var i = 0;  /* INTEGER */ 
//// For|i|=||1|To|UBound(pairs)
   var ___v00000000D8 = 0; ___l00000000D7: for ( i=  1; (1 > 0) ? ( i <= (QB.func_UBound(  pairs))) : ( i >= (QB.func_UBound(  pairs)));  i+=1) { if (QB.halted()) { return; } ___v00000000D8++;   if (___v00000000D8 % 100 == 0) { await QB.autoLimit(); }
//// ReDim|As|String|nv(0)
      var nv = QB.initArray([{l:0,u: 0}], '');  /* STRING */ 
//// count|=||Split(pairs(i)|,||":"|,||nv())
      count = Math.round( (await func_Split( QB.arrayValue(pairs, [ i]).value ,   ":" ,   nv)) );
//// Dim|tvar|As|Variable
      var tvar = {type:'',name:'',jsname:'',isConst:0,isArray:0,arraySize:0,typeId:0};  /* VARIABLE */ 
//// tvar.typeId|=||typeId
      tvar.typeId = Math.round(  typeId );
//// tvar.name|=||nv(1)
      tvar.name = QB.arrayValue(nv, [ 1]).value;
//// tvar.type|=||UCase$(nv(2))
      tvar.type = (QB.func_UCase( QB.arrayValue(nv, [ 2]).value));
//// AddVariable|tvar|,||typeVars()
      await sub_AddVariable(  tvar,   typeVars);
//// Next|i
   } 
}
async function func_MainEnd() {
if (QB.halted()) { return; }; 
var MainEnd = null;
/* implicit variables: */ 
//// If|programMethods|=||0|Then
   if ( programMethods ==   0) {
//// MainEnd|=||UBound(lines)
      MainEnd = (QB.func_UBound(  lines));
//// Else
   } else {
//// MainEnd|=||methods(1).line|-||1
      MainEnd = QB.arrayValue(methods, [ 1]).value .line -  1;
//// End|If
   }
return MainEnd;
}
async function func_RemoveSuffix(vname/*STRING*/) {
if (QB.halted()) { return; }; 
var RemoveSuffix = null;
/* implicit variables: */ 
//// Dim|i|As|Integer
   var i = 0;  /* INTEGER */ 
//// Dim|done|As|Integer
   var done = 0;  /* INTEGER */ 
//// Dim|c|As|String
   var c = '';  /* STRING */ 
//// vname|=||String.Trim(vname)
   vname = (await String.func_Trim(  vname));
//// i|=||Len(vname)
   i = Math.round( (QB.func_Len(  vname)) );
//// While|Not|done
   var ___v00000000DA = 0; ___l00000000D9: while (~ done) { if (QB.halted()) { return; }___v00000000DA++;   if (___v00000000DA % 100 == 0) { await QB.autoLimit(); }
//// c|=||Mid$(vname|,||i|,||1)
      c = (QB.func_Mid(  vname,    i,    1));
//// If|c|=||"`"|Or|c|=||"%"|Or|c|=||"&"|Or|c|=||"$"|Or|c|=||"~"|Or|c|=||"!"|Or|c|=||"#"|Then
      if ( c ==  "`"  |  c ==  "%"  |  c ==  "&"  |  c ==  "$"  |  c ==  "~"  |  c ==  "!"  |  c ==  "#" ) {
//// i|=||i|-||1
         i = Math.round(  i -  1 );
//// Else
      } else {
//// done|=||True
         done = Math.round(  True );
//// End|If
      }
//// Wend
   }
//// RemoveSuffix|=||Left$(vname|,||i)
   RemoveSuffix = (QB.func_Left(  vname,    i));
return RemoveSuffix;
}
async function func_IsJSReservedWord(vname/*STRING*/) {
if (QB.halted()) { return; }; 
var IsJSReservedWord = null;
/* implicit variables: */ 
//// Dim|As|Integer|found|,||i
   var found = 0;  /* INTEGER */ var i = 0;  /* INTEGER */ 
//// For|i|=||1|To|UBound(jsReservedWords)
   var ___v00000000DC = 0; ___l00000000DB: for ( i=  1; (1 > 0) ? ( i <= (QB.func_UBound(  jsReservedWords))) : ( i >= (QB.func_UBound(  jsReservedWords)));  i+=1) { if (QB.halted()) { return; } ___v00000000DC++;   if (___v00000000DC % 100 == 0) { await QB.autoLimit(); }
//// If|jsReservedWords(i)|=||vname|Then
      if (QB.arrayValue(jsReservedWords, [ i]).value  ==   vname) {
//// found|=||True
         found = Math.round(  True );
//// Exit|For
         break ___l00000000DB;
//// End|If
      }
//// Next|i
   } 
//// IsJSReservedWord|=||found
   IsJSReservedWord =  found;
return IsJSReservedWord;
}
async function func_DataTypeFromName(vname/*STRING*/) {
if (QB.halted()) { return; }; 
var DataTypeFromName = null;
/* implicit variables: */ 
//// Dim|dt|As|String
   var dt = '';  /* STRING */ 
//// If|String.EndsWith(vname|,||"$")|Then
   if ((await String.func_EndsWith(  vname,   "$")) ) {
//// dt|=||"STRING"
      dt = "STRING";
//// ElseIf|String.EndsWith(vname|,||"`")|Then
   } else if ((await String.func_EndsWith(  vname,   "`")) ) {
//// dt|=||"_BIT"
      dt = "_BIT";
//// ElseIf|String.EndsWith(vname|,||"%%")|Then
   } else if ((await String.func_EndsWith(  vname,   "%%")) ) {
//// dt|=||"_BYTE"
      dt = "_BYTE";
//// ElseIf|String.EndsWith(vname|,||"~%")|Then
   } else if ((await String.func_EndsWith(  vname,   "~%")) ) {
//// dt|=||"_UNSIGNED INTEGER"
      dt = "_UNSIGNED INTEGER";
//// ElseIf|String.EndsWith(vname|,||"%")|Then
   } else if ((await String.func_EndsWith(  vname,   "%")) ) {
//// dt|=||"INTEGER"
      dt = "INTEGER";
//// ElseIf|String.EndsWith(vname|,||"~&&")|Then
   } else if ((await String.func_EndsWith(  vname,   "~&&")) ) {
//// dt|=||"_UNSIGNED INTEGER64"
      dt = "_UNSIGNED INTEGER64";
//// ElseIf|String.EndsWith(vname|,||"&&")|Then
   } else if ((await String.func_EndsWith(  vname,   "&&")) ) {
//// dt|=||"_INTEGER64"
      dt = "_INTEGER64";
//// ElseIf|String.EndsWith(vname|,||"~&")|Then
   } else if ((await String.func_EndsWith(  vname,   "~&")) ) {
//// dt|=||"_UNSIGNED LONG"
      dt = "_UNSIGNED LONG";
//// ElseIf|String.EndsWith(vname|,||"##")|Then
   } else if ((await String.func_EndsWith(  vname,   "##")) ) {
//// dt|=||"_FLOAT"
      dt = "_FLOAT";
//// ElseIf|String.EndsWith(vname|,||"#")|Then
   } else if ((await String.func_EndsWith(  vname,   "#")) ) {
//// dt|=||"DOUBLE"
      dt = "DOUBLE";
//// ElseIf|String.EndsWith(vname|,||"~%&")|Then
   } else if ((await String.func_EndsWith(  vname,   "~%&")) ) {
//// dt|=||"_UNSIGNED _OFFSET"
      dt = "_UNSIGNED _OFFSET";
//// ElseIf|String.EndsWith(vname|,||"%&")|Then
   } else if ((await String.func_EndsWith(  vname,   "%&")) ) {
//// dt|=||"_OFFSET"
      dt = "_OFFSET";
//// ElseIf|String.EndsWith(vname|,||"&")|Then
   } else if ((await String.func_EndsWith(  vname,   "&")) ) {
//// dt|=||"LONG"
      dt = "LONG";
//// ElseIf|String.EndsWith(vname|,||"!")|Then
   } else if ((await String.func_EndsWith(  vname,   "!")) ) {
//// dt|=||"SINGLE"
      dt = "SINGLE";
//// Else
   } else {
//// dt|=||"SINGLE"
      dt = "SINGLE";
//// End|If
   }
//// DataTypeFromName|=||dt
   DataTypeFromName =  dt;
return DataTypeFromName;
}
async function func_Join(parts/*STRING*/,startIndex/*INTEGER*/,endIndex/*INTEGER*/,delimiter/*STRING*/) {
if (QB.halted()) { return; }; startIndex = Math.round(startIndex); endIndex = Math.round(endIndex); 
var Join = null;
/* implicit variables: */ 
//// If|endIndex|=||-||1|Then
   if ( endIndex ==   -  1) {
//// endIndex|=||UBound(parts)
      endIndex = Math.round( (QB.func_UBound(  parts)) );
//// End|If
   }
//// Dim|s|As|String
   var s = '';  /* STRING */ 
//// Dim|i|As|Integer
   var i = 0;  /* INTEGER */ 
//// For|i|=||startIndex|To|endIndex
   var ___v00000000DE = 0; ___l00000000DD: for ( i=  startIndex; (1 > 0) ? ( i <=  endIndex) : ( i >=  endIndex);  i+=1) { if (QB.halted()) { return; } ___v00000000DE++;   if (___v00000000DE % 100 == 0) { await QB.autoLimit(); }
//// s|=||s|+||parts(i)
      s =  s + QB.arrayValue(parts, [ i]).value;
//// If|i|<>||UBound(parts)|Then
      if ( i !=  (QB.func_UBound(  parts)) ) {
//// s|=||s|+||delimiter
         s =  s +  delimiter;
//// End|If
      }
//// Next|i
   } 
//// Join|=||s
   Join =  s;
return Join;
}
async function func_GetMapKeys(map/*SINGLE*/) {
if (QB.halted()) { return; }; 
var GetMapKeys = null;
/* implicit variables: */ 
//// Dim|keys(0)|As|Object
   var keys = QB.initArray([{l:0,u: 0}], {});  /* OBJECT */ 
//// keys|=||OBJ.Keys(map)
   keys = (await OBJ.func_Keys(  map));
//// Dim|size|As|Integer
   var size = 0;  /* INTEGER */ 
//// size|=||UBound(keys)|-||2
   size = Math.round( (QB.func_UBound(  keys))  -  2 );
//// Dim|results(size)|As|String
   var results = QB.initArray([{l:0,u: size}], '');  /* STRING */ 
//// Dim|i|As|Integer
   var i = 0;  /* INTEGER */ 
//// For|i|=||3|To|UBound(keys)
   var ___v00000000E0 = 0; ___l00000000DF: for ( i=  3; (1 > 0) ? ( i <= (QB.func_UBound(  keys))) : ( i >= (QB.func_UBound(  keys)));  i+=1) { if (QB.halted()) { return; } ___v00000000E0++;   if (___v00000000E0 % 100 == 0) { await QB.autoLimit(); }
//// results(i|-|2)|=||keys(i)
      QB.arrayValue(results, [ i - 2]).value = QB.arrayValue(keys, [ i]).value;
//// Next|i
   } 
//// GetMapKeys|=||results
   GetMapKeys =  results;
return GetMapKeys;
}
async function func_MethodJS(m/*METHOD*/,prefix/*STRING*/) {
if (QB.halted()) { return; }; 
var MethodJS = null;
/* implicit variables: */ 
//// Dim|jsname|As|String
   var jsname = '';  /* STRING */ 
//// jsname|=||prefix
   jsname =  prefix;
//// If|m.dynamic|<>||True|Then
   if ( m.dynamic !=   True) {
//// If|m.type|=||"FUNCTION"|Then
      if ( m.type ==  "FUNCTION" ) {
//// jsname|=||jsname|+||"func_"
         jsname =  jsname + "func_";
//// Else
      } else {
//// jsname|=||jsname|+||"sub_"
         jsname =  jsname + "sub_";
//// End|If
      }
//// End|If
   }
//// Dim|i|As|Integer
   var i = 0;  /* INTEGER */ 
//// Dim|c|As|String
   var c = '';  /* STRING */ 
//// Dim|a|As|Integer
   var a = 0;  /* INTEGER */ 
//// For|i|=||1|To|Len(m.name)
   var ___v00000000E2 = 0; ___l00000000E1: for ( i=  1; (1 > 0) ? ( i <= (QB.func_Len(  m.name))) : ( i >= (QB.func_Len(  m.name)));  i+=1) { if (QB.halted()) { return; } ___v00000000E2++;   if (___v00000000E2 % 100 == 0) { await QB.autoLimit(); }
//// c|=||Mid$(m.name|,||i|,||1)
      c = (QB.func_Mid(  m.name,    i,    1));
//// a|=||Asc(c)
      a = Math.round( (QB.func_Asc(  c)) );
//// If|a|=||46|Then
      if ( a ==   46) {
//// jsname|=||jsname|+||"_"
         jsname =  jsname + "_";
//// ElseIf|(a|>=||65|And|a|<=||90)|Or|(a|>=||97|And|a|<=||122)|Or|(a|>=||48|And|a|<=||57)|Or|a|=||95|Then
      } else if (( a >=  65 &  a <=  90)  | ( a >=  97 &  a <=  122)  | ( a >=  48 &  a <=  57)  |  a ==   95) {
//// jsname|=||jsname|+||c
         jsname =  jsname +  c;
//// End|If
      }
//// Next|i
   } 
//// MethodJS|=||jsname
   MethodJS =  jsname;
return MethodJS;
}
async function func_GXMethodJS(mname/*STRING*/) {
if (QB.halted()) { return; }; 
var GXMethodJS = null;
/* implicit variables: */ 
//// Dim|jsname|As|String
   var jsname = '';  /* STRING */ 
//// Dim|startIdx|As|Integer
   var startIdx = 0;  /* INTEGER */ 
//// If|InStr(mname|,||"GXSTR")|=||1|Then
   if ((QB.func_InStr(  mname,   "GXSTR"))  ==   1) {
//// jsname|=||"GXSTR."
      jsname = "GXSTR.";
//// startIdx|=||7
      startIdx = Math.round(  7 );
//// Else
   } else {
//// jsname|=||"GX."
      jsname = "GX.";
//// startIdx|=||3
      startIdx = Math.round(  3 );
//// End|If
   }
//// jsname|=||jsname|+||LCase$(Mid$(mname|,||startIdx|,||1))
   jsname =  jsname + (QB.func_LCase( (QB.func_Mid(  mname,    startIdx,    1))));
//// Dim|i|As|Integer
   var i = 0;  /* INTEGER */ 
//// Dim|c|As|String
   var c = '';  /* STRING */ 
//// Dim|a|As|Integer
   var a = 0;  /* INTEGER */ 
//// For|i|=||startIdx|+||1|To|Len(mname)
   var ___v00000000E4 = 0; ___l00000000E3: for ( i=  startIdx +  1; (1 > 0) ? ( i <= (QB.func_Len(  mname))) : ( i >= (QB.func_Len(  mname)));  i+=1) { if (QB.halted()) { return; } ___v00000000E4++;   if (___v00000000E4 % 100 == 0) { await QB.autoLimit(); }
//// c|=||Mid$(mname|,||i|,||1)
      c = (QB.func_Mid(  mname,    i,    1));
//// a|=||Asc(c)
      a = Math.round( (QB.func_Asc(  c)) );
//// If|(a|>=||65|And|a|<=||90)|Or|(a|>=||97|And|a|<=||122)|Or|(a|>=||48|And|a|<=||57)|Or|a|=||95|Or|a|=||46|Then
      if (( a >=  65 &  a <=  90)  | ( a >=  97 &  a <=  122)  | ( a >=  48 &  a <=  57)  |  a ==   95 |  a ==   46) {
//// jsname|=||jsname|+||c
         jsname =  jsname +  c;
//// End|If
      }
//// Next|i
   } 
//// GXMethodJS|=||jsname
   GXMethodJS =  jsname;
return GXMethodJS;
}
async function sub_InitJSReservedWords() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
//// jsReservedWords(1)|=||"abstract"
   QB.arrayValue(jsReservedWords, [ 1]).value = "abstract";
//// jsReservedWords(2)|=||"arguments"
   QB.arrayValue(jsReservedWords, [ 2]).value = "arguments";
//// jsReservedWords(3)|=||"await"
   QB.arrayValue(jsReservedWords, [ 3]).value = "await";
//// jsReservedWords(4)|=||"boolean"
   QB.arrayValue(jsReservedWords, [ 4]).value = "boolean";
//// jsReservedWords(5)|=||"break"
   QB.arrayValue(jsReservedWords, [ 5]).value = "break";
//// jsReservedWords(6)|=||"catch"
   QB.arrayValue(jsReservedWords, [ 6]).value = "catch";
//// jsReservedWords(7)|=||"char"
   QB.arrayValue(jsReservedWords, [ 7]).value = "char";
//// jsReservedWords(8)|=||"class"
   QB.arrayValue(jsReservedWords, [ 8]).value = "class";
//// jsReservedWords(9)|=||"debugger"
   QB.arrayValue(jsReservedWords, [ 9]).value = "debugger";
//// jsReservedWords(10)|=||"default"
   QB.arrayValue(jsReservedWords, [ 10]).value = "default";
//// jsReservedWords(11)|=||"delete"
   QB.arrayValue(jsReservedWords, [ 11]).value = "delete";
//// jsReservedWords(12)|=||"enum"
   QB.arrayValue(jsReservedWords, [ 12]).value = "enum";
//// jsReservedWords(13)|=||"eval"
   QB.arrayValue(jsReservedWords, [ 13]).value = "eval";
//// jsReservedWords(14)|=||"extends"
   QB.arrayValue(jsReservedWords, [ 14]).value = "extends";
//// jsReservedWords(15)|=||"false"
   QB.arrayValue(jsReservedWords, [ 15]).value = "false";
//// jsReservedWords(16)|=||"final"
   QB.arrayValue(jsReservedWords, [ 16]).value = "final";
//// jsReservedWords(17)|=||"finally"
   QB.arrayValue(jsReservedWords, [ 17]).value = "finally";
//// jsReservedWords(18)|=||"implements"
   QB.arrayValue(jsReservedWords, [ 18]).value = "implements";
//// jsReservedWords(19)|=||"instanceof"
   QB.arrayValue(jsReservedWords, [ 19]).value = "instanceof";
//// jsReservedWords(20)|=||"interface"
   QB.arrayValue(jsReservedWords, [ 20]).value = "interface";
//// jsReservedWords(21)|=||"native"
   QB.arrayValue(jsReservedWords, [ 21]).value = "native";
//// jsReservedWords(22)|=||"new"
   QB.arrayValue(jsReservedWords, [ 22]).value = "new";
//// jsReservedWords(23)|=||"null"
   QB.arrayValue(jsReservedWords, [ 23]).value = "null";
//// jsReservedWords(24)|=||"package"
   QB.arrayValue(jsReservedWords, [ 24]).value = "package";
//// jsReservedWords(25)|=||"private"
   QB.arrayValue(jsReservedWords, [ 25]).value = "private";
//// jsReservedWords(26)|=||"protected"
   QB.arrayValue(jsReservedWords, [ 26]).value = "protected";
//// jsReservedWords(27)|=||"public"
   QB.arrayValue(jsReservedWords, [ 27]).value = "public";
//// jsReservedWords(28)|=||"super"
   QB.arrayValue(jsReservedWords, [ 28]).value = "super";
//// jsReservedWords(29)|=||"switch"
   QB.arrayValue(jsReservedWords, [ 29]).value = "switch";
//// jsReservedWords(30)|=||"synchronized"
   QB.arrayValue(jsReservedWords, [ 30]).value = "synchronized";
//// jsReservedWords(31)|=||"this"
   QB.arrayValue(jsReservedWords, [ 31]).value = "this";
//// jsReservedWords(32)|=||"throw"
   QB.arrayValue(jsReservedWords, [ 32]).value = "throw";
//// jsReservedWords(33)|=||"throws"
   QB.arrayValue(jsReservedWords, [ 33]).value = "throws";
//// jsReservedWords(34)|=||"transient"
   QB.arrayValue(jsReservedWords, [ 34]).value = "transient";
//// jsReservedWords(35)|=||"true"
   QB.arrayValue(jsReservedWords, [ 35]).value = "true";
//// jsReservedWords(36)|=||"try"
   QB.arrayValue(jsReservedWords, [ 36]).value = "try";
//// jsReservedWords(37)|=||"typeof"
   QB.arrayValue(jsReservedWords, [ 37]).value = "typeof";
//// jsReservedWords(38)|=||"var"
   QB.arrayValue(jsReservedWords, [ 38]).value = "var";
//// jsReservedWords(39)|=||"void"
   QB.arrayValue(jsReservedWords, [ 39]).value = "void";
//// jsReservedWords(40)|=||"volitile"
   QB.arrayValue(jsReservedWords, [ 40]).value = "volitile";
//// jsReservedWords(41)|=||"with"
   QB.arrayValue(jsReservedWords, [ 41]).value = "with";
//// jsReservedWords(42)|=||"yield"
   QB.arrayValue(jsReservedWords, [ 42]).value = "yield";
//// jsReservedWords(43)|=||"window"
   QB.arrayValue(jsReservedWords, [ 43]).value = "window";
//// jsReservedWords(44)|=||"document"
   QB.arrayValue(jsReservedWords, [ 44]).value = "document";
//// jsReservedWords(45)|=||"location"
   QB.arrayValue(jsReservedWords, [ 45]).value = "location";
//// jsReservedWords(46)|=||"global"
   QB.arrayValue(jsReservedWords, [ 46]).value = "global";
//// jsReservedWords(47)|=||"history"
   QB.arrayValue(jsReservedWords, [ 47]).value = "history";
//// jsReservedWords(48)|=||"setTimeout"
   QB.arrayValue(jsReservedWords, [ 48]).value = "setTimeout";
//// jsReservedWords(49)|=||"setInterval"
   QB.arrayValue(jsReservedWords, [ 49]).value = "setInterval";
//// jsReservedWords(50)|=||"alert"
   QB.arrayValue(jsReservedWords, [ 50]).value = "alert";
//// jsReservedWords(51)|=||"confirm"
   QB.arrayValue(jsReservedWords, [ 51]).value = "confirm";
//// jsReservedWords(52)|=||"prompt"
   QB.arrayValue(jsReservedWords, [ 52]).value = "prompt";
//// jsReservedWords(53)|=||"require"
   QB.arrayValue(jsReservedWords, [ 53]).value = "require";
//// jsReservedWords(54)|=||"process"
   QB.arrayValue(jsReservedWords, [ 54]).value = "process";
//// jsReservedWords(55)|=||"in"
   QB.arrayValue(jsReservedWords, [ 55]).value = "in";
}
async function sub_InitGX() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
//// AddSystemType|"GXPOSITION"|,||"x:LONG,y:LONG"
   await sub_AddSystemType( "GXPOSITION" ,   "x:LONG,y:LONG");
//// AddSystemType|"GXDEVICEINPUT"|,||"deviceId:INTEGER,deviceType:INTEGER,inputType:INTEGER,inputId:INTEGER,inputValue:INTEGER"
   await sub_AddSystemType( "GXDEVICEINPUT" ,   "deviceId:INTEGER,deviceType:INTEGER,inputType:INTEGER,inputId:INTEGER,inputValue:INTEGER");
//// AddGXConst|"GX_FALSE"
   await sub_AddGXConst( "GX_FALSE");
//// AddGXConst|"GX_TRUE"
   await sub_AddGXConst( "GX_TRUE");
//// AddGXConst|"GXEVENT_INIT"
   await sub_AddGXConst( "GXEVENT_INIT");
//// AddGXConst|"GXEVENT_UPDATE"
   await sub_AddGXConst( "GXEVENT_UPDATE");
//// AddGXConst|"GXEVENT_DRAWBG"
   await sub_AddGXConst( "GXEVENT_DRAWBG");
//// AddGXConst|"GXEVENT_DRAWMAP"
   await sub_AddGXConst( "GXEVENT_DRAWMAP");
//// AddGXConst|"GXEVENT_DRAWSCREEN"
   await sub_AddGXConst( "GXEVENT_DRAWSCREEN");
//// AddGXConst|"GXEVENT_MOUSEINPUT"
   await sub_AddGXConst( "GXEVENT_MOUSEINPUT");
//// AddGXConst|"GXEVENT_PAINTBEFORE"
   await sub_AddGXConst( "GXEVENT_PAINTBEFORE");
//// AddGXConst|"GXEVENT_PAINTAFTER"
   await sub_AddGXConst( "GXEVENT_PAINTAFTER");
//// AddGXConst|"GXEVENT_COLLISION_TILE"
   await sub_AddGXConst( "GXEVENT_COLLISION_TILE");
//// AddGXConst|"GXEVENT_COLLISION_ENTITY"
   await sub_AddGXConst( "GXEVENT_COLLISION_ENTITY");
//// AddGXConst|"GXEVENT_PLAYER_ACTION"
   await sub_AddGXConst( "GXEVENT_PLAYER_ACTION");
//// AddGXConst|"GXEVENT_ANIMATE_COMPLETE"
   await sub_AddGXConst( "GXEVENT_ANIMATE_COMPLETE");
//// AddGXConst|"GXANIMATE_LOOP"
   await sub_AddGXConst( "GXANIMATE_LOOP");
//// AddGXConst|"GXANIMATE_SINGLE"
   await sub_AddGXConst( "GXANIMATE_SINGLE");
//// AddGXConst|"GXBG_STRETCH"
   await sub_AddGXConst( "GXBG_STRETCH");
//// AddGXConst|"GXBG_SCROLL"
   await sub_AddGXConst( "GXBG_SCROLL");
//// AddGXConst|"GXBG_WRAP"
   await sub_AddGXConst( "GXBG_WRAP");
//// AddGXConst|"GXKEY_ESC"
   await sub_AddGXConst( "GXKEY_ESC");
//// AddGXConst|"GXKEY_1"
   await sub_AddGXConst( "GXKEY_1");
//// AddGXConst|"GXKEY_2"
   await sub_AddGXConst( "GXKEY_2");
//// AddGXConst|"GXKEY_3"
   await sub_AddGXConst( "GXKEY_3");
//// AddGXConst|"GXKEY_4"
   await sub_AddGXConst( "GXKEY_4");
//// AddGXConst|"GXKEY_5"
   await sub_AddGXConst( "GXKEY_5");
//// AddGXConst|"GXKEY_6"
   await sub_AddGXConst( "GXKEY_6");
//// AddGXConst|"GXKEY_7"
   await sub_AddGXConst( "GXKEY_7");
//// AddGXConst|"GXKEY_8"
   await sub_AddGXConst( "GXKEY_8");
//// AddGXConst|"GXKEY_9"
   await sub_AddGXConst( "GXKEY_9");
//// AddGXConst|"GXKEY_0"
   await sub_AddGXConst( "GXKEY_0");
//// AddGXConst|"GXKEY_DASH"
   await sub_AddGXConst( "GXKEY_DASH");
//// AddGXConst|"GXKEY_EQUALS"
   await sub_AddGXConst( "GXKEY_EQUALS");
//// AddGXConst|"GXKEY_BACKSPACE"
   await sub_AddGXConst( "GXKEY_BACKSPACE");
//// AddGXConst|"GXKEY_TAB"
   await sub_AddGXConst( "GXKEY_TAB");
//// AddGXConst|"GXKEY_Q"
   await sub_AddGXConst( "GXKEY_Q");
//// AddGXConst|"GXKEY_W"
   await sub_AddGXConst( "GXKEY_W");
//// AddGXConst|"GXKEY_E"
   await sub_AddGXConst( "GXKEY_E");
//// AddGXConst|"GXKEY_R"
   await sub_AddGXConst( "GXKEY_R");
//// AddGXConst|"GXKEY_T"
   await sub_AddGXConst( "GXKEY_T");
//// AddGXConst|"GXKEY_Y"
   await sub_AddGXConst( "GXKEY_Y");
//// AddGXConst|"GXKEY_U"
   await sub_AddGXConst( "GXKEY_U");
//// AddGXConst|"GXKEY_I"
   await sub_AddGXConst( "GXKEY_I");
//// AddGXConst|"GXKEY_O"
   await sub_AddGXConst( "GXKEY_O");
//// AddGXConst|"GXKEY_P"
   await sub_AddGXConst( "GXKEY_P");
//// AddGXConst|"GXKEY_LBRACKET"
   await sub_AddGXConst( "GXKEY_LBRACKET");
//// AddGXConst|"GXKEY_RBRACKET"
   await sub_AddGXConst( "GXKEY_RBRACKET");
//// AddGXConst|"GXKEY_ENTER"
   await sub_AddGXConst( "GXKEY_ENTER");
//// AddGXConst|"GXKEY_LCTRL"
   await sub_AddGXConst( "GXKEY_LCTRL");
//// AddGXConst|"GXKEY_A"
   await sub_AddGXConst( "GXKEY_A");
//// AddGXConst|"GXKEY_S"
   await sub_AddGXConst( "GXKEY_S");
//// AddGXConst|"GXKEY_D"
   await sub_AddGXConst( "GXKEY_D");
//// AddGXConst|"GXKEY_F"
   await sub_AddGXConst( "GXKEY_F");
//// AddGXConst|"GXKEY_G"
   await sub_AddGXConst( "GXKEY_G");
//// AddGXConst|"GXKEY_H"
   await sub_AddGXConst( "GXKEY_H");
//// AddGXConst|"GXKEY_J"
   await sub_AddGXConst( "GXKEY_J");
//// AddGXConst|"GXKEY_K"
   await sub_AddGXConst( "GXKEY_K");
//// AddGXConst|"GXKEY_L"
   await sub_AddGXConst( "GXKEY_L");
//// AddGXConst|"GXKEY_SEMICOLON"
   await sub_AddGXConst( "GXKEY_SEMICOLON");
//// AddGXConst|"GXKEY_QUOTE"
   await sub_AddGXConst( "GXKEY_QUOTE");
//// AddGXConst|"GXKEY_BACKQUOTE"
   await sub_AddGXConst( "GXKEY_BACKQUOTE");
//// AddGXConst|"GXKEY_LSHIFT"
   await sub_AddGXConst( "GXKEY_LSHIFT");
//// AddGXConst|"GXKEY_BACKSLASH"
   await sub_AddGXConst( "GXKEY_BACKSLASH");
//// AddGXConst|"GXKEY_Z"
   await sub_AddGXConst( "GXKEY_Z");
//// AddGXConst|"GXKEY_X"
   await sub_AddGXConst( "GXKEY_X");
//// AddGXConst|"GXKEY_C"
   await sub_AddGXConst( "GXKEY_C");
//// AddGXConst|"GXKEY_V"
   await sub_AddGXConst( "GXKEY_V");
//// AddGXConst|"GXKEY_B"
   await sub_AddGXConst( "GXKEY_B");
//// AddGXConst|"GXKEY_N"
   await sub_AddGXConst( "GXKEY_N");
//// AddGXConst|"GXKEY_M"
   await sub_AddGXConst( "GXKEY_M");
//// AddGXConst|"GXKEY_COMMA"
   await sub_AddGXConst( "GXKEY_COMMA");
//// AddGXConst|"GXKEY_PERIOD"
   await sub_AddGXConst( "GXKEY_PERIOD");
//// AddGXConst|"GXKEY_SLASH"
   await sub_AddGXConst( "GXKEY_SLASH");
//// AddGXConst|"GXKEY_RSHIFT"
   await sub_AddGXConst( "GXKEY_RSHIFT");
//// AddGXConst|"GXKEY_NUMPAD_MULTIPLY"
   await sub_AddGXConst( "GXKEY_NUMPAD_MULTIPLY");
//// AddGXConst|"GXKEY_SPACEBAR"
   await sub_AddGXConst( "GXKEY_SPACEBAR");
//// AddGXConst|"GXKEY_CAPSLOCK"
   await sub_AddGXConst( "GXKEY_CAPSLOCK");
//// AddGXConst|"GXKEY_F1"
   await sub_AddGXConst( "GXKEY_F1");
//// AddGXConst|"GXKEY_F2"
   await sub_AddGXConst( "GXKEY_F2");
//// AddGXConst|"GXKEY_F3"
   await sub_AddGXConst( "GXKEY_F3");
//// AddGXConst|"GXKEY_F4"
   await sub_AddGXConst( "GXKEY_F4");
//// AddGXConst|"GXKEY_F5"
   await sub_AddGXConst( "GXKEY_F5");
//// AddGXConst|"GXKEY_F6"
   await sub_AddGXConst( "GXKEY_F6");
//// AddGXConst|"GXKEY_F7"
   await sub_AddGXConst( "GXKEY_F7");
//// AddGXConst|"GXKEY_F8"
   await sub_AddGXConst( "GXKEY_F8");
//// AddGXConst|"GXKEY_F9"
   await sub_AddGXConst( "GXKEY_F9");
//// AddGXConst|"GXKEY_PAUSE"
   await sub_AddGXConst( "GXKEY_PAUSE");
//// AddGXConst|"GXKEY_SCRLK"
   await sub_AddGXConst( "GXKEY_SCRLK");
//// AddGXConst|"GXKEY_NUMPAD_7"
   await sub_AddGXConst( "GXKEY_NUMPAD_7");
//// AddGXConst|"GXKEY_NUMPAD_8"
   await sub_AddGXConst( "GXKEY_NUMPAD_8");
//// AddGXConst|"GXKEY_NUMPAD_9"
   await sub_AddGXConst( "GXKEY_NUMPAD_9");
//// AddGXConst|"GXKEY_NUMPAD_MINUS"
   await sub_AddGXConst( "GXKEY_NUMPAD_MINUS");
//// AddGXConst|"GXKEY_NUMPAD_4"
   await sub_AddGXConst( "GXKEY_NUMPAD_4");
//// AddGXConst|"GXKEY_NUMPAD_5"
   await sub_AddGXConst( "GXKEY_NUMPAD_5");
//// AddGXConst|"GXKEY_NUMPAD_6"
   await sub_AddGXConst( "GXKEY_NUMPAD_6");
//// AddGXConst|"GXKEY_NUMPAD_PLUS"
   await sub_AddGXConst( "GXKEY_NUMPAD_PLUS");
//// AddGXConst|"GXKEY_NUMPAD_1"
   await sub_AddGXConst( "GXKEY_NUMPAD_1");
//// AddGXConst|"GXKEY_NUMPAD_2"
   await sub_AddGXConst( "GXKEY_NUMPAD_2");
//// AddGXConst|"GXKEY_NUMPAD_3"
   await sub_AddGXConst( "GXKEY_NUMPAD_3");
//// AddGXConst|"GXKEY_NUMPAD_0"
   await sub_AddGXConst( "GXKEY_NUMPAD_0");
//// AddGXConst|"GXKEY_NUMPAD_PERIOD"
   await sub_AddGXConst( "GXKEY_NUMPAD_PERIOD");
//// AddGXConst|"GXKEY_F11"
   await sub_AddGXConst( "GXKEY_F11");
//// AddGXConst|"GXKEY_F12"
   await sub_AddGXConst( "GXKEY_F12");
//// AddGXConst|"GXKEY_NUMPAD_ENTER"
   await sub_AddGXConst( "GXKEY_NUMPAD_ENTER");
//// AddGXConst|"GXKEY_RCTRL"
   await sub_AddGXConst( "GXKEY_RCTRL");
//// AddGXConst|"GXKEY_NUMPAD_DIVIDE"
   await sub_AddGXConst( "GXKEY_NUMPAD_DIVIDE");
//// AddGXConst|"GXKEY_NUMLOCK"
   await sub_AddGXConst( "GXKEY_NUMLOCK");
//// AddGXConst|"GXKEY_HOME"
   await sub_AddGXConst( "GXKEY_HOME");
//// AddGXConst|"GXKEY_UP"
   await sub_AddGXConst( "GXKEY_UP");
//// AddGXConst|"GXKEY_PAGEUP"
   await sub_AddGXConst( "GXKEY_PAGEUP");
//// AddGXConst|"GXKEY_LEFT"
   await sub_AddGXConst( "GXKEY_LEFT");
//// AddGXConst|"GXKEY_RIGHT"
   await sub_AddGXConst( "GXKEY_RIGHT");
//// AddGXConst|"GXKEY_END"
   await sub_AddGXConst( "GXKEY_END");
//// AddGXConst|"GXKEY_DOWN"
   await sub_AddGXConst( "GXKEY_DOWN");
//// AddGXConst|"GXKEY_PAGEDOWN"
   await sub_AddGXConst( "GXKEY_PAGEDOWN");
//// AddGXConst|"GXKEY_INSERT"
   await sub_AddGXConst( "GXKEY_INSERT");
//// AddGXConst|"GXKEY_DELETE"
   await sub_AddGXConst( "GXKEY_DELETE");
//// AddGXConst|"GXKEY_LWIN"
   await sub_AddGXConst( "GXKEY_LWIN");
//// AddGXConst|"GXKEY_RWIN"
   await sub_AddGXConst( "GXKEY_RWIN");
//// AddGXConst|"GXKEY_MENU"
   await sub_AddGXConst( "GXKEY_MENU");
//// AddGXConst|"GXACTION_MOVE_LEFT"
   await sub_AddGXConst( "GXACTION_MOVE_LEFT");
//// AddGXConst|"GXACTION_MOVE_RIGHT"
   await sub_AddGXConst( "GXACTION_MOVE_RIGHT");
//// AddGXConst|"GXACTION_MOVE_UP"
   await sub_AddGXConst( "GXACTION_MOVE_UP");
//// AddGXConst|"GXACTION_MOVE_DOWN"
   await sub_AddGXConst( "GXACTION_MOVE_DOWN");
//// AddGXConst|"GXACTION_JUMP"
   await sub_AddGXConst( "GXACTION_JUMP");
//// AddGXConst|"GXACTION_JUMP_RIGHT"
   await sub_AddGXConst( "GXACTION_JUMP_RIGHT");
//// AddGXConst|"GXACTION_JUMP_LEFT"
   await sub_AddGXConst( "GXACTION_JUMP_LEFT");
//// AddGXConst|"GXSCENE_FOLLOW_NONE"
   await sub_AddGXConst( "GXSCENE_FOLLOW_NONE");
//// AddGXConst|"GXSCENE_FOLLOW_ENTITY_CENTER"
   await sub_AddGXConst( "GXSCENE_FOLLOW_ENTITY_CENTER");
//// AddGXConst|"GXSCENE_FOLLOW_ENTITY_CENTER_X"
   await sub_AddGXConst( "GXSCENE_FOLLOW_ENTITY_CENTER_X");
//// AddGXConst|"GXSCENE_FOLLOW_ENTITY_CENTER_Y"
   await sub_AddGXConst( "GXSCENE_FOLLOW_ENTITY_CENTER_Y");
//// AddGXConst|"GXSCENE_FOLLOW_ENTITY_CENTER_X_POS"
   await sub_AddGXConst( "GXSCENE_FOLLOW_ENTITY_CENTER_X_POS");
//// AddGXConst|"GXSCENE_FOLLOW_ENTITY_CENTER_X_NEG"
   await sub_AddGXConst( "GXSCENE_FOLLOW_ENTITY_CENTER_X_NEG");
//// AddGXConst|"GXSCENE_CONSTRAIN_NONE"
   await sub_AddGXConst( "GXSCENE_CONSTRAIN_NONE");
//// AddGXConst|"GXSCENE_CONSTRAIN_TO_MAP"
   await sub_AddGXConst( "GXSCENE_CONSTRAIN_TO_MAP");
//// AddGXConst|"GXFONT_DEFAULT"
   await sub_AddGXConst( "GXFONT_DEFAULT");
//// AddGXConst|"GXFONT_DEFAULT_BLACK"
   await sub_AddGXConst( "GXFONT_DEFAULT_BLACK");
//// AddGXConst|"GXDEVICE_KEYBOARD"
   await sub_AddGXConst( "GXDEVICE_KEYBOARD");
//// AddGXConst|"GXDEVICE_MOUSE"
   await sub_AddGXConst( "GXDEVICE_MOUSE");
//// AddGXConst|"GXDEVICE_CONTROLLER"
   await sub_AddGXConst( "GXDEVICE_CONTROLLER");
//// AddGXConst|"GXDEVICE_BUTTON"
   await sub_AddGXConst( "GXDEVICE_BUTTON");
//// AddGXConst|"GXDEVICE_AXIS"
   await sub_AddGXConst( "GXDEVICE_AXIS");
//// AddGXConst|"GXDEVICE_WHEEL"
   await sub_AddGXConst( "GXDEVICE_WHEEL");
//// AddGXConst|"GXENTITY_RENDER_DEFAULT"
   await sub_AddGXConst( "GXENTITY_RENDER_DEFAULT");
//// AddGXConst|"GXENTITY_RENDER_TOPDOWN"
   await sub_AddGXConst( "GXENTITY_RENDER_TOPDOWN");
//// AddGXConst|"GXTYPE_ENTITY"
   await sub_AddGXConst( "GXTYPE_ENTITY");
//// AddGXConst|"GXTYPE_FONT"
   await sub_AddGXConst( "GXTYPE_FONT");
//// AddGXMethod|"SUB"|,||"GXSleep"|,||True
   await sub_AddGXMethod( "SUB" ,   "GXSleep" ,    True);
//// AddGXMethod|"FUNCTION"|,||"GXMouseX"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXMouseX" ,    False);
//// AddGXMethod|"FUNCTION"|,||"GXMouseY"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXMouseY" ,    False);
//// AddGXMethod|"FUNCTION"|,||"GXSoundLoad"|,||True
   await sub_AddGXMethod( "FUNCTION" ,   "GXSoundLoad" ,    True);
//// AddGXMethod|"SUB"|,||"GXSoundPlay"|,||False
   await sub_AddGXMethod( "SUB" ,   "GXSoundPlay" ,    False);
//// AddGXMethod|"SUB"|,||"GXSoundPlayCopy"|,||False
   await sub_AddGXMethod( "SUB" ,   "GXSoundPlayCopy" ,    False);
//// AddGXMethod|"FUNCTION"|,||"GXSoundPlaying"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXSoundPlaying" ,    False);
//// AddGXMethod|"SUB"|,||"GXSoundRepeat"|,||False
   await sub_AddGXMethod( "SUB" ,   "GXSoundRepeat" ,    False);
//// AddGXMethod|"SUB"|,||"GXSoundVolume"|,||False
   await sub_AddGXMethod( "SUB" ,   "GXSoundVolume" ,    False);
//// AddGXMethod|"SUB"|,||"GXSoundPause"|,||False
   await sub_AddGXMethod( "SUB" ,   "GXSoundPause" ,    False);
//// AddGXMethod|"SUB"|,||"GXSoundStop"|,||False
   await sub_AddGXMethod( "SUB" ,   "GXSoundStop" ,    False);
//// AddGXMethod|"SUB"|,||"GXSoundMuted"|,||False
   await sub_AddGXMethod( "SUB" ,   "GXSoundMuted" ,    False);
//// AddGXMethod|"FUNCTION"|,||"GXSoundMuted"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXSoundMuted" ,    False);
//// AddGXMethod|"SUB"|,||"GXEntityAnimate"|,||False
   await sub_AddGXMethod( "SUB" ,   "GXEntityAnimate" ,    False);
//// AddGXMethod|"SUB"|,||"GXEntityAnimateStop"|,||False
   await sub_AddGXMethod( "SUB" ,   "GXEntityAnimateStop" ,    False);
//// AddGXMethod|"SUB"|,||"GXEntityAnimateMode"|,||False
   await sub_AddGXMethod( "SUB" ,   "GXEntityAnimateMode" ,    False);
//// AddGXMethod|"FUNCTION"|,||"GXEntityAnimateMode"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXEntityAnimateMode" ,    False);
//// AddGXMethod|"FUNCTION"|,||"GXScreenEntityCreate"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXScreenEntityCreate" ,    False);
//// AddGXMethod|"FUNCTION"|,||"GXEntityCreate"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXEntityCreate" ,    False);
//// AddGXMethod|"FUNCTION"|,||"GXEntityRenderMode"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXEntityRenderMode" ,    False);
//// AddGXMethod|"SUB"|,||"GXEntityRenderMode"|,||False
   await sub_AddGXMethod( "SUB" ,   "GXEntityRenderMode" ,    False);
//// AddGXMethod|"SUB"|,||"GXEntityCreate"|,||False
   await sub_AddGXMethod( "SUB" ,   "GXEntityCreate" ,    False);
//// AddGXMethod|"FUNCTION"|,||"GXEntityVisible"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXEntityVisible" ,    False);
//// AddGXMethod|"SUB"|,||"GXEntityVisible"|,||False
   await sub_AddGXMethod( "SUB" ,   "GXEntityVisible" ,    False);
//// AddGXMethod|"FUNCTION"|,||"GXEntityMapLayer"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXEntityMapLayer" ,    False);
//// AddGXMethod|"SUB"|,||"GXEntityMapLayer"|,||False
   await sub_AddGXMethod( "SUB" ,   "GXEntityMapLayer" ,    False);
//// AddGXMethod|"SUB"|,||"GXEntityMove"|,||False
   await sub_AddGXMethod( "SUB" ,   "GXEntityMove" ,    False);
//// AddGXMethod|"SUB"|,||"GXEntityPos"|,||False
   await sub_AddGXMethod( "SUB" ,   "GXEntityPos" ,    False);
//// AddGXMethod|"SUB"|,||"GXEntityVX"|,||False
   await sub_AddGXMethod( "SUB" ,   "GXEntityVX" ,    False);
//// AddGXMethod|"FUNCTION"|,||"GXEntityVX"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXEntityVX" ,    False);
//// AddGXMethod|"SUB"|,||"GXEntityVY"|,||False
   await sub_AddGXMethod( "SUB" ,   "GXEntityVY" ,    False);
//// AddGXMethod|"FUNCTION"|,||"GXEntityVY"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXEntityVY" ,    False);
//// AddGXMethod|"FUNCTION"|,||"GXEntityX"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXEntityX" ,    False);
//// AddGXMethod|"FUNCTION"|,||"GXEntityY"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXEntityY" ,    False);
//// AddGXMethod|"FUNCTION"|,||"GXEntityWidth"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXEntityWidth" ,    False);
//// AddGXMethod|"FUNCTION"|,||"GXEntityHeight"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXEntityHeight" ,    False);
//// AddGXMethod|"SUB"|,||"GXEntityFrameNext"|,||False
   await sub_AddGXMethod( "SUB" ,   "GXEntityFrameNext" ,    False);
//// AddGXMethod|"FUNCTION"|,||"GXEntityFrame"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXEntityFrame" ,    False);
//// AddGXMethod|"FUNCTION"|,||"GXEntityFrames"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXEntityFrames" ,    False);
//// AddGXMethod|"SUB"|,||"GXEntityFrames"|,||False
   await sub_AddGXMethod( "SUB" ,   "GXEntityFrames" ,    False);
//// AddGXMethod|"SUB"|,||"GXEntityFrameSet"|,||False
   await sub_AddGXMethod( "SUB" ,   "GXEntityFrameSet" ,    False);
//// AddGXMethod|"FUNCTION"|,||"GXEntitySequence"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXEntitySequence" ,    False);
//// AddGXMethod|"FUNCTION"|,||"GXEntitySequences"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXEntitySequences" ,    False);
//// AddGXMethod|"SUB"|,||"GXEntityType"|,||False
   await sub_AddGXMethod( "SUB" ,   "GXEntityType" ,    False);
//// AddGXMethod|"FUNCTION"|,||"GXEntityType"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXEntityType" ,    False);
//// AddGXMethod|"FUNCTION"|,||"GXEntityUID$"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXEntityUID$" ,    False);
//// AddGXMethod|"FUNCTION"|,||"GXFontUID$"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXFontUID$" ,    False);
//// AddGXMethod|"SUB"|,||"GXEntityApplyGravity"|,||False
   await sub_AddGXMethod( "SUB" ,   "GXEntityApplyGravity" ,    False);
//// AddGXMethod|"FUNCTION"|,||"GXEntityApplyGravity"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXEntityApplyGravity" ,    False);
//// AddGXMethod|"FUNCTION"|,||"GXEntityCollide"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXEntityCollide" ,    False);
//// AddGXMethod|"SUB"|,||"GXEntityCollisionOffset"|,||False
   await sub_AddGXMethod( "SUB" ,   "GXEntityCollisionOffset" ,    False);
//// AddGXMethod|"FUNCTION"|,||"GXEntityCollisionOffsetLeft"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXEntityCollisionOffsetLeft" ,    False);
//// AddGXMethod|"FUNCTION"|,||"GXEntityCollisionOffsetTop"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXEntityCollisionOffsetTop" ,    False);
//// AddGXMethod|"FUNCTION"|,||"GXEntityCollisionOffsetRight"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXEntityCollisionOffsetRight" ,    False);
//// AddGXMethod|"FUNCTION"|,||"GXEntityCollisionOffsetBottom"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXEntityCollisionOffsetBottom" ,    False);
//// AddGXMethod|"SUB"|,||"GXFullScreen"|,||False
   await sub_AddGXMethod( "SUB" ,   "GXFullScreen" ,    False);
//// AddGXMethod|"FUNCTION"|,||"GXFullScreen"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXFullScreen" ,    False);
//// AddGXMethod|"FUNCTION"|,||"GXBackgroundAdd"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXBackgroundAdd" ,    False);
//// AddGXMethod|"SUB"|,||"GXBackgroundWrapFactor"|,||False
   await sub_AddGXMethod( "SUB" ,   "GXBackgroundWrapFactor" ,    False);
//// AddGXMethod|"SUB"|,||"GXBackgroundClear"|,||False
   await sub_AddGXMethod( "SUB" ,   "GXBackgroundClear" ,    False);
//// AddGXMethod|"SUB"|,||"GXSceneEmbedded"|,||False
   await sub_AddGXMethod( "SUB" ,   "GXSceneEmbedded" ,    False);
//// AddGXMethod|"FUNCTION"|,||"GXSceneEmbedded"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXSceneEmbedded" ,    False);
//// AddGXMethod|"SUB"|,||"GXSceneCreate"|,||True
   await sub_AddGXMethod( "SUB" ,   "GXSceneCreate" ,    True);
//// AddGXMethod|"SUB"|,||"GXSceneWindowSize"|,||False
   await sub_AddGXMethod( "SUB" ,   "GXSceneWindowSize" ,    False);
//// AddGXMethod|"SUB"|,||"GXSceneScale"|,||False
   await sub_AddGXMethod( "SUB" ,   "GXSceneScale" ,    False);
//// AddGXMethod|"SUB"|,||"GXSceneResize"|,||False
   await sub_AddGXMethod( "SUB" ,   "GXSceneResize" ,    False);
//// AddGXMethod|"SUB"|,||"GXSceneDestroy"|,||False
   await sub_AddGXMethod( "SUB" ,   "GXSceneDestroy" ,    False);
//// AddGXMethod|"SUB"|,||"GXCustomDraw"|,||False
   await sub_AddGXMethod( "SUB" ,   "GXCustomDraw" ,    False);
//// AddGXMethod|"FUNCTION"|,||"GXCustomDraw"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXCustomDraw" ,    False);
//// AddGXMethod|"SUB"|,||"GXFrameRate"|,||False
   await sub_AddGXMethod( "SUB" ,   "GXFrameRate" ,    False);
//// AddGXMethod|"FUNCTION"|,||"GXFrameRate"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXFrameRate" ,    False);
//// AddGXMethod|"FUNCTION"|,||"GXFrame"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXFrame" ,    False);
//// AddGXMethod|"SUB"|,||"GXSceneDraw"|,||True
   await sub_AddGXMethod( "SUB" ,   "GXSceneDraw" ,    True);
//// AddGXMethod|"SUB"|,||"GXSceneMove"|,||False
   await sub_AddGXMethod( "SUB" ,   "GXSceneMove" ,    False);
//// AddGXMethod|"SUB"|,||"GXScenePos"|,||False
   await sub_AddGXMethod( "SUB" ,   "GXScenePos" ,    False);
//// AddGXMethod|"FUNCTION"|,||"GXSceneX"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXSceneX" ,    False);
//// AddGXMethod|"FUNCTION"|,||"GXSceneY"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXSceneY" ,    False);
//// AddGXMethod|"FUNCTION"|,||"GXSceneWidth"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXSceneWidth" ,    False);
//// AddGXMethod|"FUNCTION"|,||"GXSceneHeight"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXSceneHeight" ,    False);
//// AddGXMethod|"FUNCTION"|,||"GXSceneColumns"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXSceneColumns" ,    False);
//// AddGXMethod|"FUNCTION"|,||"GXSceneRows"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXSceneRows" ,    False);
//// AddGXMethod|"SUB"|,||"GXSceneStart"|,||True
   await sub_AddGXMethod( "SUB" ,   "GXSceneStart" ,    True);
//// AddGXMethod|"SUB"|,||"GXSceneUpdate"|,||True
   await sub_AddGXMethod( "SUB" ,   "GXSceneUpdate" ,    True);
//// AddGXMethod|"SUB"|,||"GXSceneFollowEntity"|,||False
   await sub_AddGXMethod( "SUB" ,   "GXSceneFollowEntity" ,    False);
//// AddGXMethod|"SUB"|,||"GXSceneConstrain"|,||False
   await sub_AddGXMethod( "SUB" ,   "GXSceneConstrain" ,    False);
//// AddGXMethod|"SUB"|,||"GXSceneStop"|,||False
   await sub_AddGXMethod( "SUB" ,   "GXSceneStop" ,    False);
//// AddGXMethod|"SUB"|,||"GXMapCreate"|,||False
   await sub_AddGXMethod( "SUB" ,   "GXMapCreate" ,    False);
//// AddGXMethod|"FUNCTION"|,||"GXMapColumns"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXMapColumns" ,    False);
//// AddGXMethod|"FUNCTION"|,||"GXMapRows"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXMapRows" ,    False);
//// AddGXMethod|"FUNCTION"|,||"GXMapLayers"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXMapLayers" ,    False);
//// AddGXMethod|"SUB"|,||"GXMapLayerVisible"|,||False
   await sub_AddGXMethod( "SUB" ,   "GXMapLayerVisible" ,    False);
//// AddGXMethod|"FUNCTION"|,||"GXMapLayerVisible"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXMapLayerVisible" ,    False);
//// AddGXMethod|"SUB"|,||"GXMapLayerAdd"|,||False
   await sub_AddGXMethod( "SUB" ,   "GXMapLayerAdd" ,    False);
//// AddGXMethod|"SUB"|,||"GXMapLayerInsert"|,||False
   await sub_AddGXMethod( "SUB" ,   "GXMapLayerInsert" ,    False);
//// AddGXMethod|"SUB"|,||"GXMapLayerRemove"|,||False
   await sub_AddGXMethod( "SUB" ,   "GXMapLayerRemove" ,    False);
//// AddGXMethod|"SUB"|,||"GXMapResize"|,||False
   await sub_AddGXMethod( "SUB" ,   "GXMapResize" ,    False);
//// AddGXMethod|"SUB"|,||"GXMapDraw"|,||False
   await sub_AddGXMethod( "SUB" ,   "GXMapDraw" ,    False);
//// AddGXMethod|"SUB"|,||"GXMapTilePosAt"|,||False
   await sub_AddGXMethod( "SUB" ,   "GXMapTilePosAt" ,    False);
//// AddGXMethod|"SUB"|,||"GXMapTile"|,||False
   await sub_AddGXMethod( "SUB" ,   "GXMapTile" ,    False);
//// AddGXMethod|"FUNCTION"|,||"GXMapTile"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXMapTile" ,    False);
//// AddGXMethod|"FUNCTION"|,||"GXMapTileDepth"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXMapTileDepth" ,    False);
//// AddGXMethod|"SUB"|,||"GXMapTileAdd"|,||False
   await sub_AddGXMethod( "SUB" ,   "GXMapTileAdd" ,    False);
//// AddGXMethod|"SUB"|,||"GXMapTileRemove"|,||False
   await sub_AddGXMethod( "SUB" ,   "GXMapTileRemove" ,    False);
//// AddGXMethod|"FUNCTION"|,||"GXMapVersion"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXMapVersion" ,    False);
//// AddGXMethod|"SUB"|,||"GXMapSave"|,||True
   await sub_AddGXMethod( "SUB" ,   "GXMapSave" ,    True);
//// AddGXMethod|"SUB"|,||"GXMapLoad"|,||True
   await sub_AddGXMethod( "SUB" ,   "GXMapLoad" ,    True);
//// AddGXMethod|"FUNCTION"|,||"GXMapIsometric"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXMapIsometric" ,    False);
//// AddGXMethod|"SUB"|,||"GXMapIsometric"|,||False
   await sub_AddGXMethod( "SUB" ,   "GXMapIsometric" ,    False);
//// AddGXMethod|"SUB"|,||"GXSpriteDraw"|,||False
   await sub_AddGXMethod( "SUB" ,   "GXSpriteDraw" ,    False);
//// AddGXMethod|"SUB"|,||"GXSpriteDrawScaled"|,||False
   await sub_AddGXMethod( "SUB" ,   "GXSpriteDrawScaled" ,    False);
//// AddGXMethod|"SUB"|,||"GXTilesetCreate"|,||True
   await sub_AddGXMethod( "SUB" ,   "GXTilesetCreate" ,    True);
//// AddGXMethod|"SUB"|,||"GXTilesetReplaceImage"|,||False
   await sub_AddGXMethod( "SUB" ,   "GXTilesetReplaceImage" ,    False);
//// AddGXMethod|"SUB"|,||"GXTilesetLoad"|,||False
   await sub_AddGXMethod( "SUB" ,   "GXTilesetLoad" ,    False);
//// AddGXMethod|"SUB"|,||"GXTilesetSave"|,||False
   await sub_AddGXMethod( "SUB" ,   "GXTilesetSave" ,    False);
//// AddGXMethod|"SUB"|,||"GXTilesetPos"|,||False
   await sub_AddGXMethod( "SUB" ,   "GXTilesetPos" ,    False);
//// AddGXMethod|"FUNCTION"|,||"GXTilesetWidth"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXTilesetWidth" ,    False);
//// AddGXMethod|"FUNCTION"|,||"GXTilesetHeight"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXTilesetHeight" ,    False);
//// AddGXMethod|"FUNCTION"|,||"GXTilesetColumns"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXTilesetColumns" ,    False);
//// AddGXMethod|"FUNCTION"|,||"GXTilesetRows"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXTilesetRows" ,    False);
//// AddGXMethod|"FUNCTION"|,||"GXTilesetFilename"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXTilesetFilename" ,    False);
//// AddGXMethod|"FUNCTION"|,||"GXTilesetImage"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXTilesetImage" ,    False);
//// AddGXMethod|"SUB"|,||"GXTilesetAnimationCreate"|,||False
   await sub_AddGXMethod( "SUB" ,   "GXTilesetAnimationCreate" ,    False);
//// AddGXMethod|"SUB"|,||"GXTilesetAnimationAdd"|,||False
   await sub_AddGXMethod( "SUB" ,   "GXTilesetAnimationAdd" ,    False);
//// AddGXMethod|"SUB"|,||"GXTilesetAnimationRemove"|,||False
   await sub_AddGXMethod( "SUB" ,   "GXTilesetAnimationRemove" ,    False);
//// AddGXMethod|"FUNCTION"|,||"GXTilesetAnimationFrames"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXTilesetAnimationFrames" ,    False);
//// AddGXMethod|"FUNCTION"|,||"GXTilesetAnimationSpeed"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXTilesetAnimationSpeed" ,    False);
//// AddGXMethod|"SUB"|,||"GXTilesetAnimationSpeed"|,||False
   await sub_AddGXMethod( "SUB" ,   "GXTilesetAnimationSpeed" ,    False);
//// AddGXMethod|"FUNCTION"|,||"GXFontCreate"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXFontCreate" ,    False);
//// AddGXMethod|"SUB"|,||"GXFontCreate"|,||False
   await sub_AddGXMethod( "SUB" ,   "GXFontCreate" ,    False);
//// AddGXMethod|"FUNCTION"|,||"GXFontWidth"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXFontWidth" ,    False);
//// AddGXMethod|"FUNCTION"|,||"GXFontHeight"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXFontHeight" ,    False);
//// AddGXMethod|"FUNCTION"|,||"GXFontCharSpacing"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXFontCharSpacing" ,    False);
//// AddGXMethod|"SUB"|,||"GXFontCharSpacing"|,||False
   await sub_AddGXMethod( "SUB" ,   "GXFontCharSpacing" ,    False);
//// AddGXMethod|"FUNCTION"|,||"GXFontLineSpacing"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXFontLineSpacing" ,    False);
//// AddGXMethod|"SUB"|,||"GXFontLineSpacing"|,||False
   await sub_AddGXMethod( "SUB" ,   "GXFontLineSpacing" ,    False);
//// AddGXMethod|"SUB"|,||"GXDrawText"|,||False
   await sub_AddGXMethod( "SUB" ,   "GXDrawText" ,    False);
//// AddGXMethod|"FUNCTION"|,||"GXDebug"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXDebug" ,    False);
//// AddGXMethod|"SUB"|,||"GXDebug"|,||False
   await sub_AddGXMethod( "SUB" ,   "GXDebug" ,    False);
//// AddGXMethod|"FUNCTION"|,||"GXDebugScreenEntities"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXDebugScreenEntities" ,    False);
//// AddGXMethod|"SUB"|,||"GXDebugScreenEntities"|,||False
   await sub_AddGXMethod( "SUB" ,   "GXDebugScreenEntities" ,    False);
//// AddGXMethod|"FUNCTION"|,||"GXDebugFont"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXDebugFont" ,    False);
//// AddGXMethod|"SUB"|,||"GXDebugFont"|,||False
   await sub_AddGXMethod( "SUB" ,   "GXDebugFont" ,    False);
//// AddGXMethod|"FUNCTION"|,||"GXDebugTileBorderColor"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXDebugTileBorderColor" ,    False);
//// AddGXMethod|"SUB"|,||"GXDebugTileBorderColor"|,||False
   await sub_AddGXMethod( "SUB" ,   "GXDebugTileBorderColor" ,    False);
//// AddGXMethod|"FUNCTION"|,||"GXDebugEntityBorderColor"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXDebugEntityBorderColor" ,    False);
//// AddGXMethod|"SUB"|,||"GXDebugEntityBorderColor"|,||False
   await sub_AddGXMethod( "SUB" ,   "GXDebugEntityBorderColor" ,    False);
//// AddGXMethod|"FUNCTION"|,||"GXDebugEntityCollisionColor"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXDebugEntityCollisionColor" ,    False);
//// AddGXMethod|"SUB"|,||"GXDebugEntityCollisionColor"|,||False
   await sub_AddGXMethod( "SUB" ,   "GXDebugEntityCollisionColor" ,    False);
//// AddGXMethod|"SUB"|,||"GXKeyInput"|,||False
   await sub_AddGXMethod( "SUB" ,   "GXKeyInput" ,    False);
//// AddGXMethod|"FUNCTION"|,||"GXKeyDown"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXKeyDown" ,    False);
//// AddGXMethod|"SUB"|,||"GXDeviceInputDetect"|,||True
   await sub_AddGXMethod( "SUB" ,   "GXDeviceInputDetect" ,    True);
//// AddGXMethod|"FUNCTION"|,||"GXDeviceInputTest"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXDeviceInputTest" ,    False);
//// AddGXMethod|"FUNCTION"|,||"GXDeviceName"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXDeviceName" ,    False);
//// AddGXMethod|"FUNCTION"|,||"GXDeviceTypeName"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXDeviceTypeName" ,    False);
//// AddGXMethod|"FUNCTION"|,||"GXInputTypeName"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXInputTypeName" ,    False);
//// AddGXMethod|"FUNCTION"|,||"GXKeyButtonName"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXKeyButtonName" ,    False);
//// AddGXConst|"GX_CR"
   await sub_AddGXConst( "GX_CR");
//// AddGXConst|"GX_LF"
   await sub_AddGXConst( "GX_LF");
//// AddGXConst|"GX_CRLF"
   await sub_AddGXConst( "GX_CRLF");
//// AddGXMethod|"FUNCTION"|,||"GXSTR_LPad"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXSTR_LPad" ,    False);
//// AddGXMethod|"FUNCTION"|,||"GXSTR_RPad"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXSTR_RPad" ,    False);
//// AddGXMethod|"FUNCTION"|,||"GXSTR_Replace"|,||False
   await sub_AddGXMethod( "FUNCTION" ,   "GXSTR_Replace" ,    False);
}
async function sub_InitQBMethods() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
//// AddQBConst|"_KEEPBACKGROUND"
   await sub_AddQBConst( "_KEEPBACKGROUND");
//// AddQBConst|"_ONLYBACKGROUND"
   await sub_AddQBConst( "_ONLYBACKGROUND");
//// AddQBConst|"_FILLBACKGROUND"
   await sub_AddQBConst( "_FILLBACKGROUND");
//// AddQBConst|"_OFF"
   await sub_AddQBConst( "_OFF");
//// AddQBConst|"ON"
   await sub_AddQBConst( "ON");
//// AddQBConst|"_STRETCH"
   await sub_AddQBConst( "_STRETCH");
//// AddQBConst|"_SQUAREPIXELS"
   await sub_AddQBConst( "_SQUAREPIXELS");
//// AddQBConst|"_SMOOTH"
   await sub_AddQBConst( "_SMOOTH");
//// AddQBMethod|"FUNCTION"|,||"_Alpha"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_Alpha" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_Alpha32"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_Alpha32" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_Acos"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_Acos" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_Acosh"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_Acosh" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_Arccot"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_Arccot" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_Arccsc"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_Arccsc" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_Arcsec"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_Arcsec" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_Atanh"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_Atanh" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_Asin"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_Asin" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_Asinh"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_Asinh" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_Atan2"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_Atan2" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_AutoDisplay"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_AutoDisplay" ,    False);
//// AddQBMethod|"SUB"|,||"_AutoDisplay"|,||False
   await sub_AddQBMethod( "SUB" ,   "_AutoDisplay" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_BackgroundColor"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_BackgroundColor" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_Blue"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_Blue" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_Blue32"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_Blue32" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_CapsLock"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_CapsLock" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_Ceil"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_Ceil" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_Clipboard$"|,||True
   await sub_AddQBMethod( "FUNCTION" ,   "_Clipboard$" ,    True);
//// AddQBMethod|"SUB"|,||"_Clipboard$"|,||False
   await sub_AddQBMethod( "SUB" ,   "_Clipboard$" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_ClipboardImage"|,||True
   await sub_AddQBMethod( "FUNCTION" ,   "_ClipboardImage" ,    True);
//// AddQBMethod|"SUB"|,||"_ClipboardImage"|,||True
   await sub_AddQBMethod( "SUB" ,   "_ClipboardImage" ,    True);
//// AddQBMethod|"FUNCTION"|,||"_CommandCount"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_CommandCount" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_ControlChr"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_ControlChr" ,    False);
//// AddQBMethod|"SUB"|,||"_ControlChr"|,||False
   await sub_AddQBMethod( "SUB" ,   "_ControlChr" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_CopyImage"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_CopyImage" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_Cosh"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_Cosh" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_Cot"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_Cot" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_Coth"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_Coth" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_Csc"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_Csc" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_Csch"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_Csch" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_CWD$"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_CWD$" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_D2G"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_D2G" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_D2R"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_D2R" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_DefaultColor"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_DefaultColor" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_Deflate"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_Deflate" ,    False);
//// AddQBMethod|"SUB"|,||"_Delay"|,||True
   await sub_AddQBMethod( "SUB" ,   "_Delay" ,    True);
//// AddQBMethod|"FUNCTION"|,||"_DesktopHeight"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_DesktopHeight" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_DesktopWidth"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_DesktopWidth" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_Dest"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_Dest" ,    False);
//// AddQBMethod|"SUB"|,||"_Dest"|,||False
   await sub_AddQBMethod( "SUB" ,   "_Dest" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_Dir"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_Dir" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_DirExists"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_DirExists" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_Display"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_Display" ,    False);
//// AddQBMethod|"SUB"|,||"_Display"|,||False
   await sub_AddQBMethod( "SUB" ,   "_Display" ,    False);
//// AddQBMethod|"SUB"|,||"_Echo"|,||False
   await sub_AddQBMethod( "SUB" ,   "_Echo" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_EnvironCount"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_EnvironCount" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_FileExists"|,||True
   await sub_AddQBMethod( "FUNCTION" ,   "_FileExists" ,    True);
//// AddQBMethod|"FUNCTION"|,||"_Font"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_Font" ,    False);
//// AddQBMethod|"SUB"|,||"_Font"|,||False
   await sub_AddQBMethod( "SUB" ,   "_Font" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_FontHeight"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_FontHeight" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_FontWidth"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_FontWidth" ,    False);
//// AddQBMethod|"SUB"|,||"_FreeFont"|,||False
   await sub_AddQBMethod( "SUB" ,   "_FreeFont" ,    False);
//// AddQBMethod|"SUB"|,||"_FreeImage"|,||False
   await sub_AddQBMethod( "SUB" ,   "_FreeImage" ,    False);
//// AddQBMethod|"SUB"|,||"_FullScreen"|,||False
   await sub_AddQBMethod( "SUB" ,   "_FullScreen" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_FullScreen"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_FullScreen" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_G2D"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_G2D" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_G2R"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_G2R" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_Green"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_Green" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_Green32"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_Green32" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_Height"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_Height" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_Hypot"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_Hypot" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_Inflate"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_Inflate" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_InStrRev"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_InStrRev" ,    False);
//// AddQBMethod|"SUB"|,||"_Limit"|,||True
   await sub_AddQBMethod( "SUB" ,   "_Limit" ,    True);
//// AddQBMethod|"SUB"|,||"_KeyClear"|,||False
   await sub_AddQBMethod( "SUB" ,   "_KeyClear" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_KeyDown"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_KeyDown" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_KeyHit"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_KeyHit" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_LoadFont"|,||True
   await sub_AddQBMethod( "FUNCTION" ,   "_LoadFont" ,    True);
//// AddQBMethod|"FUNCTION"|,||"_LoadImage"|,||True
   await sub_AddQBMethod( "FUNCTION" ,   "_LoadImage" ,    True);
//// AddQBMethod|"FUNCTION"|,||"_MouseButton"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_MouseButton" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_MouseInput"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_MouseInput" ,    False);
//// AddQBMethod|"SUB"|,||"_MouseShow"|,||False
   await sub_AddQBMethod( "SUB" ,   "_MouseShow" ,    False);
//// AddQBMethod|"SUB"|,||"_MouseHide"|,||False
   await sub_AddQBMethod( "SUB" ,   "_MouseHide" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_MouseWheel"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_MouseWheel" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_MouseX"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_MouseX" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_MouseY"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_MouseY" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_NewImage"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_NewImage" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_NumLock"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_NumLock" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_OS$"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_OS$" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_Pi"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_Pi" ,    False);
//// AddQBMethod|"SUB"|,||"_PaletteColor"|,||False
   await sub_AddQBMethod( "SUB" ,   "_PaletteColor" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_PrintMode"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_PrintMode" ,    False);
//// AddQBMethod|"SUB"|,||"_PrintMode"|,||False
   await sub_AddQBMethod( "SUB" ,   "_PrintMode" ,    False);
//// AddQBMethod|"SUB"|,||"_PrintString"|,||False
   await sub_AddQBMethod( "SUB" ,   "_PrintString" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_PrintWidth"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_PrintWidth" ,    False);
//// AddQBMethod|"SUB"|,||"_PutImage"|,||False
   await sub_AddQBMethod( "SUB" ,   "_PutImage" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_R2D"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_R2D" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_R2G"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_R2G" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_Readbit"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_Readbit" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_Red"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_Red" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_Red32"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_Red32" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_Resetbit"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_Resetbit" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_Resize"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_Resize" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_ResizeHeight"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_ResizeHeight" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_ResizeWidth"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_ResizeWidth" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_RGB"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_RGB" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_RGBA"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_RGBA" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_RGB32"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_RGB32" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_RGBA32"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_RGBA32" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_Round"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_Round" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_ScreenExists"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_ScreenExists" ,    False);
//// AddQBMethod|"SUB"|,||"_ScreenMove"|,||False
   await sub_AddQBMethod( "SUB" ,   "_ScreenMove" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_ScreenX"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_ScreenX" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_ScreenY"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_ScreenY" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_ScrollLock"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_ScrollLock" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_Sec"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_Sec" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_Sech"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_Sech" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_Setbit"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_Setbit" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_Shl"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_Shl" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_Shr"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_Shr" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_Sinh"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_Sinh" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_Source"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_Source" ,    False);
//// AddQBMethod|"SUB"|,||"_Source"|,||False
   await sub_AddQBMethod( "SUB" ,   "_Source" ,    False);
//// AddQBMethod|"SUB"|,||"_SndClose"|,||False
   await sub_AddQBMethod( "SUB" ,   "_SndClose" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_SndOpen"|,||True
   await sub_AddQBMethod( "FUNCTION" ,   "_SndOpen" ,    True);
//// AddQBMethod|"SUB"|,||"_SndPlay"|,||False
   await sub_AddQBMethod( "SUB" ,   "_SndPlay" ,    False);
//// AddQBMethod|"SUB"|,||"_SndPlayCopy"|,||False
   await sub_AddQBMethod( "SUB" ,   "_SndPlayCopy" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_SndPlaying"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_SndPlaying" ,    False);
//// AddQBMethod|"SUB"|,||"_SndLoop"|,||False
   await sub_AddQBMethod( "SUB" ,   "_SndLoop" ,    False);
//// AddQBMethod|"SUB"|,||"_SndPause"|,||False
   await sub_AddQBMethod( "SUB" ,   "_SndPause" ,    False);
//// AddQBMethod|"SUB"|,||"_SndStop"|,||False
   await sub_AddQBMethod( "SUB" ,   "_SndStop" ,    False);
//// AddQBMethod|"SUB"|,||"_SndVol"|,||False
   await sub_AddQBMethod( "SUB" ,   "_SndVol" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_StartDir$"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_StartDir$" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_Strcmp"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_Strcmp" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_Stricmp"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_Stricmp" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_Tanh"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_Tanh" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_Title"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_Title" ,    False);
//// AddQBMethod|"SUB"|,||"_Title"|,||False
   await sub_AddQBMethod( "SUB" ,   "_Title" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_Togglebit"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_Togglebit" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_Trim"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_Trim" ,    False);
//// AddQBMethod|"FUNCTION"|,||"_Width"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "_Width" ,    False);
//// AddQBMethod|"FUNCTION"|,||"Abs"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "Abs" ,    False);
//// AddQBMethod|"FUNCTION"|,||"Asc"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "Asc" ,    False);
//// AddQBMethod|"FUNCTION"|,||"Atn"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "Atn" ,    False);
//// AddQBMethod|"SUB"|,||"Beep"|,||False
   await sub_AddQBMethod( "SUB" ,   "Beep" ,    False);
//// AddQBMethod|"FUNCTION"|,||"Chr$"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "Chr$" ,    False);
//// AddQBMethod|"FUNCTION"|,||"Cdbl"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "Cdbl" ,    False);
//// AddQBMethod|"SUB"|,||"ChDir"|,||False
   await sub_AddQBMethod( "SUB" ,   "ChDir" ,    False);
//// AddQBMethod|"FUNCTION"|,||"Cint"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "Cint" ,    False);
//// AddQBMethod|"FUNCTION"|,||"Clng"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "Clng" ,    False);
//// AddQBMethod|"SUB"|,||"Close"|,||False
   await sub_AddQBMethod( "SUB" ,   "Close" ,    False);
//// AddQBMethod|"FUNCTION"|,||"Csng"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "Csng" ,    False);
//// AddQBMethod|"SUB"|,||"Circle"|,||False
   await sub_AddQBMethod( "SUB" ,   "Circle" ,    False);
//// AddQBMethod|"SUB"|,||"Cls"|,||False
   await sub_AddQBMethod( "SUB" ,   "Cls" ,    False);
//// AddQBMethod|"SUB"|,||"Color"|,||False
   await sub_AddQBMethod( "SUB" ,   "Color" ,    False);
//// AddQBMethod|"FUNCTION"|,||"Command$"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "Command$" ,    False);
//// AddQBMethod|"FUNCTION"|,||"Cos"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "Cos" ,    False);
//// AddQBMethod|"FUNCTION"|,||"Csrlin"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "Csrlin" ,    False);
//// AddQBMethod|"FUNCTION"|,||"CVI"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "CVI" ,    False);
//// AddQBMethod|"FUNCTION"|,||"CVL"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "CVL" ,    False);
//// AddQBMethod|"FUNCTION"|,||"CVS"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "CVS" ,    False);
//// AddQBMethod|"FUNCTION"|,||"CVD"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "CVD" ,    False);
//// AddQBMethod|"FUNCTION"|,||"Date$"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "Date$" ,    False);
//// AddQBMethod|"SUB"|,||"Draw"|,||False
   await sub_AddQBMethod( "SUB" ,   "Draw" ,    False);
//// AddQBMethod|"FUNCTION"|,||"Environ"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "Environ" ,    False);
//// AddQBMethod|"SUB"|,||"Environ"|,||False
   await sub_AddQBMethod( "SUB" ,   "Environ" ,    False);
//// AddQBMethod|"SUB"|,||"Error"|,||False
   await sub_AddQBMethod( "SUB" ,   "Error" ,    False);
//// AddQBMethod|"FUNCTION"|,||"EOF"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "EOF" ,    False);
//// AddQBMethod|"FUNCTION"|,||"Exp"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "Exp" ,    False);
//// AddQBMethod|"SUB"|,||"Files"|,||True
   await sub_AddQBMethod( "SUB" ,   "Files" ,    True);
//// AddQBMethod|"FUNCTION"|,||"Fix"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "Fix" ,    False);
//// AddQBMethod|"FUNCTION"|,||"FreeFile"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "FreeFile" ,    False);
//// AddQBMethod|"SUB"|,||"Get"|,||False
   await sub_AddQBMethod( "SUB" ,   "Get" ,    False);
//// AddQBMethod|"FUNCTION"|,||"Put"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "Put" ,    False);
//// AddQBMethod|"FUNCTION"|,||"Hex$"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "Hex$" ,    False);
//// AddQBMethod|"SUB"|,||"Input"|,||True
   await sub_AddQBMethod( "SUB" ,   "Input" ,    True);
//// AddQBMethod|"FUNCTION"|,||"InKey$"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "InKey$" ,    False);
//// AddQBMethod|"FUNCTION"|,||"InStr"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "InStr" ,    False);
//// AddQBMethod|"FUNCTION"|,||"Int"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "Int" ,    False);
//// AddQBMethod|"FUNCTION"|,||"LBound"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "LBound" ,    False);
//// AddQBMethod|"FUNCTION"|,||"Left$"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "Left$" ,    False);
//// AddQBMethod|"FUNCTION"|,||"LCase$"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "LCase$" ,    False);
//// AddQBMethod|"FUNCTION"|,||"Len"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "Len" ,    False);
//// AddQBMethod|"SUB"|,||"Line"|,||False
   await sub_AddQBMethod( "SUB" ,   "Line" ,    False);
//// AddQBMethod|"FUNCTION"|,||"Loc"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "Loc" ,    False);
//// AddQBMethod|"SUB"|,||"Locate"|,||False
   await sub_AddQBMethod( "SUB" ,   "Locate" ,    False);
//// AddQBMethod|"FUNCTION"|,||"LOF"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "LOF" ,    False);
//// AddQBMethod|"FUNCTION"|,||"Log"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "Log" ,    False);
//// AddQBMethod|"FUNCTION"|,||"LTrim$"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "LTrim$" ,    False);
//// AddQBMethod|"SUB"|,||"Kill"|,||False
   await sub_AddQBMethod( "SUB" ,   "Kill" ,    False);
//// AddQBMethod|"FUNCTION"|,||"Mid$"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "Mid$" ,    False);
//// AddQBMethod|"SUB"|,||"Mid$"|,||False
   await sub_AddQBMethod( "SUB" ,   "Mid$" ,    False);
//// AddQBMethod|"SUB"|,||"MkDir"|,||False
   await sub_AddQBMethod( "SUB" ,   "MkDir" ,    False);
//// AddQBMethod|"FUNCTION"|,||"MKI$"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "MKI$" ,    False);
//// AddQBMethod|"FUNCTION"|,||"MKL$"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "MKL$" ,    False);
//// AddQBMethod|"FUNCTION"|,||"MKS$"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "MKS$" ,    False);
//// AddQBMethod|"FUNCTION"|,||"MKD$"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "MKD$" ,    False);
//// AddQBMethod|"SUB"|,||"Name"|,||False
   await sub_AddQBMethod( "SUB" ,   "Name" ,    False);
//// AddQBMethod|"FUNCTION"|,||"Oct$"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "Oct$" ,    False);
//// AddQBMethod|"SUB"|,||"Open"|,||True
   await sub_AddQBMethod( "SUB" ,   "Open" ,    True);
//// AddQBMethod|"SUB"|,||"Paint"|,||False
   await sub_AddQBMethod( "SUB" ,   "Paint" ,    False);
//// AddQBMethod|"SUB"|,||"Play"|,||True
   await sub_AddQBMethod( "SUB" ,   "Play" ,    True);
//// AddQBMethod|"FUNCTION"|,||"Point"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "Point" ,    False);
//// AddQBMethod|"FUNCTION"|,||"Pos"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "Pos" ,    False);
//// AddQBMethod|"SUB"|,||"PReset"|,||False
   await sub_AddQBMethod( "SUB" ,   "PReset" ,    False);
//// AddQBMethod|"SUB"|,||"Print"|,||True
   await sub_AddQBMethod( "SUB" ,   "Print" ,    True);
//// AddQBMethod|"SUB"|,||"?"|,||True
   await sub_AddQBMethod( "SUB" ,   "?" ,    True);
//// AddQBMethod|"SUB"|,||"PSet"|,||False
   await sub_AddQBMethod( "SUB" ,   "PSet" ,    False);
//// AddQBMethod|"SUB"|,||"Put"|,||False
   await sub_AddQBMethod( "SUB" ,   "Put" ,    False);
//// AddQBMethod|"SUB"|,||"Randomize"|,||False
   await sub_AddQBMethod( "SUB" ,   "Randomize" ,    False);
//// AddQBMethod|"SUB"|,||"Restore"|,||False
   await sub_AddQBMethod( "SUB" ,   "Restore" ,    False);
//// AddQBMethod|"FUNCTION"|,||"Right$"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "Right$" ,    False);
//// AddQBMethod|"FUNCTION"|,||"RTrim$"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "RTrim$" ,    False);
//// AddQBMethod|"SUB"|,||"Read"|,||False
   await sub_AddQBMethod( "SUB" ,   "Read" ,    False);
//// AddQBMethod|"SUB"|,||"RmDir"|,||False
   await sub_AddQBMethod( "SUB" ,   "RmDir" ,    False);
//// AddQBMethod|"FUNCTION"|,||"Rnd"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "Rnd" ,    False);
//// AddQBMethod|"FUNCTION"|,||"Screen"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "Screen" ,    False);
//// AddQBMethod|"SUB"|,||"Screen"|,||False
   await sub_AddQBMethod( "SUB" ,   "Screen" ,    False);
//// AddQBMethod|"FUNCTION"|,||"Seek"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "Seek" ,    False);
//// AddQBMethod|"SUB"|,||"Seek"|,||False
   await sub_AddQBMethod( "SUB" ,   "Seek" ,    False);
//// AddQBMethod|"FUNCTION"|,||"Sgn"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "Sgn" ,    False);
//// AddQBMethod|"FUNCTION"|,||"Sin"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "Sin" ,    False);
//// AddQBMethod|"SUB"|,||"Sleep"|,||True
   await sub_AddQBMethod( "SUB" ,   "Sleep" ,    True);
//// AddQBMethod|"SUB"|,||"Sound"|,||True
   await sub_AddQBMethod( "SUB" ,   "Sound" ,    True);
//// AddQBMethod|"FUNCTION"|,||"Space"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "Space" ,    False);
//// AddQBMethod|"FUNCTION"|,||"String"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "String" ,    False);
//// AddQBMethod|"FUNCTION"|,||"Sqr"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "Sqr" ,    False);
//// AddQBMethod|"FUNCTION"|,||"Str$"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "Str$" ,    False);
//// AddQBMethod|"SUB"|,||"Swap"|,||False
   await sub_AddQBMethod( "SUB" ,   "Swap" ,    False);
//// AddQBMethod|"FUNCTION"|,||"Tan"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "Tan" ,    False);
//// AddQBMethod|"FUNCTION"|,||"Time$"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "Time$" ,    False);
//// AddQBMethod|"FUNCTION"|,||"Timer"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "Timer" ,    False);
//// AddQBMethod|"FUNCTION"|,||"UBound"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "UBound" ,    False);
//// AddQBMethod|"FUNCTION"|,||"UCase$"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "UCase$" ,    False);
//// AddQBMethod|"FUNCTION"|,||"Val"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "Val" ,    False);
//// AddQBMethod|"FUNCTION"|,||"Varptr"|,||False
   await sub_AddQBMethod( "FUNCTION" ,   "Varptr" ,    False);
//// AddQBMethod|"SUB"|,||"Window"|,||False
   await sub_AddQBMethod( "SUB" ,   "Window" ,    False);
//// AddQBMethod|"SUB"|,||"Write"|,||True
   await sub_AddQBMethod( "SUB" ,   "Write" ,    True);
//// AddQBMethod|"SUB"|,||"IncludeJS"|,||True
   await sub_AddQBMethod( "SUB" ,   "IncludeJS" ,    True);
//// AddNativeMethod|"FUNCTION"|,||"JSON.Parse"|,||"JSON.parse"|,||False
   await sub_AddNativeMethod( "FUNCTION" ,   "JSON.Parse" ,   "JSON.parse" ,    False);
//// AddNativeMethod|"FUNCTION"|,||"JSON.Stringify"|,||"JSON.stringify"|,||False
   await sub_AddNativeMethod( "FUNCTION" ,   "JSON.Stringify" ,   "JSON.stringify" ,    False);
//// AddSystemType|"FETCHRESPONSE"|,||"ok:INTEGER,status:INTEGER,statusText:STRING,text:STRING"
   await sub_AddSystemType( "FETCHRESPONSE" ,   "ok:INTEGER,status:INTEGER,statusText:STRING,text:STRING");
//// AddQBMethod|"FUNCTION"|,||"Fetch"|,||True
   await sub_AddQBMethod( "FUNCTION" ,   "Fetch" ,    True);
//// AddQBMethod|"SUB"|,||"Fetch"|,||True
   await sub_AddQBMethod( "SUB" ,   "Fetch" ,    True);
}
async function compile(src) {
   await sub_QBToJS(src, TEXT, '');
   var js = '';
   for (var i=1; i<= QB.func_UBound(jsLines); i++) {
      js += QB.arrayValue(jsLines, [i]).value.text + '\n';
   }
   return js;
}
function getWarnings() {
   var w = [];
   for (var i=1; i <= QB.func_UBound(warnings); i++) {
      w.push({
         line: QB.arrayValue(warnings, [i]).value.line,
         text: QB.arrayValue(warnings, [i]).value.text,
         mtype: QB.arrayValue(warnings, [i]).value.mtype,
         moduleId: QB.arrayValue(warnings, [i]).value.moduleId,
         module: QB.arrayValue(warnings, [i]).value.module,
      });
   }
   return w;
}
function _getMethods(methods) {
   var m = [];
   for (var i=1; i <= QB.func_UBound(methods); i++) {
      var lidx = QB.arrayValue(methods, [i]).value.line;
      m.push({
         line: QB.arrayValue(lines, [lidx]).value.line,
         type: QB.arrayValue(methods, [i]).value.type,
         returnType: QB.arrayValue(methods, [i]).value.returnType,
         name: QB.arrayValue(methods, [i]).value.name,
         uname: QB.arrayValue(methods, [i]).value.uname,
         jsname: QB.arrayValue(methods, [i]).value.jsname,
         argc: QB.arrayValue(methods, [i]).value.argc,
         args: QB.arrayValue(methods, [i]).value.args
      });
   }
   return m;
}
function getMethods() { return _getMethods(methods); }
function getExportMethods() { return _getMethods(exportMethods); }
function getExportConsts() {
   var c = [];
   for (var i=1; i <= QB.func_UBound(exportConsts); i++) {
      c.push({
         name: QB.arrayValue(exportConsts, [i]).value.name,
         jsname: QB.arrayValue(exportConsts, [i]).value.jsname
      });
   }
   return c;
}
function getSourceLine(jsLine) {
   if (jsLine == 0) { return 0; }
   var line = QB.arrayValue(jsLines, [jsLine]).value.line;
   line = QB.arrayValue(lines, [line]).value.line;
   return line;
}
function getModule(id) {
   return QB.arrayValue(modules, [id]).value;
}
function setSelfConvert() { sub_SetSelfConvert(); }

return {
   compile: compile,
   getWarnings: getWarnings,
   getMethods: getMethods,
   getExportMethods: getExportMethods,
   getExportConsts: getExportConsts,
   getSourceLine: getSourceLine,
   getModule: getModule,
   setSelfConvert: setSelfConvert,
};
}
if (typeof module != 'undefined') { module.exports.QBCompiler = _QBCompiler; }
