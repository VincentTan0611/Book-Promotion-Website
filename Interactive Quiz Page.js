(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.webFontTxtInst = {}; 
var loadedTypekitCount = 0;
var loadedGoogleCount = 0;
var gFontsUpdateCacheList = [];
var tFontsUpdateCacheList = [];
lib.ssMetadata = [
		{name:"Interactive Quiz Page_atlas_1", frames: [[0,0,1408,768],[0,770,1408,768]]},
		{name:"Interactive Quiz Page_atlas_2", frames: [[0,1784,1316,232],[0,1297,857,485],[0,770,857,525],[859,770,857,353],[0,0,1408,768]]},
		{name:"Interactive Quiz Page_atlas_3", frames: [[0,1507,1183,2],[0,905,445,2],[0,913,439,2],[0,843,455,60],[0,909,445,2],[1241,1048,71,50],[1926,404,115,115],[582,514,1212,182],[0,1515,1103,2],[382,1498,432,2],[684,1325,449,171],[0,244,1176,208],[0,1519,1054,2],[0,0,1230,242],[0,1511,1145,2],[457,843,60,60],[1746,0,300,272],[582,698,857,218],[684,1127,128,169],[0,918,857,207],[382,1127,300,272],[1823,664,133,105],[1241,918,128,128],[1746,274,128,128],[1232,0,512,512],[0,454,580,387],[0,1127,380,378],[1796,404,128,128],[1876,274,128,128],[1796,534,128,128],[1441,698,380,405],[859,918,380,405],[1241,1105,380,402],[1623,1105,380,402]]}
];



lib.updateListCache = function (cacheList) {		
	for(var i = 0; i < cacheList.length; i++) {		
		if(cacheList[i].cacheCanvas)		
			cacheList[i].updateCache();		
	}		
};		

lib.addElementsToCache = function (textInst, cacheList) {		
	var cur = textInst;		
	while(cur != null && cur != exportRoot) {		
		if(cacheList.indexOf(cur) != -1)		
			break;		
		cur = cur.parent;		
	}		
	if(cur != exportRoot) {		
		var cur2 = textInst;		
		var index = cacheList.indexOf(cur);		
		while(cur2 != null && cur2 != cur) {		
			cacheList.splice(index, 0, cur2);		
			cur2 = cur2.parent;		
			index++;		
		}		
	}		
	else {		
		cur = textInst;		
		while(cur != null && cur != exportRoot) {		
			cacheList.push(cur);		
			cur = cur.parent;		
		}		
	}		
};		

lib.gfontAvailable = function(family, totalGoogleCount) {		
	lib.properties.webfonts[family] = true;		
	var txtInst = lib.webFontTxtInst && lib.webFontTxtInst[family] || [];		
	for(var f = 0; f < txtInst.length; ++f)		
		lib.addElementsToCache(txtInst[f], gFontsUpdateCacheList);		

	loadedGoogleCount++;		
	if(loadedGoogleCount == totalGoogleCount) {		
		lib.updateListCache(gFontsUpdateCacheList);		
	}		
};		

lib.tfontAvailable = function(family, totalTypekitCount) {		
	lib.properties.webfonts[family] = true;		
	var txtInst = lib.webFontTxtInst && lib.webFontTxtInst[family] || [];		
	for(var f = 0; f < txtInst.length; ++f)		
		lib.addElementsToCache(txtInst[f], tFontsUpdateCacheList);		

	loadedTypekitCount++;		
	if(loadedTypekitCount == totalTypekitCount) {		
		lib.updateListCache(tFontsUpdateCacheList);		
	}		
};
(lib.AnMovieClip = function(){
	this.actionFrames = [];
	this.ignorePause = false;
	this.gotoAndPlay = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndPlay.call(this,positionOrLabel);
	}
	this.play = function(){
		cjs.MovieClip.prototype.play.call(this);
	}
	this.gotoAndStop = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndStop.call(this,positionOrLabel);
	}
	this.stop = function(){
		cjs.MovieClip.prototype.stop.call(this);
	}
}).prototype = p = new cjs.MovieClip();
// symbols:



(lib.CachedBmp_220 = function() {
	this.initialize(ss["Interactive Quiz Page_atlas_2"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_219 = function() {
	this.initialize(ss["Interactive Quiz Page_atlas_3"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_217 = function() {
	this.initialize(ss["Interactive Quiz Page_atlas_3"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_216 = function() {
	this.initialize(ss["Interactive Quiz Page_atlas_3"]);
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_218 = function() {
	this.initialize(ss["Interactive Quiz Page_atlas_3"]);
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_214 = function() {
	this.initialize(ss["Interactive Quiz Page_atlas_3"]);
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_213 = function() {
	this.initialize(ss["Interactive Quiz Page_atlas_3"]);
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_212 = function() {
	this.initialize(ss["Interactive Quiz Page_atlas_3"]);
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_207 = function() {
	this.initialize(ss["Interactive Quiz Page_atlas_3"]);
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_206 = function() {
	this.initialize(ss["Interactive Quiz Page_atlas_3"]);
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_205 = function() {
	this.initialize(ss["Interactive Quiz Page_atlas_3"]);
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_204 = function() {
	this.initialize(ss["Interactive Quiz Page_atlas_3"]);
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_203 = function() {
	this.initialize(ss["Interactive Quiz Page_atlas_3"]);
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_202 = function() {
	this.initialize(ss["Interactive Quiz Page_atlas_3"]);
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_201 = function() {
	this.initialize(ss["Interactive Quiz Page_atlas_3"]);
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_200 = function() {
	this.initialize(ss["Interactive Quiz Page_atlas_3"]);
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_199 = function() {
	this.initialize(ss["Interactive Quiz Page_atlas_3"]);
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_198 = function() {
	this.initialize(ss["Interactive Quiz Page_atlas_3"]);
	this.gotoAndStop(16);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_194 = function() {
	this.initialize(ss["Interactive Quiz Page_atlas_3"]);
	this.gotoAndStop(17);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_176 = function() {
	this.initialize(ss["Interactive Quiz Page_atlas_2"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_196 = function() {
	this.initialize(ss["Interactive Quiz Page_atlas_2"]);
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_184 = function() {
	this.initialize(ss["Interactive Quiz Page_atlas_2"]);
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_197 = function() {
	this.initialize(ss["Interactive Quiz Page_atlas_3"]);
	this.gotoAndStop(18);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_182 = function() {
	this.initialize(ss["Interactive Quiz Page_atlas_3"]);
	this.gotoAndStop(19);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_153 = function() {
	this.initialize(ss["Interactive Quiz Page_atlas_3"]);
	this.gotoAndStop(20);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_152 = function() {
	this.initialize(ss["Interactive Quiz Page_atlas_3"]);
	this.gotoAndStop(21);
}).prototype = p = new cjs.Sprite();



(lib.arrow = function() {
	this.initialize(ss["Interactive Quiz Page_atlas_3"]);
	this.gotoAndStop(22);
}).prototype = p = new cjs.Sprite();



(lib.backpngcopy = function() {
	this.initialize(ss["Interactive Quiz Page_atlas_3"]);
	this.gotoAndStop(23);
}).prototype = p = new cjs.Sprite();



(lib.forward = function() {
	this.initialize(ss["Interactive Quiz Page_atlas_3"]);
	this.gotoAndStop(24);
}).prototype = p = new cjs.Sprite();



(lib.GlitchBackground = function() {
	this.initialize(ss["Interactive Quiz Page_atlas_3"]);
	this.gotoAndStop(25);
}).prototype = p = new cjs.Sprite();



(lib.Group18 = function() {
	this.initialize(ss["Interactive Quiz Page_atlas_3"]);
	this.gotoAndStop(26);
}).prototype = p = new cjs.Sprite();



(lib.Image_fx4 = function() {
	this.initialize(ss["Interactive Quiz Page_atlas_1"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.Image_fx8jpgcopy = function() {
	this.initialize(ss["Interactive Quiz Page_atlas_1"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.Image_fx9 = function() {
	this.initialize(ss["Interactive Quiz Page_atlas_2"]);
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.nav_bar = function() {
	this.initialize(ss["Interactive Quiz Page_atlas_3"]);
	this.gotoAndStop(27);
}).prototype = p = new cjs.Sprite();



(lib.replay = function() {
	this.initialize(ss["Interactive Quiz Page_atlas_3"]);
	this.gotoAndStop(28);
}).prototype = p = new cjs.Sprite();



(lib.sound = function() {
	this.initialize(ss["Interactive Quiz Page_atlas_3"]);
	this.gotoAndStop(29);
}).prototype = p = new cjs.Sprite();



(lib.YouFemale = function() {
	this.initialize(ss["Interactive Quiz Page_atlas_3"]);
	this.gotoAndStop(30);
}).prototype = p = new cjs.Sprite();



(lib.YouFemalepngcopy = function() {
	this.initialize(ss["Interactive Quiz Page_atlas_3"]);
	this.gotoAndStop(31);
}).prototype = p = new cjs.Sprite();



(lib.YouMale = function() {
	this.initialize(ss["Interactive Quiz Page_atlas_3"]);
	this.gotoAndStop(32);
}).prototype = p = new cjs.Sprite();



(lib.YouMalepngcopy = function() {
	this.initialize(ss["Interactive Quiz Page_atlas_3"]);
	this.gotoAndStop(33);
}).prototype = p = new cjs.Sprite();
// helper functions:

function mc_symbol_clone() {
	var clone = this._cloneProps(new this.constructor(this.mode, this.startPosition, this.loop, this.reversed));
	clone.gotoAndStop(this.currentFrame);
	clone.paused = this.paused;
	clone.framerate = this.framerate;
	return clone;
}

function getMCSymbolPrototype(symbol, nominalBounds, frameBounds) {
	var prototype = cjs.extend(symbol, cjs.MovieClip);
	prototype.clone = mc_symbol_clone;
	prototype.nominalBounds = nominalBounds;
	prototype.frameBounds = frameBounds;
	return prototype;
	}


(lib.Tween235 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#FFFFFF").ss(5,1,1).p("Ego/gBNMBR/AAAQAgAAAXAXQAXAWAAAgQAAAhgXAWQgXAXggAAMhR/AAAQggAAgXgXQgXgWAAghQAAggAXgWQAXgXAgAAg");
	this.shape.setTransform(-35.025,-17.65);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("Ego/ABOQggAAgXgXQgXgWAAghQAAggAXgWQAXgXAgAAMBR/AAAQAgAAAXAXQAXAWAAAgQAAAhgXAWQgXAXggAAg");
	this.shape_1.setTransform(-35.025,-17.65);

	this.text = new cjs.Text("CHOICES SELECTED", "normal 700 24px 'Inter'", "#FFFFFF");
	this.text.textAlign = "center";
	this.text.lineHeight = 39;
	this.text.lineWidth = 277;
	this.text.parent = this;
	this.text.setTransform(-22.6,4.85);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.text_1 = new cjs.Text("3/3", "normal 700 24px 'Inter'", "#FFFFFF");
	this.text_1.textAlign = "center";
	this.text_1.lineHeight = 39;
	this.text_1.lineWidth = 64;
	this.text_1.parent = this;
	this.text_1.setTransform(273.3,-39.65);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_1);
	}

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#FFFFFF").ss(5,1,1).p("EgrVgBtMBWrAAAQAuAAAgAgQAgAgAAAtIAAAAQAAAtggAhQghAggtAAMhWrAAAQguAAggggQggggAAguIAAAAQAAgtAgggQAgggAuAAg");
	this.shape_2.setTransform(-34.1373,-18.575,0.9476,1);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("rgba(0,0,0,0.004)").s().p("EgrVABuQguAAggggQggggAAguIAAAAQAAgtAgggQAgggAuAAMBWrAAAQAuAAAgAgQAgAgAAAtIAAAAQAAAtggAhQghAggtAAg");
	this.shape_3.setTransform(-34.1373,-18.575,0.9476,1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.text_1},{t:this.text},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-309.9,-41.6,617.4,83.2);


(lib.Tween234 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#FFFFFF").ss(5,1,1).p("Ego/gBNMBR/AAAQAgAAAXAXQAXAWAAAgQAAAhgXAWQgXAXggAAMhR/AAAQggAAgXgXQgXgWAAghQAAggAXgWQAXgXAgAAg");
	this.shape.setTransform(-35.025,-17.6);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("Ego/ABOQggAAgXgXQgXgWAAghQAAggAXgWQAXgXAgAAMBR/AAAQAgAAAXAXQAXAWAAAgQAAAhgXAWQgXAXggAAg");
	this.shape_1.setTransform(-35.025,-17.6);

	this.text = new cjs.Text("CHOICES SELECTED", "normal 700 24px 'Inter'", "#FFFFFF");
	this.text.textAlign = "center";
	this.text.lineHeight = 39;
	this.text.lineWidth = 277;
	this.text.parent = this;
	this.text.setTransform(-22.6,4.9);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.text_1 = new cjs.Text("3/3", "normal 700 24px 'Inter'", "#FFFFFF");
	this.text_1.textAlign = "center";
	this.text_1.lineHeight = 39;
	this.text_1.lineWidth = 64;
	this.text_1.parent = this;
	this.text_1.setTransform(273.3,-39.6);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_1);
	}

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#FFFFFF").ss(5,1,1).p("EgrVgBtMBWrAAAQAuAAAgAgQAgAgAAAtIAAAAQAAAtggAhQghAggtAAMhWrAAAQguAAggggQggggAAguIAAAAQAAgtAgggQAgggAuAAg");
	this.shape_2.setTransform(-34.1373,-18.525,0.9476,1);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("rgba(0,0,0,0.004)").s().p("EgrVABuQguAAggggQggggAAguIAAAAQAAgtAgggQAgggAuAAMBWrAAAQAuAAAgAgQAgAgAAAtIAAAAQAAAtggAhQghAggtAAg");
	this.shape_3.setTransform(-34.1373,-18.525,0.9476,1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.text_1},{t:this.text},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-309.9,-41.6,617.4,83.30000000000001);


(lib.Tween233 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#FFFFFF").ss(5,1,1).p("Ego/gBNMBR/AAAQAgAAAXAXQAXAWAAAgQAAAhgXAWQgXAXggAAMhR/AAAQggAAgXgXQgXgWAAghQAAggAXgWQAXgXAgAAg");
	this.shape.setTransform(-35.025,-17.6);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("Ego/ABOQggAAgXgXQgXgWAAghQAAggAXgWQAXgXAgAAMBR/AAAQAgAAAXAXQAXAWAAAgQAAAhgXAWQgXAXggAAg");
	this.shape_1.setTransform(-35.025,-17.6);

	this.text = new cjs.Text("CHOICES SELECTED", "normal 700 24px 'Inter'", "#FFFFFF");
	this.text.textAlign = "center";
	this.text.lineHeight = 39;
	this.text.lineWidth = 277;
	this.text.parent = this;
	this.text.setTransform(-22.6,4.9);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.text_1 = new cjs.Text("3/3", "normal 700 24px 'Inter'", "#FFFFFF");
	this.text_1.textAlign = "center";
	this.text_1.lineHeight = 39;
	this.text_1.lineWidth = 64;
	this.text_1.parent = this;
	this.text_1.setTransform(273.3,-39.6);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_1);
	}

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#FFFFFF").ss(5,1,1).p("EgrVgBtMBWrAAAQAuAAAgAgQAgAgAAAtIAAAAQAAAtggAhQghAggtAAMhWrAAAQguAAggggQggggAAguIAAAAQAAgtAgggQAgggAuAAg");
	this.shape_2.setTransform(-34.1373,-18.525,0.9476,1);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("rgba(0,0,0,0.004)").s().p("EgrVABuQguAAggggQggggAAguIAAAAQAAgtAgggQAgggAuAAMBWrAAAQAuAAAgAgQAgAgAAAtIAAAAQAAAtggAhQghAggtAAg");
	this.shape_3.setTransform(-34.1373,-18.525,0.9476,1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.text_1},{t:this.text},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-309.9,-41.6,617.4,83.30000000000001);


(lib.Tween232 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#FFFFFF").ss(5,1,1).p("Ego/gBNMBR/AAAQAgAAAXAXQAXAWAAAgQAAAhgXAWQgXAXggAAMhR/AAAQggAAgXgXQgXgWAAghQAAggAXgWQAXgXAgAAg");
	this.shape.setTransform(-35.025,-17.65);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("Ego/ABOQggAAgXgXQgXgWAAghQAAggAXgWQAXgXAgAAMBR/AAAQAgAAAXAXQAXAWAAAgQAAAhgXAWQgXAXggAAg");
	this.shape_1.setTransform(-35.025,-17.65);

	this.text = new cjs.Text("CHOICES SELECTED", "normal 700 24px 'Inter'", "#FFFFFF");
	this.text.textAlign = "center";
	this.text.lineHeight = 39;
	this.text.lineWidth = 277;
	this.text.parent = this;
	this.text.setTransform(-22.6,4.85);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.text_1 = new cjs.Text("3/3", "normal 700 24px 'Inter'", "#FFFFFF");
	this.text_1.textAlign = "center";
	this.text_1.lineHeight = 39;
	this.text_1.lineWidth = 64;
	this.text_1.parent = this;
	this.text_1.setTransform(273.3,-39.65);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_1);
	}

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#FFFFFF").ss(5,1,1).p("EgrVgBtMBWrAAAQAuAAAgAgQAgAgAAAtIAAAAQAAAtggAhQghAggtAAMhWrAAAQguAAggggQggggAAguIAAAAQAAgtAgggQAgggAuAAg");
	this.shape_2.setTransform(-34.1373,-18.575,0.9476,1);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("rgba(0,0,0,0.004)").s().p("EgrVABuQguAAggggQggggAAguIAAAAQAAgtAgggQAgggAuAAMBWrAAAQAuAAAgAgQAgAgAAAtIAAAAQAAAtggAhQghAggtAAg");
	this.shape_3.setTransform(-34.1373,-18.575,0.9476,1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.text_1},{t:this.text},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-309.9,-41.6,617.4,83.2);


(lib.Tween231 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("CHOICES SELECTED", "normal 700 24px 'Inter'", "#FFFFFF");
	this.text.textAlign = "center";
	this.text.lineHeight = 39;
	this.text.lineWidth = 277;
	this.text.parent = this;
	this.text.setTransform(-22.6,4.85);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#FFFFFF").ss(5,1,1).p("AtdhtIa7AAQAtAAAgAgQAhAgAAAtIAAAAQAAAughAgQggAggtAAI67AAQgtAAghggQggggAAguIAAAAQAAgtAgggQAhggAtAAg");
	this.shape.setTransform(-126.1365,-18.1287,1.8523,1);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AtdBuQgtAAghggQggggAAguIAAAAQAAgtAgggQAhggAtAAIa7AAQAtAAAgAgQAhAgAAAtIAAAAQAAAughAgQggAggtAAg");
	this.shape_1.setTransform(-126.1365,-18.1287,1.8523,1);

	this.text_1 = new cjs.Text("2/3", "normal 700 24px 'Inter'", "#FFFFFF");
	this.text_1.textAlign = "center";
	this.text_1.lineHeight = 39;
	this.text_1.lineWidth = 64;
	this.text_1.parent = this;
	this.text_1.setTransform(273.3,-39.65);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_1);
	}

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#FFFFFF").ss(5,1,1).p("EgrVgBtMBWrAAAQAuAAAgAgQAgAgAAAtIAAAAQAAAtggAhQghAggtAAMhWrAAAQguAAggggQggggAAguIAAAAQAAgtAgggQAgggAuAAg");
	this.shape_2.setTransform(-34.1373,-18.575,0.9476,1);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("rgba(0,0,0,0.004)").s().p("EgrVABuQguAAggggQggggAAguIAAAAQAAgtAgggQAgggAuAAMBWrAAAQAuAAAgAgQAgAgAAAtIAAAAQAAAtggAhQghAggtAAg");
	this.shape_3.setTransform(-34.1373,-18.575,0.9476,1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.text_1},{t:this.shape_1},{t:this.shape},{t:this.text}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-309.9,-41.6,617.4,83.2);


(lib.Tween230 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("CHOICES SELECTED", "normal 700 24px 'Inter'", "#FFFFFF");
	this.text.textAlign = "center";
	this.text.lineHeight = 39;
	this.text.lineWidth = 277;
	this.text.parent = this;
	this.text.setTransform(-22.6,4.9);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#FFFFFF").ss(5,1,1).p("AtdhtIa7AAQAtAAAgAgQAhAgAAAtIAAAAQAAAughAgQggAggtAAI67AAQgtAAghggQggggAAguIAAAAQAAgtAgggQAhggAtAAg");
	this.shape.setTransform(-126.1365,-18.0787,1.8523,1);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AtdBuQgtAAghggQggggAAguIAAAAQAAgtAgggQAhggAtAAIa7AAQAtAAAgAgQAhAgAAAtIAAAAQAAAughAgQggAggtAAg");
	this.shape_1.setTransform(-126.1365,-18.0787,1.8523,1);

	this.text_1 = new cjs.Text("2/3", "normal 700 24px 'Inter'", "#FFFFFF");
	this.text_1.textAlign = "center";
	this.text_1.lineHeight = 39;
	this.text_1.lineWidth = 64;
	this.text_1.parent = this;
	this.text_1.setTransform(273.3,-39.6);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_1);
	}

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#FFFFFF").ss(5,1,1).p("EgrVgBtMBWrAAAQAuAAAgAgQAgAgAAAtIAAAAQAAAtggAhQghAggtAAMhWrAAAQguAAggggQggggAAguIAAAAQAAgtAgggQAgggAuAAg");
	this.shape_2.setTransform(-34.1373,-18.525,0.9476,1);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("rgba(0,0,0,0.004)").s().p("EgrVABuQguAAggggQggggAAguIAAAAQAAgtAgggQAgggAuAAMBWrAAAQAuAAAgAgQAgAgAAAtIAAAAQAAAtggAhQghAggtAAg");
	this.shape_3.setTransform(-34.1373,-18.525,0.9476,1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.text_1},{t:this.shape_1},{t:this.shape},{t:this.text}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-309.9,-41.6,617.4,83.30000000000001);


(lib.Tween229 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("CHOICES SELECTED", "normal 700 24px 'Inter'", "#FFFFFF");
	this.text.textAlign = "center";
	this.text.lineHeight = 39;
	this.text.lineWidth = 277;
	this.text.parent = this;
	this.text.setTransform(-22.6,4.9);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#FFFFFF").ss(5,1,1).p("AtdhtIa7AAQAtAAAgAgQAhAgAAAtIAAAAQAAAughAgQggAggtAAI67AAQgtAAghggQggggAAguIAAAAQAAgtAgggQAhggAtAAg");
	this.shape.setTransform(-126.1365,-18.0787,1.8523,1);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AtdBuQgtAAghggQggggAAguIAAAAQAAgtAgggQAhggAtAAIa7AAQAtAAAgAgQAhAgAAAtIAAAAQAAAughAgQggAggtAAg");
	this.shape_1.setTransform(-126.1365,-18.0787,1.8523,1);

	this.text_1 = new cjs.Text("2/3", "normal 700 24px 'Inter'", "#FFFFFF");
	this.text_1.textAlign = "center";
	this.text_1.lineHeight = 39;
	this.text_1.lineWidth = 64;
	this.text_1.parent = this;
	this.text_1.setTransform(273.3,-39.6);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_1);
	}

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#FFFFFF").ss(5,1,1).p("EgrVgBtMBWrAAAQAuAAAgAgQAgAgAAAtIAAAAQAAAtggAhQghAggtAAMhWrAAAQguAAggggQggggAAguIAAAAQAAgtAgggQAgggAuAAg");
	this.shape_2.setTransform(-34.1373,-18.525,0.9476,1);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("rgba(0,0,0,0.004)").s().p("EgrVABuQguAAggggQggggAAguIAAAAQAAgtAgggQAgggAuAAMBWrAAAQAuAAAgAgQAgAgAAAtIAAAAQAAAtggAhQghAggtAAg");
	this.shape_3.setTransform(-34.1373,-18.525,0.9476,1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.text_1},{t:this.shape_1},{t:this.shape},{t:this.text}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-309.9,-41.6,617.4,83.30000000000001);


(lib.Tween228 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("CHOICES SELECTED", "normal 700 24px 'Inter'", "#FFFFFF");
	this.text.textAlign = "center";
	this.text.lineHeight = 39;
	this.text.lineWidth = 277;
	this.text.parent = this;
	this.text.setTransform(-22.6,4.85);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#FFFFFF").ss(5,1,1).p("AtdhtIa7AAQAtAAAgAgQAhAgAAAtIAAAAQAAAughAgQggAggtAAI67AAQgtAAghggQggggAAguIAAAAQAAgtAgggQAhggAtAAg");
	this.shape.setTransform(-126.1365,-18.1287,1.8523,1);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AtdBuQgtAAghggQggggAAguIAAAAQAAgtAgggQAhggAtAAIa7AAQAtAAAgAgQAhAgAAAtIAAAAQAAAughAgQggAggtAAg");
	this.shape_1.setTransform(-126.1365,-18.1287,1.8523,1);

	this.text_1 = new cjs.Text("2/3", "normal 700 24px 'Inter'", "#FFFFFF");
	this.text_1.textAlign = "center";
	this.text_1.lineHeight = 39;
	this.text_1.lineWidth = 64;
	this.text_1.parent = this;
	this.text_1.setTransform(273.3,-39.65);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_1);
	}

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#FFFFFF").ss(5,1,1).p("EgrVgBtMBWrAAAQAuAAAgAgQAgAgAAAtIAAAAQAAAtggAhQghAggtAAMhWrAAAQguAAggggQggggAAguIAAAAQAAgtAgggQAgggAuAAg");
	this.shape_2.setTransform(-34.1373,-18.575,0.9476,1);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("rgba(0,0,0,0.004)").s().p("EgrVABuQguAAggggQggggAAguIAAAAQAAgtAgggQAgggAuAAMBWrAAAQAuAAAgAgQAgAgAAAtIAAAAQAAAtggAhQghAggtAAg");
	this.shape_3.setTransform(-34.1373,-18.575,0.9476,1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.text_1},{t:this.shape_1},{t:this.shape},{t:this.text}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-309.9,-41.6,617.4,83.2);


(lib.Tween227 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("CHOICES SELECTED", "normal 700 24px 'Inter'", "#FFFFFF");
	this.text.textAlign = "center";
	this.text.lineHeight = 39;
	this.text.lineWidth = 277;
	this.text.parent = this;
	this.text.setTransform(-22.6,4.85);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#FFFFFF").ss(5,1,1).p("AtdhtIa7AAQAtAAAgAgQAhAgAAAtIAAAAQAAAughAgQggAggtAAI67AAQgtAAghggQggggAAguIAAAAQAAgtAgggQAhggAtAAg");
	this.shape.setTransform(-194.7093,-18.575,1.1605,1);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AtdBuQgtAAghggQggggAAguIAAAAQAAgtAgggQAhggAtAAIa7AAQAtAAAgAgQAhAgAAAtIAAAAQAAAughAgQggAggtAAg");
	this.shape_1.setTransform(-194.7093,-18.575,1.1605,1);

	this.text_1 = new cjs.Text("1/3", "normal 700 24px 'Inter'", "#FFFFFF");
	this.text_1.textAlign = "center";
	this.text_1.lineHeight = 39;
	this.text_1.lineWidth = 64;
	this.text_1.parent = this;
	this.text_1.setTransform(273.3,-39.65);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_1);
	}

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#FFFFFF").ss(5,1,1).p("EgrVgBtMBWrAAAQAuAAAgAgQAgAgAAAtIAAAAQAAAtggAhQghAggtAAMhWrAAAQguAAggggQggggAAguIAAAAQAAgtAgggQAgggAuAAg");
	this.shape_2.setTransform(-34.1373,-18.575,0.9476,1);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("rgba(0,0,0,0.004)").s().p("EgrVABuQguAAggggQggggAAguIAAAAQAAgtAgggQAgggAuAAMBWrAAAQAuAAAgAgQAgAgAAAtIAAAAQAAAtggAhQghAggtAAg");
	this.shape_3.setTransform(-34.1373,-18.575,0.9476,1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.text_1},{t:this.shape_1},{t:this.shape},{t:this.text}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-310,-41.6,617.5,83.2);


(lib.Tween226 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("CHOICES SELECTED", "normal 700 24px 'Inter'", "#FFFFFF");
	this.text.textAlign = "center";
	this.text.lineHeight = 39;
	this.text.lineWidth = 277;
	this.text.parent = this;
	this.text.setTransform(-22.6,4.9);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#FFFFFF").ss(5,1,1).p("AtdhtIa7AAQAtAAAgAgQAhAgAAAtIAAAAQAAAughAgQggAggtAAI67AAQgtAAghggQggggAAguIAAAAQAAgtAgggQAhggAtAAg");
	this.shape.setTransform(-194.7093,-18.525,1.1605,1);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AtdBuQgtAAghggQggggAAguIAAAAQAAgtAgggQAhggAtAAIa7AAQAtAAAgAgQAhAgAAAtIAAAAQAAAughAgQggAggtAAg");
	this.shape_1.setTransform(-194.7093,-18.525,1.1605,1);

	this.text_1 = new cjs.Text("1/3", "normal 700 24px 'Inter'", "#FFFFFF");
	this.text_1.textAlign = "center";
	this.text_1.lineHeight = 39;
	this.text_1.lineWidth = 64;
	this.text_1.parent = this;
	this.text_1.setTransform(273.3,-39.6);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_1);
	}

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#FFFFFF").ss(5,1,1).p("EgrVgBtMBWrAAAQAuAAAgAgQAgAgAAAtIAAAAQAAAtggAhQghAggtAAMhWrAAAQguAAggggQggggAAguIAAAAQAAgtAgggQAgggAuAAg");
	this.shape_2.setTransform(-34.1373,-18.525,0.9476,1);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("rgba(0,0,0,0.004)").s().p("EgrVABuQguAAggggQggggAAguIAAAAQAAgtAgggQAgggAuAAMBWrAAAQAuAAAgAgQAgAgAAAtIAAAAQAAAtggAhQghAggtAAg");
	this.shape_3.setTransform(-34.1373,-18.525,0.9476,1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.text_1},{t:this.shape_1},{t:this.shape},{t:this.text}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-310,-41.6,617.5,83.30000000000001);


(lib.Tween225 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("CHOICES SELECTED", "normal 700 24px 'Inter'", "#FFFFFF");
	this.text.textAlign = "center";
	this.text.lineHeight = 39;
	this.text.lineWidth = 277;
	this.text.parent = this;
	this.text.setTransform(-22.6,4.9);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#FFFFFF").ss(5,1,1).p("AtdhtIa7AAQAtAAAgAgQAhAgAAAtIAAAAQAAAughAgQggAggtAAI67AAQgtAAghggQggggAAguIAAAAQAAgtAgggQAhggAtAAg");
	this.shape.setTransform(-194.7093,-18.525,1.1605,1);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AtdBuQgtAAghggQggggAAguIAAAAQAAgtAgggQAhggAtAAIa7AAQAtAAAgAgQAhAgAAAtIAAAAQAAAughAgQggAggtAAg");
	this.shape_1.setTransform(-194.7093,-18.525,1.1605,1);

	this.text_1 = new cjs.Text("1/3", "normal 700 24px 'Inter'", "#FFFFFF");
	this.text_1.textAlign = "center";
	this.text_1.lineHeight = 39;
	this.text_1.lineWidth = 64;
	this.text_1.parent = this;
	this.text_1.setTransform(273.3,-39.6);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_1);
	}

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#FFFFFF").ss(5,1,1).p("EgrVgBtMBWrAAAQAuAAAgAgQAgAgAAAtIAAAAQAAAtggAhQghAggtAAMhWrAAAQguAAggggQggggAAguIAAAAQAAgtAgggQAgggAuAAg");
	this.shape_2.setTransform(-34.1373,-18.525,0.9476,1);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("rgba(0,0,0,0.004)").s().p("EgrVABuQguAAggggQggggAAguIAAAAQAAgtAgggQAgggAuAAMBWrAAAQAuAAAgAgQAgAgAAAtIAAAAQAAAtggAhQghAggtAAg");
	this.shape_3.setTransform(-34.1373,-18.525,0.9476,1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.text_1},{t:this.shape_1},{t:this.shape},{t:this.text}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-310,-41.6,617.5,83.30000000000001);


(lib.Tween224 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("CHOICES SELECTED", "normal 700 24px 'Inter'", "#FFFFFF");
	this.text.textAlign = "center";
	this.text.lineHeight = 39;
	this.text.lineWidth = 277;
	this.text.parent = this;
	this.text.setTransform(-22.6,4.85);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#FFFFFF").ss(5,1,1).p("AtdhtIa7AAQAtAAAgAgQAhAgAAAtIAAAAQAAAughAgQggAggtAAI67AAQgtAAghggQggggAAguIAAAAQAAgtAgggQAhggAtAAg");
	this.shape.setTransform(-194.7093,-18.575,1.1605,1);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AtdBuQgtAAghggQggggAAguIAAAAQAAgtAgggQAhggAtAAIa7AAQAtAAAgAgQAhAgAAAtIAAAAQAAAughAgQggAggtAAg");
	this.shape_1.setTransform(-194.7093,-18.575,1.1605,1);

	this.text_1 = new cjs.Text("1/3", "normal 700 24px 'Inter'", "#FFFFFF");
	this.text_1.textAlign = "center";
	this.text_1.lineHeight = 39;
	this.text_1.lineWidth = 64;
	this.text_1.parent = this;
	this.text_1.setTransform(273.3,-39.65);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_1);
	}

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#FFFFFF").ss(5,1,1).p("EgrVgBtMBWrAAAQAuAAAgAgQAgAgAAAtIAAAAQAAAtggAhQghAggtAAMhWrAAAQguAAggggQggggAAguIAAAAQAAgtAgggQAgggAuAAg");
	this.shape_2.setTransform(-34.1373,-18.575,0.9476,1);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("rgba(0,0,0,0.004)").s().p("EgrVABuQguAAggggQggggAAguIAAAAQAAgtAgggQAgggAuAAMBWrAAAQAuAAAgAgQAgAgAAAtIAAAAQAAAtggAhQghAggtAAg");
	this.shape_3.setTransform(-34.1373,-18.575,0.9476,1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.text_1},{t:this.shape_1},{t:this.shape},{t:this.text}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-310,-41.6,617.5,83.2);


(lib.Tween223 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("The lava room...you will have to leap across the objects to get to the other side.", "normal 400 20px 'Inter'");
	this.text.lineHeight = 31;
	this.text.lineWidth = 357;
	this.text.parent = this;
	this.text.setTransform(-178.25,-90.8);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-180.2,-92.8,360.5,185.6);


(lib.Tween222 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("The lava room...you will have to leap across the objects to get to the other side.", "normal 400 20px 'Inter'");
	this.text.lineHeight = 31;
	this.text.lineWidth = 357;
	this.text.parent = this;
	this.text.setTransform(-178.25,-90.8);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-180.2,-92.8,360.5,185.6);


(lib.Tween221 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("The lava room...you will have to leap across the objects to get to the other side. You might want to choose objects that have bigger surface area so you can leap across them with ease.", "normal 400 20px 'Inter'");
	this.text.lineHeight = 31;
	this.text.lineWidth = 357;
	this.text.parent = this;
	this.text.setTransform(-178.25,-90.8);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-180.2,-92.8,360.5,185.6);


(lib.Tween220 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("The lava room...you will have to leap across the objects to get to the other side. You might want to choose objects that have bigger surface area so you can leap across them with ease.", "normal 400 20px 'Inter'");
	this.text.lineHeight = 31;
	this.text.lineWidth = 357;
	this.text.parent = this;
	this.text.setTransform(-178.25,-90.8);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-180.2,-92.8,360.5,185.6);


(lib.Tween219 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("EgniARRQhkAAAAhEIAA5rQAAhEBkAAIf+AAMAwrAAAIAAavQAABEhkAAgAeDvAQgYgZAAgjQAAgjAYgYQAZgZAjAAQAjAAAYAZQAZAYAAAjQAAAjgZAZQgYAYgjAAQgjAAgZgYgAZLvAQgZgZAAgjQAAgjAZgYQAYgZAjAAQAjAAAZAZQAYAYAAAjQAAAjgYAZQgZAYgjAAQgjAAgYgYgAUQvAQgZgZAAgjQAAgjAZgYQAYgZAjAAQAjAAAZAZQAYAYAAAjQAAAjgYAZQgZAYgjAAQgjAAgYgYg");
	this.shape.setTransform(0.025,14.525);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#818181").s().p("A4VFoIAApXQAAh4CHAAMAscAAAQCIAAAAB4IAAJXgANTgsQgZAYAAAjQAAAiAZAZQAYAZAjgBQAjABAYgZQAZgZAAgiQAAgjgZgYQgYgYgjAAQgjAAgYAYgAIagsQgZAYAAAjQAAAiAZAZQAYAZAkgBQAiABAZgZQAZgZgBgiQABgjgZgYQgZgYgiAAQgkAAgYAYgADfgsQgZAYAAAjQAAAiAZAZQAYAZAkgBQAiABAZgZQAZgZgBgiQABgjgZgYQgZgYgiAAQgkAAgYAYg");
	this.shape_1.setTransform(107.3,-89);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-263,-125,526.1,250);


(lib.Tween218 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("EgniARRQhkAAAAhEIAA5rQAAhEBkAAIf+AAMAwrAAAIAAavQAABEhkAAgAeDvAQgYgZAAgjQAAgjAYgYQAZgZAjAAQAjAAAYAZQAZAYAAAjQAAAjgZAZQgYAYgjAAQgjAAgZgYgAZLvAQgZgZAAgjQAAgjAZgYQAYgZAjAAQAjAAAZAZQAYAYAAAjQAAAjgYAZQgZAYgjAAQgjAAgYgYgAUQvAQgZgZAAgjQAAgjAZgYQAYgZAjAAQAjAAAZAZQAYAYAAAjQAAAjgYAZQgZAYgjAAQgjAAgYgYg");
	this.shape.setTransform(0.025,14.525);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#818181").s().p("A4VFoIAApXQAAh4CHAAMAscAAAQCIAAAAB4IAAJXgANTgsQgZAYAAAjQAAAiAZAZQAYAZAjgBQAjABAYgZQAZgZAAgiQAAgjgZgYQgYgYgjAAQgjAAgYAYgAIagsQgZAYAAAjQAAAiAZAZQAYAZAkgBQAiABAZgZQAZgZgBgiQABgjgZgYQgZgYgiAAQgkAAgYAYgADfgsQgZAYAAAjQAAAiAZAZQAYAZAkgBQAiABAZgZQAZgZgBgiQABgjgZgYQgZgYgiAAQgkAAgYAYg");
	this.shape_1.setTransform(107.3,-89);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-263,-125,526.1,250);


(lib.Tween217 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("In another dimension, you find yourself in another room where there are lava underneath and floating objects.", "normal 400 20px 'Inter'");
	this.text.lineHeight = 31;
	this.text.lineWidth = 452;
	this.text.parent = this;
	this.text.setTransform(-226.05,-100);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-228,-102,456.1,204.1);


(lib.Tween216 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("In another dimension, you find yourself in another room where there are lava underneath and floating objects.", "normal 400 20px 'Inter'");
	this.text.lineHeight = 31;
	this.text.lineWidth = 452;
	this.text.parent = this;
	this.text.setTransform(-226.05,-100);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-228,-102,456.1,204.1);


(lib.Tween215 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("In another dimension, you find yourself in another room where there are lava underneath and floating objects. You saw the exit at the other side of the room.", "normal 400 20px 'Inter'");
	this.text.lineHeight = 31;
	this.text.lineWidth = 452;
	this.text.parent = this;
	this.text.setTransform(-226.05,-100);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-228,-102,456.1,204.1);


(lib.Tween214 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("In another dimension, you find yourself in another room where there are lava underneath and floating objects. You saw the exit at the other side of the room.", "normal 400 20px 'Inter'");
	this.text.lineHeight = 31;
	this.text.lineWidth = 452;
	this.text.parent = this;
	this.text.setTransform(-226.05,-100);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-228,-102,456.1,204.1);


(lib.Tween213 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("It may look easy to get through the jungle gym but I must warn you that the structure might look a bit unstable, ", "normal 400 20px 'Inter'");
	this.text.lineHeight = 31;
	this.text.lineWidth = 370;
	this.text.parent = this;
	this.text.setTransform(-184.75,-75.5);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-186.7,-77.5,373.5,155);


(lib.Tween212 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("It may look easy to get through the jungle gym but I must warn you that the structure might look a bit unstable, ", "normal 400 20px 'Inter'");
	this.text.lineHeight = 31;
	this.text.lineWidth = 370;
	this.text.parent = this;
	this.text.setTransform(-184.75,-75.5);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-186.7,-77.5,373.5,155);


(lib.Tween211 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("It may look easy to get through the jungle gym but I must warn you that the structure might look a bit unstable, and there are hidden traps that you want to avoid.", "normal 400 20px 'Inter'");
	this.text.lineHeight = 31;
	this.text.lineWidth = 370;
	this.text.parent = this;
	this.text.setTransform(-184.75,-75.5);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-186.7,-77.5,373.5,155);


(lib.Tween210 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("It may look easy to get through the jungle gym but I must warn you that the structure might look a bit unstable, and there are hidden traps that you want to avoid.", "normal 400 20px 'Inter'");
	this.text.lineHeight = 31;
	this.text.lineWidth = 370;
	this.text.parent = this;
	this.text.setTransform(-184.75,-75.5);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-186.7,-77.5,373.5,155);


(lib.Tween209 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("EgniAQ9QhkAAAAhDIAA5FQAAhDBkgBIf+AAMAwrAAAIAAaJQAABDhkAAgAeDusQgYgZAAgiQAAgkAYgYQAZgYAjAAQAjAAAYAYQAZAYAAAkQAAAigZAZQgYAZgjgBQgjABgZgZgAZLusQgZgZAAgiQAAgkAZgYQAYgYAjAAQAjAAAZAYQAYAYAAAkQAAAigYAZQgZAZgjgBQgjABgYgZgAUQusQgZgZAAgiQAAgkAZgYQAYgYAjAAQAjAAAZAYQAYAYAAAkQAAAigYAZQgZAZgjgBQgjABgYgZg");
	this.shape.setTransform(0.025,14.55);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#818181").s().p("A4VFoIAApXQAAh4CHAAMAscAAAQCIAAAAB4IAAJXgANTgsQgZAZAAAiQAAAjAZAYQAYAZAjAAQAjAAAYgZQAZgYAAgjQAAgigZgZQgYgYgjAAQgjAAgYAYgAIagsQgZAZAAAiQAAAjAZAYQAYAZAkAAQAiAAAZgZQAZgYgBgjQABgigZgZQgZgYgiAAQgkAAgYAYgADfgsQgZAZAAAiQAAAjAZAYQAYAZAkAAQAiAAAZgZQAZgYgBgjQABgigZgZQgZgYgiAAQgkAAgYAYg");
	this.shape_1.setTransform(107.3,-86.975);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-263,-122.9,526.1,245.9);


(lib.Tween208 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("EgniAQ9QhkAAAAhDIAA5FQAAhDBkgBIf+AAMAwrAAAIAAaJQAABDhkAAgAeDusQgYgZAAgiQAAgkAYgYQAZgYAjAAQAjAAAYAYQAZAYAAAkQAAAigZAZQgYAZgjgBQgjABgZgZgAZLusQgZgZAAgiQAAgkAZgYQAYgYAjAAQAjAAAZAYQAYAYAAAkQAAAigYAZQgZAZgjgBQgjABgYgZgAUQusQgZgZAAgiQAAgkAZgYQAYgYAjAAQAjAAAZAYQAYAYAAAkQAAAigYAZQgZAZgjgBQgjABgYgZg");
	this.shape.setTransform(0.025,14.55);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#818181").s().p("A4VFoIAApXQAAh4CHAAMAscAAAQCIAAAAB4IAAJXgANTgsQgZAZAAAiQAAAjAZAYQAYAZAjAAQAjAAAYgZQAZgYAAgjQAAgigZgZQgYgYgjAAQgjAAgYAYgAIagsQgZAZAAAiQAAAjAZAYQAYAZAkAAQAiAAAZgZQAZgYgBgjQABgigZgZQgZgYgiAAQgkAAgYAYgADfgsQgZAZAAAiQAAAjAZAYQAYAZAkAAQAiAAAZgZQAZgYgBgjQABgigZgZQgZgYgiAAQgkAAgYAYg");
	this.shape_1.setTransform(107.3,-86.975);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-263,-122.9,526.1,245.9);


(lib.Tween207 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("Suddenly, you find yourself in another room, like a playground.", "normal 400 20px 'Inter'");
	this.text.lineHeight = 31;
	this.text.lineWidth = 452;
	this.text.parent = this;
	this.text.setTransform(-226.05,-100);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-228,-102,456.1,204.1);


(lib.Tween206 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("Suddenly, you find yourself in another room, like a playground.", "normal 400 20px 'Inter'");
	this.text.lineHeight = 31;
	this.text.lineWidth = 452;
	this.text.parent = this;
	this.text.setTransform(-226.05,-100);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-228,-102,456.1,204.1);


(lib.Tween205 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("Suddenly, you find yourself in another room, like a playground. You will have to get through the jungle gym to retrieve a puzzle piece in order to pass the game.", "normal 400 20px 'Inter'");
	this.text.lineHeight = 31;
	this.text.lineWidth = 452;
	this.text.parent = this;
	this.text.setTransform(-226.05,-100);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-228,-102,456.1,204.1);


(lib.Tween204 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("Suddenly, you find yourself in another room, like a playground. You will have to get through the jungle gym to retrieve a puzzle piece in order to pass the game.", "normal 400 20px 'Inter'");
	this.text.lineHeight = 31;
	this.text.lineWidth = 452;
	this.text.parent = this;
	this.text.setTransform(-226.05,-100);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-228,-102,456.1,204.1);


(lib.Tween203 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("You would want to do this carefully, one small mistake could cause you to get zapped by the electricity.", "normal 400 20px 'Inter'");
	this.text.lineHeight = 31;
	this.text.lineWidth = 358;
	this.text.parent = this;
	this.text.setTransform(-179.15,-90.8);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-181.1,-92.8,362.29999999999995,185.6);


(lib.Tween202 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("You would want to do this carefully, one small mistake could cause you to get zapped by the electricity.", "normal 400 20px 'Inter'");
	this.text.lineHeight = 31;
	this.text.lineWidth = 358;
	this.text.parent = this;
	this.text.setTransform(-179.15,-90.8);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-181.1,-92.8,362.29999999999995,185.6);


(lib.Tween201 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("You would want to do this carefully, one small mistake could cause you to get zapped by the electricity. The higher the number you get zapped, the higher the chance of you get electrocuted...", "normal 400 20px 'Inter'");
	this.text.lineHeight = 31;
	this.text.lineWidth = 358;
	this.text.parent = this;
	this.text.setTransform(-179.15,-90.8);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-181.1,-92.8,362.29999999999995,185.6);


(lib.Tween200 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("You would want to do this carefully, one small mistake could cause you to get zapped by the electricity. The higher the number you get zapped, the higher the chance of you get electrocuted...", "normal 400 20px 'Inter'");
	this.text.lineHeight = 31;
	this.text.lineWidth = 358;
	this.text.parent = this;
	this.text.setTransform(-179.15,-90.8);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-181.1,-92.8,362.29999999999995,185.6);


(lib.Tween199 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("EgniATUQhkAAAAhOIAA9eQAAhOBkAAMAgAAAAMAwpAAAIAAABIAAerQAABOhkAAgAeGxDQgZgZAAgjQAAgjAZgYQAYgZAjAAQAjAAAZAZQAYAYAAAjQAAAjgYAZQgZAYgjAAQgjAAgYgYgAZNxDQgYgZAAgjQAAgjAYgYQAZgZAjAAQAjAAAYAZQAZAYAAAjQAAAjgZAZQgYAYgjAAQgjAAgZgYgAUSxDQgYgZAAgjQAAgjAYgYQAZgZAjAAQAjAAAYAZQAZAYAAAjQAAAjgZAZQgYAYgjAAQgjAAgZgYg");
	this.shape.setTransform(-0.125,14.55);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#818181").s().p("AYTFoIAAgBMgwoAAAIAApWQAAh4CHAAMAscAAAQCIAAAAB4IAAJXgANTgsQgZAYAAAjQAAAiAZAZQAYAZAjgBQAjABAYgZQAZgZAAgiQAAgjgZgYQgYgYgjAAQgjAAgYAYgAIagsQgZAYAAAjQAAAiAZAZQAYAZAkgBQAiABAZgZQAZgZgBgiQABgjgZgYQgZgYgiAAQgkAAgYAYgADfgsQgZAYAAAjQAAAiAZAZQAYAZAkgBQAiABAZgZQAZgZgBgiQABgjgZgYQgZgYgiAAQgkAAgYAYg");
	this.shape_1.setTransform(107.4,-102.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-263.2,-138.1,526.4,276.29999999999995);


(lib.Tween198 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("EgniATUQhkAAAAhOIAA9eQAAhOBkAAMAgAAAAMAwpAAAIAAABIAAerQAABOhkAAgAeGxDQgZgZAAgjQAAgjAZgYQAYgZAjAAQAjAAAZAZQAYAYAAAjQAAAjgYAZQgZAYgjAAQgjAAgYgYgAZNxDQgYgZAAgjQAAgjAYgYQAZgZAjAAQAjAAAYAZQAZAYAAAjQAAAjgZAZQgYAYgjAAQgjAAgZgYgAUSxDQgYgZAAgjQAAgjAYgYQAZgZAjAAQAjAAAYAZQAZAYAAAjQAAAjgZAZQgYAYgjAAQgjAAgZgYg");
	this.shape.setTransform(-0.125,14.55);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#818181").s().p("AYTFoIAAgBMgwoAAAIAApWQAAh4CHAAMAscAAAQCIAAAAB4IAAJXgANTgsQgZAYAAAjQAAAiAZAZQAYAZAjgBQAjABAYgZQAZgZAAgiQAAgjgZgYQgYgYgjAAQgjAAgYAYgAIagsQgZAYAAAjQAAAiAZAZQAYAZAkgBQAiABAZgZQAZgZgBgiQABgjgZgYQgZgYgiAAQgkAAgYAYgADfgsQgZAYAAAjQAAAiAZAZQAYAZAkgBQAiABAZgZQAZgZgBgiQABgjgZgYQgZgYgiAAQgkAAgYAYg");
	this.shape_1.setTransform(107.4,-102.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-263.2,-138.1,526.4,276.29999999999995);


(lib.Tween197 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("You find yourself in a room which you see a huge metal sphere in the middle.", "normal 400 20px 'Inter'");
	this.text.lineHeight = 31;
	this.text.lineWidth = 452;
	this.text.parent = this;
	this.text.setTransform(-226.05,-100);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-228,-102,456.1,204.1);


(lib.Tween196 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("You find yourself in a room which you see a huge metal sphere in the middle.", "normal 400 20px 'Inter'");
	this.text.lineHeight = 31;
	this.text.lineWidth = 452;
	this.text.parent = this;
	this.text.setTransform(-226.05,-100);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-228,-102,456.1,204.1);


(lib.Tween195 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("You find yourself in a room which you see a huge metal sphere in the middle. You will have to take the metal handle bar", "normal 400 20px 'Inter'");
	this.text.lineHeight = 31;
	this.text.lineWidth = 452;
	this.text.parent = this;
	this.text.setTransform(-226.05,-100);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-228,-102,456.1,204.1);


(lib.Tween194 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("You find yourself in a room which you see a huge metal sphere in the middle. You will have to take the metal handle bar", "normal 400 20px 'Inter'");
	this.text.lineHeight = 31;
	this.text.lineWidth = 452;
	this.text.parent = this;
	this.text.setTransform(-226.05,-100);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-228,-102,456.1,204.1);


(lib.Tween193 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("Welcome to Play-A-Game... I’m Lightman.", "normal 400 20px 'Inter'");
	this.text.lineHeight = 31;
	this.text.lineWidth = 376;
	this.text.parent = this;
	this.text.setTransform(-188.15,-90.8);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-190.1,-92.8,380.29999999999995,185.6);


(lib.Tween192 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("Welcome to Play-A-Game... I’m Lightman.", "normal 400 20px 'Inter'");
	this.text.lineHeight = 31;
	this.text.lineWidth = 376;
	this.text.parent = this;
	this.text.setTransform(-188.15,-90.8);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-190.1,-92.8,380.29999999999995,185.6);


(lib.Tween191 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("Welcome to Play-A-Game... I’m Lightman. To survive, you must be able to choose all the right choices.", "normal 400 20px 'Inter'");
	this.text.lineHeight = 31;
	this.text.lineWidth = 376;
	this.text.parent = this;
	this.text.setTransform(-188.15,-90.8);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-190.1,-92.8,380.29999999999995,185.6);


(lib.Tween190 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("Welcome to Play-A-Game... I’m Lightman. To survive, you must be able to choose all the right choices.", "normal 400 20px 'Inter'");
	this.text.lineHeight = 31;
	this.text.lineWidth = 376;
	this.text.parent = this;
	this.text.setTransform(-188.15,-90.8);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-190.1,-92.8,380.29999999999995,185.6);


(lib.Tween189 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("Welcome to Play-A-Game... I’m Lightman. To survive, you must be able to choose all the right choices. One wrong choice will end up having a consequence that you must suffer...", "normal 400 20px 'Inter'");
	this.text.lineHeight = 31;
	this.text.lineWidth = 376;
	this.text.parent = this;
	this.text.setTransform(-188.15,-90.8);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-190.1,-92.8,380.29999999999995,185.6);


(lib.Tween188 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("Welcome to Play-A-Game... I’m Lightman. To survive, you must be able to choose all the right choices. One wrong choice will end up having a consequence that you must suffer...", "normal 400 20px 'Inter'");
	this.text.lineHeight = 31;
	this.text.lineWidth = 376;
	this.text.parent = this;
	this.text.setTransform(-188.15,-90.8);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-190.1,-92.8,380.29999999999995,185.6);


(lib.Tween187 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("EgniARXQhkAAAAhFIAA6AQAAhFBkAAMBQpAAAIAAAKIAAa7QAABFhkAAgAeGvHQgZgYAAgjQAAgjAZgZQAYgYAjAAQAjAAAZAYQAYAZAAAjQAAAjgYAYQgZAZgjAAQgjAAgYgZgAZNvHQgYgYAAgjQAAgjAYgZQAZgYAjAAQAjAAAYAYQAZAZAAAjQAAAjgZAYQgYAZgjAAQgjAAgZgZgAUSvHQgYgYAAgjQAAgjAYgZQAZgYAjAAQAjAAAYAYQAZAZAAAjQAAAjgZAYQgYAZgjAAQgjAAgZgZg");
	this.shape.setTransform(-0.125,14.525);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#818181").s().p("AYUFoIAAgKIAAgBMgwpAAAIAApMQAAh4CIAAMAscAAAQCHAAAAB4IAAJXgANSgsQgYAYAAAiQAAAkAYAYQAZAYAjAAQAjAAAZgYQAYgYAAgkQAAgigYgYQgZgYgjAAQgjAAgZAYgAIagsQgZAYABAiQgBAkAZAYQAZAYAiAAQAkAAAYgYQAZgYAAgkQAAgigZgYQgYgYgkAAQgiAAgZAYgADfgsQgZAYABAiQgBAkAZAYQAZAYAiAAQAkAAAYgYQAZgYAAgkQAAgigZgYQgYgYgkAAQgiAAgZAYg");
	this.shape_1.setTransform(107.4,-89.65);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-263.2,-125.6,526.4,251.3);


(lib.Tween186 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("EgniARXQhkAAAAhFIAA6AQAAhFBkAAMBQpAAAIAAAKIAAa7QAABFhkAAgAeGvHQgZgYAAgjQAAgjAZgZQAYgYAjAAQAjAAAZAYQAYAZAAAjQAAAjgYAYQgZAZgjAAQgjAAgYgZgAZNvHQgYgYAAgjQAAgjAYgZQAZgYAjAAQAjAAAYAYQAZAZAAAjQAAAjgZAYQgYAZgjAAQgjAAgZgZgAUSvHQgYgYAAgjQAAgjAYgZQAZgYAjAAQAjAAAYAYQAZAZAAAjQAAAjgZAYQgYAZgjAAQgjAAgZgZg");
	this.shape.setTransform(-0.125,14.525);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#818181").s().p("AYTFoIAAgKIAAgBMgwoAAAIAApMQAAh4CHAAMAscAAAQCIAAAAB4IAAJXgANTgsQgZAYAAAjQAAAiAZAZQAYAZAjgBQAjABAYgZQAZgZAAgiQAAgjgZgYQgYgYgjAAQgjAAgYAYgAIagsQgZAYAAAjQAAAiAZAZQAYAZAkgBQAiABAZgZQAZgZgBgiQABgjgZgYQgZgYgiAAQgkAAgYAYgADfgsQgZAYAAAjQAAAiAZAZQAYAZAkgBQAiABAZgZQAZgZgBgiQABgjgZgYQgZgYgiAAQgkAAgYAYg");
	this.shape_1.setTransform(107.4,-89.65);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-263.2,-125.6,526.4,251.3);


(lib.Tween185 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("You carefully observe the structure and test the steps before you make any move. You managed to avoid all the pressure points and traps. You managed to retrieve the piece with ease.", "normal 400 18px 'Inter'");
	this.text.lineHeight = 28;
	this.text.lineWidth = 458;
	this.text.parent = this;
	this.text.setTransform(-229.1,-54.5);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-231.1,-56.5,462.2,113);


(lib.Tween184 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("You carefully observe the structure and test the steps before you make any move. You managed to avoid all the pressure points and traps. You managed to retrieve the piece with ease.", "normal 400 18px 'Inter'");
	this.text.lineHeight = 28;
	this.text.lineWidth = 458;
	this.text.parent = this;
	this.text.setTransform(-229.1,-54.5);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-231.1,-56.5,462.2,113);


(lib.Tween182 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("You have died due to the excessive lost of blood and several number of critical injuries. A white light approach you as you fall into the darkness.", "normal 400 24px 'Inter'");
	this.text.lineHeight = 36;
	this.text.lineWidth = 452;
	this.text.parent = this;
	this.text.setTransform(-226.05,-71.7);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-228,-73.7,456.1,147.4);


(lib.Tween181 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("You have died due to the excessive lost of blood and several number of critical injuries. A white light approach you as you fall into the darkness.", "normal 400 24px 'Inter'");
	this.text.lineHeight = 36;
	this.text.lineWidth = 452;
	this.text.parent = this;
	this.text.setTransform(-226.05,-71.7);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-228,-73.7,456.1,147.4);


(lib.Tween180 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("YOU DIED!", "normal 800 35px 'Inter'", "#990000");
	this.text.textAlign = "center";
	this.text.lineHeight = 53;
	this.text.lineWidth = 522;
	this.text.parent = this;
	this.text.setTransform(0,-29.05);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-262.9,-31,525.8,62.1);


(lib.Tween179 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("YOU DIED!", "normal 800 35px 'Inter'", "#990000");
	this.text.textAlign = "center";
	this.text.lineHeight = 53;
	this.text.lineWidth = 522;
	this.text.parent = this;
	this.text.setTransform(0,-29.05);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-262.9,-31,525.8,62.1);


(lib.Tween178 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("You barely survive due to a significant amount of blood lost. However, your consciousness pulls you back from the edge of darkness.", "normal 400 24px 'Inter'");
	this.text.lineHeight = 36;
	this.text.lineWidth = 452;
	this.text.parent = this;
	this.text.setTransform(-226.05,-71.7);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-228,-73.7,456.1,147.4);


(lib.Tween176 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("YOU BARELY SURVIVED!", "normal 800 35px 'Inter'", "#E5C828");
	this.text.textAlign = "center";
	this.text.lineHeight = 53;
	this.text.lineWidth = 522;
	this.text.parent = this;
	this.text.setTransform(0,-29.05);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-262.9,-31,525.8,62.1);


(lib.Tween175 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("YOU BARELY SURVIVED!", "normal 800 35px 'Inter'", "#E5C828");
	this.text.textAlign = "center";
	this.text.lineHeight = 53;
	this.text.lineWidth = 522;
	this.text.parent = this;
	this.text.setTransform(0,-29.05);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-262.9,-31,525.8,62.1);


(lib.Tween174 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("You have survived till the end. You managed to get through with no/minor injuries. You take a few breath and successfully escaped.", "normal 400 24px 'Inter'");
	this.text.lineHeight = 36;
	this.text.lineWidth = 452;
	this.text.parent = this;
	this.text.setTransform(-226.05,-71.7);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-228,-73.7,456.1,147.4);


(lib.Tween173 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("You have survived till the end. You managed to get through with no/minor injuries. You take a few breath and successfully escaped.", "normal 400 24px 'Inter'");
	this.text.lineHeight = 36;
	this.text.lineWidth = 452;
	this.text.parent = this;
	this.text.setTransform(-226.05,-71.7);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-228,-73.7,456.1,147.4);


(lib.Tween172 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("YOU SURVIVED!", "normal 800 35px 'Inter'", "#00D26C");
	this.text.textAlign = "center";
	this.text.lineHeight = 53;
	this.text.lineWidth = 522;
	this.text.parent = this;
	this.text.setTransform(0,-29.05);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-262.9,-31,525.8,62.1);


(lib.Tween171 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("YOU SURVIVED!", "normal 800 35px 'Inter'", "#00D26C");
	this.text.textAlign = "center";
	this.text.lineHeight = 53;
	this.text.lineWidth = 522;
	this.text.parent = this;
	this.text.setTransform(0,-29.05);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-262.9,-31,525.8,62.1);


(lib.Tween170 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("You go for the softer cushions instead, hoping for an easier landing, but they collapse under your weight and the small area resulting you to fall. Both of your legs were badly burned as they turned black. ", "normal 400 18px 'Inter'");
	this.text.lineHeight = 28;
	this.text.lineWidth = 458;
	this.text.parent = this;
	this.text.setTransform(-229.1,-68.35);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-231.1,-70.3,462.2,140.7);


(lib.Tween169 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("You go for the softer cushions instead, hoping for an easier landing, but they collapse under your weight and the small area resulting you to fall. Both of your legs were badly burned as they turned black. ", "normal 400 18px 'Inter'");
	this.text.lineHeight = 28;
	this.text.lineWidth = 458;
	this.text.parent = this;
	this.text.setTransform(-229.1,-68.35);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-231.1,-70.3,462.2,140.7);


(lib.Tween168 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("You go for the softer cushions instead, hoping for an easier landing, but they collapse under your weight and the small area resulting you to fall. ", "normal 400 18px 'Inter'");
	this.text.lineHeight = 28;
	this.text.lineWidth = 458;
	this.text.parent = this;
	this.text.setTransform(-229.1,-68.35);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-231.1,-70.3,462.2,140.7);


(lib.Tween167 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("You go for the softer cushions instead, hoping for an easier landing, but they collapse under your weight and the small area resulting you to fall. ", "normal 400 18px 'Inter'");
	this.text.lineHeight = 28;
	this.text.lineWidth = 458;
	this.text.parent = this;
	this.text.setTransform(-229.1,-68.35);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-231.1,-70.3,462.2,140.7);


(lib.Tween166 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("You jumped across the sturdy stools and attempt to get to the exit, but you slipped slightly, and you scrape your leg on the edge. You make it across, injured but still standing.", "normal 400 18px 'Inter'");
	this.text.lineHeight = 28;
	this.text.lineWidth = 458;
	this.text.parent = this;
	this.text.setTransform(-229.1,-54.5);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-231.1,-56.5,462.2,113);


(lib.Tween165 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("You jumped across the sturdy stools and attempt to get to the exit, but you slipped slightly, and you scrape your leg on the edge. You make it across, injured but still standing.", "normal 400 18px 'Inter'");
	this.text.lineHeight = 28;
	this.text.lineWidth = 458;
	this.text.parent = this;
	this.text.setTransform(-229.1,-54.5);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-231.1,-56.5,462.2,113);


(lib.Tween164 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("You jumped across the sturdy stools and attempt to get to the exit, but you slipped slightly, and you scrape your leg on the edge.", "normal 400 18px 'Inter'");
	this.text.lineHeight = 28;
	this.text.lineWidth = 458;
	this.text.parent = this;
	this.text.setTransform(-229.1,-54.5);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-231.1,-56.5,462.2,113);


(lib.Tween163 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("You jumped across the sturdy stools and attempt to get to the exit, but you slipped slightly, and you scrape your leg on the edge.", "normal 400 18px 'Inter'");
	this.text.lineHeight = 28;
	this.text.lineWidth = 458;
	this.text.parent = this;
	this.text.setTransform(-229.1,-54.5);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-231.1,-56.5,462.2,113);


(lib.Tween162 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("You jumped across the huge couches that were floating around on the lava. With large surface area, you managed to catch yourself from falling into the lava and reach the exit.", "normal 400 18px 'Inter'");
	this.text.lineHeight = 28;
	this.text.lineWidth = 458;
	this.text.parent = this;
	this.text.setTransform(-229.1,-54.5);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-231.1,-56.5,462.2,113);


(lib.Tween161 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("You jumped across the huge couches that were floating around on the lava. With large surface area, you managed to catch yourself from falling into the lava and reach the exit.", "normal 400 18px 'Inter'");
	this.text.lineHeight = 28;
	this.text.lineWidth = 458;
	this.text.parent = this;
	this.text.setTransform(-229.1,-54.5);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-231.1,-56.5,462.2,113);


(lib.Tween160 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("You jumped across the huge couches that were floating around on the lava. ", "normal 400 18px 'Inter'");
	this.text.lineHeight = 28;
	this.text.lineWidth = 458;
	this.text.parent = this;
	this.text.setTransform(-229.1,-54.5);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-231.1,-56.5,462.2,113);


(lib.Tween159 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("You jumped across the huge couches that were floating around on the lava. ", "normal 400 18px 'Inter'");
	this.text.lineHeight = 28;
	this.text.lineWidth = 458;
	this.text.parent = this;
	this.text.setTransform(-229.1,-54.5);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-231.1,-56.5,462.2,113);


(lib.Tween158 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("Hmm.... Lightman mentioned that different objects have different surface area...", "normal 400 20px 'Inter'");
	this.text.lineHeight = 31;
	this.text.lineWidth = 396;
	this.text.parent = this;
	this.text.setTransform(-198.05,-44.9);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-200,-46.9,400.1,93.8);


(lib.Tween157 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("Hmm.... Lightman mentioned that different objects have different surface area...", "normal 400 20px 'Inter'");
	this.text.lineHeight = 31;
	this.text.lineWidth = 396;
	this.text.parent = this;
	this.text.setTransform(-198.05,-44.9);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-200,-46.9,400.1,93.8);


(lib.Tween148 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("You avoid the jungle gym completely and attempt to leap as high as you can to retrieve the puzzle piece hanging in the air. However, the high leap caused you to fall to the ground with some bones cracking on your legs.", "normal 400 18px 'Inter'");
	this.text.lineHeight = 28;
	this.text.lineWidth = 458;
	this.text.parent = this;
	this.text.setTransform(-229.1,-68.35);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-231.1,-70.3,462.2,140.7);


(lib.Tween147 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("You avoid the jungle gym completely and attempt to leap as high as you can to retrieve the puzzle piece hanging in the air. However, the high leap caused you to fall to the ground with some bones cracking on your legs.", "normal 400 18px 'Inter'");
	this.text.lineHeight = 28;
	this.text.lineWidth = 458;
	this.text.parent = this;
	this.text.setTransform(-229.1,-68.35);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-231.1,-70.3,462.2,140.7);


(lib.Tween146 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("You avoid the jungle gym completely and attempt to leap as high as you can to retrieve the puzzle piece hanging in the air. ", "normal 400 18px 'Inter'");
	this.text.lineHeight = 28;
	this.text.lineWidth = 458;
	this.text.parent = this;
	this.text.setTransform(-229.1,-68.35);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-231.1,-70.3,462.2,140.7);


(lib.Tween145 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("You avoid the jungle gym completely and attempt to leap as high as you can to retrieve the puzzle piece hanging in the air. ", "normal 400 18px 'Inter'");
	this.text.lineHeight = 28;
	this.text.lineWidth = 458;
	this.text.parent = this;
	this.text.setTransform(-229.1,-68.35);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-231.1,-70.3,462.2,140.7);


(lib.Tween140 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("EgniAQBQhkAAAAhAIAA33QAAg/BkAAIf+AAMAwrAAAIAAY2QAABAhkAAgAeDtwQgYgZAAgjQAAgjAYgYQAZgZAjAAQAjAAAYAZQAZAYAAAjQAAAjgZAZQgYAYgjAAQgjAAgZgYgAZLtwQgZgZAAgjQAAgjAZgYQAYgZAjAAQAjAAAZAZQAYAYAAAjQAAAjgYAZQgZAYgjAAQgjAAgYgYgAUQtwQgZgZAAgjQAAgjAZgYQAYgZAjAAQAjAAAZAZQAYAYAAAjQAAAjgYAZQgZAYgjAAQgjAAgYgYg");
	this.shape.setTransform(0.025,14.55);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#818181").s().p("A4VFXIAAo1QAAh4CHAAMAscAAAQCIAAAAB4IAAI1gANTgbQgZAZAAAiQAAAjAZAYQAYAZAjAAQAjAAAYgZQAZgYAAgjQAAgigZgZQgYgYgjAAQgjAAgYAYgAIagbQgZAZAAAiQAAAjAZAYQAYAZAkAAQAiAAAZgZQAZgYgBgjQABgigZgZQgZgYgiAAQgkAAgYAYgADfgbQgZAZAAAiQAAAjAZAYQAYAZAkAAQAiAAAZgZQAZgYgBgjQABgigZgZQgZgYgiAAQgkAAgYAYg");
	this.shape_1.setTransform(107.3,-82.725);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-263,-117,526.1,234.1);


(lib.Tween139 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("You get through the jungle gym without having any plan, a hidden trap appears! A swinging pendulum strikes on you, causing you to lose balance as you fell to the ground with a loud thud!", "normal 400 18px 'Inter'");
	this.text.lineHeight = 28;
	this.text.lineWidth = 458;
	this.text.parent = this;
	this.text.setTransform(-229.1,-54.5);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-231.1,-56.5,462.2,113);


(lib.Tween138 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("You get through the jungle gym without having any plan, a hidden trap appears! A swinging pendulum strikes on you, causing you to lose balance as you fell to the ground with a loud thud!", "normal 400 18px 'Inter'");
	this.text.lineHeight = 28;
	this.text.lineWidth = 458;
	this.text.parent = this;
	this.text.setTransform(-229.1,-54.5);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-231.1,-56.5,462.2,113);


(lib.Tween137 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("You get through the jungle gym without having any plan, a hidden trap appears!", "normal 400 18px 'Inter'");
	this.text.lineHeight = 28;
	this.text.lineWidth = 458;
	this.text.parent = this;
	this.text.setTransform(-229.1,-54.5);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-231.1,-56.5,462.2,113);


(lib.Tween136 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("You get through the jungle gym without having any plan, a hidden trap appears!", "normal 400 18px 'Inter'");
	this.text.lineHeight = 28;
	this.text.lineWidth = 458;
	this.text.parent = this;
	this.text.setTransform(-229.1,-54.5);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-231.1,-56.5,462.2,113);


(lib.Tween135 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("You carefully observe the structure and test the steps before you make any move. You managed to avoid all the pressure points and traps. You managed to retrieve the piece with ease.", "normal 400 18px 'Inter'");
	this.text.lineHeight = 28;
	this.text.lineWidth = 458;
	this.text.parent = this;
	this.text.setTransform(-229.1,-54.5);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-231.1,-56.5,462.2,113);


(lib.Tween134 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("You carefully observe the structure and test the steps before you make any move. You managed to avoid all the pressure points and traps. You managed to retrieve the piece with ease.", "normal 400 18px 'Inter'");
	this.text.lineHeight = 28;
	this.text.lineWidth = 458;
	this.text.parent = this;
	this.text.setTransform(-229.1,-54.5);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-231.1,-56.5,462.2,113);


(lib.Tween132 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("You carefully observe the structure and test the steps before you make any move. You managed to avoid all the pressure points and traps.", "normal 400 18px 'Inter'");
	this.text.lineHeight = 28;
	this.text.lineWidth = 458;
	this.text.parent = this;
	this.text.setTransform(-229.1,-54.5);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-231.1,-56.5,462.2,113);


(lib.Tween131 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("You carefully observe the structure and test the steps before you make any move. You managed to avoid all the pressure points and traps.", "normal 400 18px 'Inter'");
	this.text.lineHeight = 28;
	this.text.lineWidth = 458;
	this.text.parent = this;
	this.text.setTransform(-229.1,-54.5);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-231.1,-56.5,462.2,113);


(lib.Tween130 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("Hmm.... Lightman mentioned that there are some hidden traps and the structure is very fragile....", "normal 400 20px 'Inter'");
	this.text.lineHeight = 31;
	this.text.lineWidth = 396;
	this.text.parent = this;
	this.text.setTransform(-198.05,-44.9);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-200,-46.9,400.1,93.8);


(lib.Tween129 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("Hmm.... Lightman mentioned that there are some hidden traps and the structure is very fragile....", "normal 400 20px 'Inter'");
	this.text.lineHeight = 31;
	this.text.lineWidth = 396;
	this.text.parent = this;
	this.text.setTransform(-198.05,-44.9);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-200,-46.9,400.1,93.8);


(lib.Tween127 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("Hmm.... Lightman mentioned that there are some hidden traps and the structure is very fragile....", "normal 400 20px 'Inter'");
	this.text.lineHeight = 31;
	this.text.lineWidth = 396;
	this.text.parent = this;
	this.text.setTransform(-198.05,-44.9);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-200,-46.9,400.1,93.8);


(lib.Tween126 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("Hmm.... Lightman mentioned that there are some hidden traps and the structure is very fragile....", "normal 400 20px 'Inter'");
	this.text.lineHeight = 31;
	this.text.lineWidth = 396;
	this.text.parent = this;
	this.text.setTransform(-198.05,-44.9);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-200,-46.9,400.1,93.8);


(lib.Tween113 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("Welcome to Play-A-Game... I’m Lightman. To survive, you must be able to choose all the right choices. One wrong choice will end up having a consequence that you must suffer... Shall we begin...", "normal 400 20px 'Inter'");
	this.text.lineHeight = 31;
	this.text.lineWidth = 376;
	this.text.parent = this;
	this.text.setTransform(-188.05,-90.8);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-190,-92.8,380.3,185.6);


(lib.Tween105 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("+ Critical Injury", "normal 700 21px 'Inter'", "#990000");
	this.text.lineHeight = 32;
	this.text.lineWidth = 158;
	this.text.parent = this;
	this.text.setTransform(-78.95,-15.15);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-80.9,-17.1,161.9,34.3);


(lib.Tween104 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("+ Critical Injury", "normal 700 21px 'Inter'", "#990000");
	this.text.lineHeight = 32;
	this.text.lineWidth = 158;
	this.text.parent = this;
	this.text.setTransform(-78.95,-15.15);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-80.9,-17.1,161.9,34.3);


(lib.Tween103 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("+ Critical Injury", "normal 700 21px 'Inter'", "#990000");
	this.text.lineHeight = 32;
	this.text.lineWidth = 158;
	this.text.parent = this;
	this.text.setTransform(-78.95,-15.15);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-80.9,-17.1,161.9,34.3);


(lib.Tween102 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("You rushed through the game, wanting to get through the game as fast as you can. Due to the high speed, you messed up several times, resulting your skin to burn, feeling like your blood vessels are about to bust.", "normal 400 18px 'Inter'");
	this.text.lineHeight = 28;
	this.text.lineWidth = 458;
	this.text.parent = this;
	this.text.setTransform(-229.1,-68.35);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-231.1,-70.3,462.2,140.7);


(lib.Tween101 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("You rushed through the game, wanting to get through the game as fast as you can. Due to the high speed, you messed up several times, resulting your skin to burn, feeling like your blood vessels are about to bust.", "normal 400 18px 'Inter'");
	this.text.lineHeight = 28;
	this.text.lineWidth = 458;
	this.text.parent = this;
	this.text.setTransform(-229.1,-68.35);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-231.1,-70.3,462.2,140.7);


(lib.Tween100 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("You rushed through the game, wanting to get through the game as fast as you can. ", "normal 400 18px 'Inter'");
	this.text.lineHeight = 28;
	this.text.lineWidth = 458;
	this.text.parent = this;
	this.text.setTransform(-229.1,-54.5);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-231.1,-56.5,462.2,113);


(lib.Tween99 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("You rushed through the game, wanting to get through the game as fast as you can. ", "normal 400 18px 'Inter'");
	this.text.lineHeight = 28;
	this.text.lineWidth = 458;
	this.text.parent = this;
	this.text.setTransform(-229.1,-54.5);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-231.1,-56.5,462.2,113);


(lib.Tween98 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("+ Injury", "normal 700 21px 'Inter'", "#DB4C4C");
	this.text.lineHeight = 32;
	this.text.lineWidth = 82;
	this.text.parent = this;
	this.text.setTransform(-40.85,-15.15);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-42.8,-17.1,85.69999999999999,34.3);


(lib.Tween97 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("+ Injury", "normal 700 21px 'Inter'", "#DB4C4C");
	this.text.lineHeight = 32;
	this.text.lineWidth = 82;
	this.text.parent = this;
	this.text.setTransform(-40.85,-15.15);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-42.8,-17.1,85.69999999999999,34.3);


(lib.Tween96 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("EgniASeQhkAAAAhLIAA8JQAAhLBkAAMBQpAAAIAAdUQAABLhkAAgAeDwOQgYgYAAgjQAAgjAYgZQAZgYAjAAQAjAAAYAYQAZAZAAAjQAAAjgZAYQgYAZgjAAQgjAAgZgZgAZLwOQgZgYAAgjQAAgjAZgZQAYgYAjAAQAjAAAZAYQAYAZAAAjQAAAjgYAYQgZAZgjAAQgjAAgYgZgAUQwOQgZgYAAgjQAAgjAZgZQAYgYAjAAQAjAAAZAYQAYAZAAAjQAAAjgYAYQgZAZgjAAQgjAAgYgZg");
	this.shape.setTransform(0.025,14.525);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#818181").s().p("A4VFfIAApFQAAh4CHAAMAscAAAQCIAAAAB4IAAJFgANTgjQgZAYAAAjQAAAiAZAZQAYAZAjgBQAjABAYgZQAZgZAAgiQAAgjgZgYQgYgYgjAAQgjAAgYAYgAIagjQgZAYAAAjQAAAiAZAZQAYAZAkgBQAiABAZgZQAZgZgBgiQABgjgZgYQgZgYgiAAQgkAAgYAYgADfgjQgZAYAAAjQAAAiAZAZQAYAZAkgBQAiABAZgZQAZgZgBgiQABgjgZgYQgZgYgiAAQgkAAgYAYg");
	this.shape_1.setTransform(107.3,-97.65);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-263,-132.7,526.1,265.5);


(lib.Tween95 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("EgniASeQhkAAAAhLIAA8JQAAhLBkAAMBQpAAAIAAdUQAABLhkAAgAeDwOQgYgYAAgjQAAgjAYgZQAZgYAjAAQAjAAAYAYQAZAZAAAjQAAAjgZAYQgYAZgjAAQgjAAgZgZgAZLwOQgZgYAAgjQAAgjAZgZQAYgYAjAAQAjAAAZAYQAYAZAAAjQAAAjgYAYQgZAZgjAAQgjAAgYgZgAUQwOQgZgYAAgjQAAgjAZgZQAYgYAjAAQAjAAAZAYQAYAZAAAjQAAAjgYAYQgZAZgjAAQgjAAgYgZg");
	this.shape.setTransform(0.025,14.525);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#818181").s().p("A4VFfIAApFQAAh4CHAAMAscAAAQCIAAAAB4IAAJFgANTgjQgZAYAAAjQAAAiAZAZQAYAZAjgBQAjABAYgZQAZgZAAgiQAAgjgZgYQgYgYgjAAQgjAAgYAYgAIagjQgZAYAAAjQAAAiAZAZQAYAZAkgBQAiABAZgZQAZgZgBgiQABgjgZgYQgZgYgiAAQgkAAgYAYgADfgjQgZAYAAAjQAAAiAZAZQAYAZAkgBQAiABAZgZQAZgZgBgiQABgjgZgYQgZgYgiAAQgkAAgYAYg");
	this.shape_1.setTransform(107.3,-97.65);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-263,-132.7,526.1,265.5);


(lib.Tween94 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("You managed to get through the wires in the first one hour but as you sped up a little as you are reaching the end of the ending point. The increase in speed result you to get zapped a few times, causing you to paralyze a few seconds.", "normal 400 18px 'Inter'");
	this.text.lineHeight = 28;
	this.text.lineWidth = 458;
	this.text.parent = this;
	this.text.setTransform(-229.1,-68.35);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-231.1,-70.3,462.2,140.7);


(lib.Tween93 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("You managed to get through the wires in the first one hour but as you sped up a little as you are reaching the end of the ending point. The increase in speed result you to get zapped a few times, causing you to paralyze a few seconds.", "normal 400 18px 'Inter'");
	this.text.lineHeight = 28;
	this.text.lineWidth = 458;
	this.text.parent = this;
	this.text.setTransform(-229.1,-68.35);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-231.1,-70.3,462.2,140.7);


(lib.Tween92 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("You managed to get through the wires in the first one hour but as you sped up a little as you are reaching the end of the ending point. ", "normal 400 18px 'Inter'");
	this.text.lineHeight = 28;
	this.text.lineWidth = 458;
	this.text.parent = this;
	this.text.setTransform(-229.1,-54.5);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-231.1,-56.5,462.2,113);


(lib.Tween91 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("You managed to get through the wires in the first one hour but as you sped up a little as you are reaching the end of the ending point. ", "normal 400 18px 'Inter'");
	this.text.lineHeight = 28;
	this.text.lineWidth = 458;
	this.text.parent = this;
	this.text.setTransform(-229.1,-54.5);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-231.1,-56.5,462.2,113);


(lib.Tween88 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("+ Survival", "normal 700 21px 'Inter'", "#00D26C");
	this.text.lineHeight = 32;
	this.text.lineWidth = 117;
	this.text.parent = this;
	this.text.setTransform(-58.25,-15.15);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-60.2,-17.1,120.5,34.3);


(lib.Tween87 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("+ Survival", "normal 700 21px 'Inter'", "#00D26C");
	this.text.lineHeight = 32;
	this.text.lineWidth = 117;
	this.text.parent = this;
	this.text.setTransform(-58.25,-15.15);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-60.2,-17.1,120.5,34.3);


(lib.Tween86 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("You have succeed in completing the game despite the fact that you took two hours to complete the game. You are still surviving and ready to tackle the next game.", "normal 400 18px 'Inter'");
	this.text.lineHeight = 28;
	this.text.lineWidth = 458;
	this.text.parent = this;
	this.text.setTransform(-229.1,-54.5);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-231.1,-56.5,462.2,113);


(lib.Tween85 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("You have succeed in completing the game despite the fact that you took two hours to complete the game. You are still surviving and ready to tackle the next game.", "normal 400 18px 'Inter'");
	this.text.lineHeight = 28;
	this.text.lineWidth = 458;
	this.text.parent = this;
	this.text.setTransform(-229.1,-54.5);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-231.1,-56.5,462.2,113);


(lib.Tween82 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("You have succeed in completing the game despite the fact that you took two hours to complete the game.", "normal 400 18px 'Inter'");
	this.text.lineHeight = 28;
	this.text.lineWidth = 458;
	this.text.parent = this;
	this.text.setTransform(-229.1,-54.5);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-231.1,-56.5,462.2,113);


(lib.Tween81 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("You have succeed in completing the game despite the fact that you took two hours to complete the game.", "normal 400 18px 'Inter'");
	this.text.lineHeight = 28;
	this.text.lineWidth = 458;
	this.text.parent = this;
	this.text.setTransform(-229.1,-54.5);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-231.1,-56.5,462.2,113);


(lib.Tween80 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("EgniAQSQhkAAAAg/IAA33QAAhABkAAMBQpAAAIAAY3QAAA/hkAAgAeDuCQgYgZAAgiQAAgkAYgYQAZgYAjAAQAjAAAYAYQAZAYAAAkQAAAigZAZQgYAZgjgBQgjABgZgZgAZLuCQgZgZAAgiQAAgkAZgYQAYgYAjAAQAjAAAZAYQAYAYAAAkQAAAigYAZQgZAZgjgBQgjABgYgZgAUQuCQgZgZAAgiQAAgkAZgYQAYgYAjAAQAjAAAZAYQAYAYAAAkQAAAigYAZQgZAZgjgBQgjABgYgZg");
	this.shape.setTransform(0.025,14.55);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#818181").s().p("A4VFoIAApXQAAh4CHAAMAscAAAQCIAAAAB4IAAJXgANTgsQgZAYAAAjQAAAiAZAZQAYAZAjgBQAjABAYgZQAZgZAAgiQAAgjgZgYQgYgYgjAAQgjAAgYAYgAIagsQgZAYAAAjQAAAiAZAZQAYAZAkgBQAiABAZgZQAZgZgBgiQABgjgZgYQgZgYgiAAQgkAAgYAYgADfgsQgZAYAAAjQAAAiAZAZQAYAZAkgBQAiABAZgZQAZgZgBgiQABgjgZgYQgZgYgiAAQgkAAgYAYg");
	this.shape_1.setTransform(107.3,-82.75);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-263,-118.7,526.1,237.5);


(lib.Tween79 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("EgniAQSQhkAAAAg/IAA33QAAhABkAAMBQpAAAIAAY3QAAA/hkAAgAeDuCQgYgZAAgiQAAgkAYgYQAZgYAjAAQAjAAAYAYQAZAYAAAkQAAAigZAZQgYAZgjgBQgjABgZgZgAZLuCQgZgZAAgiQAAgkAZgYQAYgYAjAAQAjAAAZAYQAYAYAAAkQAAAigYAZQgZAZgjgBQgjABgYgZgAUQuCQgZgZAAgiQAAgkAZgYQAYgYAjAAQAjAAAZAYQAYAYAAAkQAAAigYAZQgZAZgjgBQgjABgYgZg");
	this.shape.setTransform(0.025,14.55);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#818181").s().p("A4VFoIAApXQAAh4CHAAMAscAAAQCIAAAAB4IAAJXgANTgsQgZAYAAAjQAAAiAZAZQAYAZAjgBQAjABAYgZQAZgZAAgiQAAgjgZgYQgYgYgjAAQgjAAgYAYgAIagsQgZAYAAAjQAAAiAZAZQAYAZAkgBQAiABAZgZQAZgZgBgiQABgjgZgYQgZgYgiAAQgkAAgYAYgADfgsQgZAYAAAjQAAAiAZAZQAYAZAkgBQAiABAZgZQAZgZgBgiQABgjgZgYQgZgYgiAAQgkAAgYAYg");
	this.shape_1.setTransform(107.3,-82.75);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-263,-118.7,526.1,237.5);


(lib.Tween62 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("I should...", "normal 400 20px 'Inter'");
	this.text.lineHeight = 31;
	this.text.lineWidth = 396;
	this.text.parent = this;
	this.text.setTransform(-198.05,-14.3);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-200,-16.3,400.1,32.6);


(lib.Tween61 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("I should...", "normal 400 20px 'Inter'");
	this.text.lineHeight = 31;
	this.text.lineWidth = 396;
	this.text.parent = this;
	this.text.setTransform(-198.05,-14.3);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-200,-16.3,400.1,32.6);


(lib.Tween60 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("Hmm.... Lightman mentioned that I should do it carefully, but I felt there is more to succeed this game...", "normal 400 20px 'Inter'");
	this.text.lineHeight = 31;
	this.text.lineWidth = 396;
	this.text.parent = this;
	this.text.setTransform(-198.05,-44.9);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-200,-46.9,400.1,93.8);


(lib.Tween59 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("Hmm.... Lightman mentioned that I should do it carefully, but I felt there is more to succeed this game...", "normal 400 20px 'Inter'");
	this.text.lineHeight = 31;
	this.text.lineWidth = 396;
	this.text.parent = this;
	this.text.setTransform(-198.05,-44.9);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-200,-46.9,400.1,93.8);


(lib.Tween52 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("You find yourself in a room which you see a huge metal sphere in the middle. You will have to take the metal handle bar and get through the starting point to the end without the touching the wire.", "normal 400 20px 'Inter'");
	this.text.lineHeight = 31;
	this.text.lineWidth = 452;
	this.text.parent = this;
	this.text.setTransform(-226.05,-100);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-228,-102,456.1,204.1);


(lib.Tween42 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.YouFemalepngcopy();
	this.instance.setTransform(-164.5,-177.7,0.8658,0.8775);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-164.5,-177.7,329,355.4);


(lib.Tween40 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("Wait...", "normal 400 20px 'Inter'");
	this.text.lineHeight = 31;
	this.text.lineWidth = 396;
	this.text.parent = this;
	this.text.setTransform(-198.05,-14.3);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-200,-16.3,400.1,32.6);


(lib.Tween38 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.YouMalepngcopy();
	this.instance.setTransform(-164.5,-173.65,0.8658,0.8641);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-164.5,-173.6,329,347.29999999999995);


(lib.Tween23 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("You woke up, finding yourself in a dark room with a dim light. You slowly get up and discover a mirror. You look into your reflection in the mirror. What do you look like?", "normal 400 20px 'Inter'");
	this.text.lineHeight = 31;
	this.text.lineWidth = 452;
	this.text.parent = this;
	this.text.setTransform(-226.05,-100);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-228,-102,456.1,204.1);


(lib.Tween22 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("You woke up, finding yourself in a dark room with a dim light. You slowly get up and discover a mirror. You look into your reflection in the mirror. What do you look like?", "normal 400 20px 'Inter'");
	this.text.lineHeight = 31;
	this.text.lineWidth = 452;
	this.text.parent = this;
	this.text.setTransform(-226.05,-100);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-228,-102,456.1,204.1);


(lib.Tween21 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("You woke up, finding yourself in a dark room with a dim light. You slowly get up and discover a mirror. You look into your reflection in the mirror.", "normal 400 20px 'Inter'");
	this.text.lineHeight = 31;
	this.text.lineWidth = 452;
	this.text.parent = this;
	this.text.setTransform(-226.05,-100);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-228,-102,456.1,204.1);


(lib.Tween20 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("You woke up, finding yourself in a dark room with a dim light. You slowly get up and discover a mirror. You look into your reflection in the mirror.", "normal 400 20px 'Inter'");
	this.text.lineHeight = 31;
	this.text.lineWidth = 452;
	this.text.parent = this;
	this.text.setTransform(-226.05,-100);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-228,-102,456.1,204.1);


(lib.Tween13 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("You woke up, finding yourself in a dark room with a dim light. You slowly get up and discover a mirror.", "normal 400 20px 'Inter'");
	this.text.lineHeight = 31;
	this.text.lineWidth = 452;
	this.text.parent = this;
	this.text.setTransform(-226.05,-100);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-228,-102,456.1,204.1);


(lib.Tween10 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("You woke up, finding yourself in a dark room with a dim light.", "normal 400 20px 'Inter'");
	this.text.lineHeight = 31;
	this.text.lineWidth = 452;
	this.text.parent = this;
	this.text.setTransform(-226.05,-100);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-228,-102,456.1,204.1);


(lib.Tween9 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("Getting Away With Murder", "normal 400 24px 'Playfair Display'", "#FFFFFF");
	this.text.lineHeight = 36;
	this.text.lineWidth = 290;
	this.text.parent = this;
	this.text.setTransform(-145.15,-20.15);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-147.1,-22.1,294.29999999999995,44.3);


(lib.Tween8 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("You woke up, finding yourself in a dark room with a dim light.", "normal 400 20px 'Inter'");
	this.text.lineHeight = 31;
	this.text.lineWidth = 452;
	this.text.parent = this;
	this.text.setTransform(-226.05,-100);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-228,-102,456.1,204.1);


(lib.mc_scene_3_3_male = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("Jump across the soft cushions", "normal 500 18px 'Inter'");
	this.text.lineHeight = 28;
	this.text.lineWidth = 368;
	this.text.parent = this;
	this.text.setTransform(-182.55,-9.65);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#CCCCCC").ss(1.5,1,1).p("A96jqMA72AAAQBkAAAABkIAAEOQAABkhkAAMg72AAAQhkAAAAhkIAAkOQAAhkBkAAg");

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F3EFEF").s().p("A97DrQhkAAAAhjIAAkOQAAhlBkABMA72AAAQBkgBAABlIAAEOQAABjhkAAg");

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape},{t:this.text}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.mc_scene_3_3_male, new cjs.Rectangle(-202.5,-24.5,405.1,49.1), null);


(lib.mc_scene_3_3_female = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("Jump across the soft cushions", "normal 500 18px 'Inter'");
	this.text.lineHeight = 28;
	this.text.lineWidth = 368;
	this.text.parent = this;
	this.text.setTransform(-182.55,-9.65);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#CCCCCC").ss(1.5,1,1).p("A96jqMA72AAAQBkAAAABkIAAEOQAABkhkAAMg72AAAQhkAAAAhkIAAkOQAAhkBkAAg");

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F3EFEF").s().p("A97DrQhkAAAAhjIAAkOQAAhlBkABMA72AAAQBkgBAABlIAAEOQAABjhkAAg");

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape},{t:this.text}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.mc_scene_3_3_female, new cjs.Rectangle(-202.5,-24.5,405.1,49.1), null);


(lib.mc_scene_3_2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("Jump across the couches", "normal 500 18px 'Inter'");
	this.text.lineHeight = 28;
	this.text.lineWidth = 368;
	this.text.parent = this;
	this.text.setTransform(-182.55,-9.65);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#CCCCCC").ss(1.5,1,1).p("A96jqMA72AAAQBkAAAABkIAAEOQAABkhkAAMg72AAAQhkAAAAhkIAAkOQAAhkBkAAg");

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F3EFEF").s().p("A97DrQhkAAAAhjIAAkOQAAhlBkABMA72AAAQBkgBAABlIAAEOQAABjhkAAg");

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape},{t:this.text}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.mc_scene_3_2, new cjs.Rectangle(-202.5,-24.5,405.1,49.1), null);


(lib.mc_scene_3_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("Jump across the sturdy tools", "normal 500 18px 'Inter'");
	this.text.lineHeight = 28;
	this.text.lineWidth = 318;
	this.text.parent = this;
	this.text.setTransform(-182.55,-9.65);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#CCCCCC").ss(1.5,1,1).p("A96jqMA72AAAQBkAAAABkIAAEOQAABkhkAAMg72AAAQhkAAAAhkIAAkOQAAhkBkAAg");

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F3EFEF").s().p("A97DrQhkAAAAhjIAAkOQAAhlBkABMA72AAAQBkgBAABlIAAEOQAABjhkAAg");

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape},{t:this.text}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.mc_scene_3_1, new cjs.Rectangle(-202.5,-24.5,405.1,49.1), null);


(lib.mc_scene_2_3_male = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("Observe structure and test the steps", "normal 500 18px 'Inter'");
	this.text.lineHeight = 28;
	this.text.lineWidth = 318;
	this.text.parent = this;
	this.text.setTransform(-182.55,-9.65);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#CCCCCC").ss(1.5,1,1).p("A97jrMA73AAAQBkAAAABkIAAEPQAABkhkAAMg73AAAQhkAAAAhkIAAkPQAAhkBkAAg");

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F3EFEF").s().p("A96DsQhlAAABhkIAAkPQgBhkBlAAMA71AAAQBlAAgBBkIAAEPQABBkhlAAg");

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape},{t:this.text}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.mc_scene_2_3_male, new cjs.Rectangle(-202.5,-24.5,405.1,49.1), null);


(lib.mc_scene_2_2_male = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("Avoid and jump to retrieve the piece", "normal 500 18px 'Inter'");
	this.text.lineHeight = 28;
	this.text.lineWidth = 318;
	this.text.parent = this;
	this.text.setTransform(-182.55,-9.65);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#CCCCCC").ss(1.5,1,1).p("A97jrMA73AAAQBkAAAABkIAAEPQAABkhkAAMg73AAAQhkAAAAhkIAAkPQAAhkBkAAg");

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F3EFEF").s().p("A96DsQhlAAABhkIAAkPQgBhkBlAAMA71AAAQBlAAgBBkIAAEPQABBkhlAAg");

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape},{t:this.text}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.mc_scene_2_2_male, new cjs.Rectangle(-202.5,-24.5,405.1,49.1), null);


(lib.mc_scene_2_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("Climb the jungle gym recklessly", "normal 500 18px 'Inter'");
	this.text.lineHeight = 28;
	this.text.lineWidth = 318;
	this.text.parent = this;
	this.text.setTransform(-182.55,-9.65);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#CCCCCC").ss(1.5,1,1).p("A96jqMA72AAAQBkAAAABkIAAEOQAABkhkAAMg72AAAQhkAAAAhkIAAkOQAAhkBkAAg");

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F3EFEF").s().p("A97DrQhkAAAAhjIAAkOQAAhlBkABMA72AAAQBkgBAABlIAAEOQAABjhkAAg");

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape},{t:this.text}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.mc_scene_2_1, new cjs.Rectangle(-202.5,-24.5,405.1,49.1), null);


(lib.mc_scene_1_3 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("Rush quickly through the game", "normal 500 18px 'Inter'");
	this.text.lineHeight = 28;
	this.text.lineWidth = 382;
	this.text.parent = this;
	this.text.setTransform(-182.55,-10.1);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#CCCCCC").ss(1.5,1,1).p("A96jqMA72AAAQBkAAAABkIAAEOQAABkhkAAMg72AAAQhkAAAAhkIAAkOQAAhkBkAAg");

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F3EFEF").s().p("A97DrQhkAAAAhjIAAkOQAAhlBkABMA72AAAQBkgBAABlIAAEOQAABjhkAAg");

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape},{t:this.text}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.mc_scene_1_3, new cjs.Rectangle(-202.5,-24.5,405.1,49.1), null);


(lib.mc_scene_1_2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("Speed up near the ending point", "normal 500 18px 'Inter'");
	this.text.lineHeight = 28;
	this.text.lineWidth = 315;
	this.text.parent = this;
	this.text.setTransform(-182.55,-9.65);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#CCCCCC").ss(1.5,1,1).p("A96jqMA72AAAQBkAAAABkIAAEOQAABkhkAAMg72AAAQhkAAAAhkIAAkOQAAhkBkAAg");

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F3EFEF").s().p("A97DrQhkAAAAhjIAAkOQAAhlBkABMA72AAAQBkgBAABlIAAEOQAABjhkAAg");

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape},{t:this.text}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.mc_scene_1_2, new cjs.Rectangle(-202.5,-24.5,405.1,49.1), null);


(lib.mc_scene_1_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("Take as much time as possible", "normal 500 18px 'Inter'");
	this.text.lineHeight = 28;
	this.text.lineWidth = 268;
	this.text.parent = this;
	this.text.setTransform(-182.55,-9.65);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#CCCCCC").ss(1.5,1,1).p("A96jqMA72AAAQBkAAAABkIAAEOQAABkhkAAMg72AAAQhkAAAAhkIAAkOQAAhkBkAAg");

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F3EFEF").s().p("A97DrQhkAAAAhjIAAkOQAAhlBkABMA72AAAQBkgBAABlIAAEOQAABjhkAAg");

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape},{t:this.text}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.mc_scene_1_1, new cjs.Rectangle(-202.5,-24.5,405.1,49.1), null);


(lib.mc_male = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.YouMale();
	this.instance.setTransform(-162.5,-171.9,0.8553,0.8552);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.mc_male, new cjs.Rectangle(-162.5,-171.9,325,343.8), null);


(lib.mc_lightman = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.Group18();
	this.instance.setTransform(-164.5,-161.7,0.8658,0.8556);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.mc_lightman, new cjs.Rectangle(-164.5,-161.7,329,323.4), null);


(lib.mc_female = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.YouFemale();
	this.instance.setTransform(-162.5,-173.2,0.8553,0.8553);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.mc_female, new cjs.Rectangle(-162.5,-173.2,325,346.4), null);


(lib.gp_text = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("THE FINAL TRIAL", "normal 700 48px 'Playfair Display'", "#FFFFFF");
	this.text.lineHeight = 70;
	this.text.lineWidth = 422;
	this.text.parent = this;
	this.text.setTransform(-210.85,-33.8);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-212.8,-35.8,425.70000000000005,71.6);


(lib.gp_risk = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("ENTER AT YOUR OWN RISK", "normal 400 18px 'Inter'", "#FFFFFF");
	this.text.lineHeight = 28;
	this.text.lineWidth = 262;
	this.text.parent = this;
	this.text.setTransform(-131,-12.85);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-133,-14.8,266.1,29.700000000000003);


(lib.gp_gender_text = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("Choose Your Own Character", "normal 400 32px 'Playfair Display'", "#FFFFFF");
	this.text.lineHeight = 47;
	this.text.lineWidth = 418;
	this.text.parent = this;
	this.text.setTransform(-209.2,-22.4);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-211.2,-24.4,422.4,48.8);


(lib.escape_text = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("Step into the adventure and uncover your fate in the Lightman’s deadly trial. Are you ready to face it?", "normal 400 18px 'Inter'", "#FFFFFF");
	this.text.lineHeight = 28;
	this.text.lineWidth = 485;
	this.text.parent = this;
	this.text.setTransform(-242.5,-40.6);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-244.5,-42.6,489.1,57.5);


(lib.dialog_box = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("EgniAXhQhkAAAAhjMAAAglNQAAhjBkAAMBQpAAAMAAAAmwQAABjhkAAgAeG1QQgZgZAAgjQAAgjAZgYQAYgZAjAAQAjAAAZAZQAYAYAAAjQAAAjgYAZQgZAYgjAAQgjAAgYgYgAZN1QQgYgZAAgjQAAgjAYgYQAZgZAjAAQAjAAAYAZQAZAYAAAjQAAAjgZAZQgYAYgjAAQgjAAgZgYgAUS1QQgYgZAAgjQAAgjAYgYQAZgZAjAAQAjAAAYAZQAZAYAAAjQAAAjgZAZQgYAYgjAAQgjAAgZgYg");
	this.shape.setTransform(-0.125,14.55);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#818181").s().p("A4VFoIAApXQAAh4CHAAMAscAAAQCIAAAAB4IAAJXgANTgsQgZAYAAAjQAAAiAZAZQAYAZAjgBQAjABAYgZQAZgZAAgiQAAgjgZgYQgYgYgjAAQgjAAgYAYgAIagsQgZAYAAAjQAAAiAZAZQAYAZAkgBQAiABAZgZQAZgZgBgiQABgjgZgYQgZgYgiAAQgkAAgYAYgADfgsQgZAYAAAjQAAAiAZAZQAYAZAkgBQAiABAZgZQAZgZgBgiQABgjgZgYQgZgYgiAAQgkAAgYAYg");
	this.shape_1.setTransform(107.4,-129);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-263.2,-165,526.4,330.1);


(lib.btn_trial_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("THE FINAL TRIAL", "normal 400 71px 'Playfair Display'", "#FFFFFF");
	this.text.lineHeight = 101;
	this.text.lineWidth = 595;
	this.text.parent = this;
	this.text.setTransform(-291.05,-56.2);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text);
	}

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("rgba(255,255,255,0)").ss(2,1,1).p("EgzQgI5MBmhAAAIAARzMhmhAAAg");
	this.shape.setTransform(-0.025,1.175);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("rgba(0,0,0,0.047)").s().p("EgzQAI6IAAxzMBmhAAAIAARzg");
	this.shape_1.setTransform(-0.025,1.175);

	this.instance = new lib.CachedBmp_220();
	this.instance.setTransform(-329.1,-56.85,0.5,0.5);

	this.instance_1 = new lib.CachedBmp_219();
	this.instance_1.setTransform(-293.55,18.55,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape},{t:this.text}]}).to({state:[{t:this.instance_1},{t:this.instance},{t:this.text}]},1).to({state:[{t:this.shape_1},{t:this.shape},{t:this.text}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-329.1,-58.2,658.2,117.4);


(lib.btn_start_trial = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("START THE FINAL TRIAL", "normal 400 18px 'Inter'", "#FFFFFF");
	this.text.lineHeight = 28;
	this.text.lineWidth = 212;
	this.text.parent = this;
	this.text.setTransform(-108.75,-14.6);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AxwCVIAAkpMAjhAAAIAAEpg");
	this.shape.setTransform(0,1.775);

	this.instance = new lib.CachedBmp_216();
	this.instance.setTransform(-110.95,12.9,0.5,0.5);

	this.instance_1 = new lib.CachedBmp_218();
	this.instance_1.setTransform(-113.65,-13.1,0.5,0.5);

	this.instance_2 = new lib.CachedBmp_214();
	this.instance_2.setTransform(-112.45,13.15,0.5,0.5);

	this.instance_3 = new lib.CachedBmp_217();
	this.instance_3.setTransform(-112.45,13.15,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape},{t:this.text}]}).to({state:[{t:this.instance_2},{t:this.instance_1},{t:this.text},{t:this.instance}]},1).to({state:[{t:this.instance_3},{t:this.instance_1},{t:this.text}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-113.6,-16.6,227.5,33.5);


(lib.btn_sound = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.sound();
	this.instance.setTransform(-17.4,-17,0.2734,0.2734);

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("rgba(255,255,255,0)").ss(2.5,1,1).p("AlHlHIKPAAIAAKPIqPAAg");
	this.shape.setTransform(0.0067,0.0203,0.8378,0.8378);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("rgba(0,0,0,0.098)").s().p("AlHFIIAAqPIKPAAIAAKPg");
	this.shape_1.setTransform(0.0067,0.0203,0.8378,0.8378);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape},{t:this.instance}]}).to({state:[{t:this.shape_1},{t:this.shape},{t:this.instance}]},1).to({state:[{t:this.shape_1},{t:this.shape},{t:this.instance}]},1).to({state:[]},1).wait(1));

	// Layer_2
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FF0000").s().p("AjvDwIAAnfIHfAAIAAHfg");
	this.shape_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.shape_2).wait(3).to({_off:false},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-28.7,-28.7,57.5,57.5);


(lib.btn_replay = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.replay();
	this.instance.setTransform(-23.4,-22.2,0.3515,0.3515);

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("rgba(204,204,204,0)").ss(1.5,1,1,3,true).p("AkUkUIIpAAIAAIpIopAAg");
	this.shape.setTransform(0.025,0.025);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AkUEVIAAopIIpAAIAAIpg");
	this.shape_1.setTransform(0.025,0.025);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-28.6,-28.6,57.3,57.3);


(lib.btn_off = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.CachedBmp_213();
	this.instance.setTransform(-16.2,-12.05,0.5,0.5);

	this.instance_1 = new lib.sound();
	this.instance_1.setTransform(-18.1,-17.5,0.2734,0.2734);

	this.instance_2 = new lib.CachedBmp_212();
	this.instance_2.setTransform(-28.75,-28.7,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).to({state:[{t:this.instance_2},{t:this.instance_1},{t:this.instance}]},1).to({state:[{t:this.instance_2},{t:this.instance_1},{t:this.instance}]},1).to({state:[]},1).wait(1));

	// Layer_2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF0000").s().p("AjvDwIAAnfIHfAAIAAHfg");
	this.shape._off = true;

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(3).to({_off:false},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-28.7,-28.7,57.5,57.5);


(lib.btn_nav = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.nav_bar();
	this.instance.setTransform(-18.5,-19.9,0.2812,0.2812);

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("rgba(255,255,255,0)").ss(1,1,1).p("AjWjWIGtAAIAAGtImtAAg");
	this.shape.setTransform(-0.0055,0,1.1136,1);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AjWDXIAAmtIGtAAIAAGtg");
	this.shape_1.setTransform(-0.0055,0,1.1136,1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-24.9,-22.5,49.9,45);


(lib.btn_logout = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.backpngcopy();
	this.instance.setTransform(-21.8,-20.65,0.3125,0.3125);

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("rgba(204,204,204,0)").ss(1.5,1,1,3,true).p("AkfkfII/AAIAAI/Io/AAg");

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("rgba(0,0,0,0.098)").s().p("AkfEgIAAo/II/AAIAAI/g");

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-29.8,-29.8,59.6,59.6);


(lib.btn_log_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("INCIDENT'S LOG", "normal 400 71px 'Playfair Display'", "#FFFFFF");
	this.text.lineHeight = 101;
	this.text.lineWidth = 566;
	this.text.parent = this;
	this.text.setTransform(-275.05,-49.7);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text);
	}

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("rgba(255,255,255,0)").ss(2,1,1).p("EgvMgG7MBeZAAAIAAN3MheZAAAg");
	this.shape.setTransform(-0.025,7.25);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("rgba(0,0,0,0.047)").s().p("EgvMAG9IAAt4MBeZAAAIAAN4g");
	this.shape_1.setTransform(-0.025,7.25);

	this.instance = new lib.CachedBmp_207();
	this.instance.setTransform(-303.1,-38.2,0.5,0.5);

	this.instance_1 = new lib.CachedBmp_206();
	this.instance_1.setTransform(-274.55,26.05,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape},{t:this.text}]}).to({state:[{t:this.instance_1},{t:this.instance},{t:this.text}]},1).to({state:[{t:this.shape_1},{t:this.shape},{t:this.text}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-303.1,-51.7,606.2,104.5);


(lib.btn_home = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("HOME", "normal 400 71px 'Playfair Display'", "#FFFFFF");
	this.text.lineHeight = 101;
	this.text.lineWidth = 220;
	this.text.parent = this;
	this.text.setTransform(-110.15,-49.7);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-112.1,-51.7,224.3,103.4);


(lib.btn_forward = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.forward();
	this.instance.setTransform(-14,-15.8,0.0586,0.0586);

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("rgba(255,255,255,0)").ss(1,1,1).p("AjDikIGHAAIAAFJImHAAg");
	this.shape.setTransform(0.025,0);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("rgba(255,255,255,0.098)").s().p("AjDClIAAlJIGHAAIAAFJg");
	this.shape_1.setTransform(0.025,0);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape},{t:this.instance}]}).to({state:[{t:this.shape_1},{t:this.shape},{t:this.instance}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-20.6,-17.5,41.3,35);


(lib.btn_files_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("PLAYERS' FILES", "normal 400 71px 'Playfair Display'", "#FFFFFF");
	this.text.lineHeight = 101;
	this.text.lineWidth = 588;
	this.text.alpha = 0.98823529;
	this.text.parent = this;
	this.text.setTransform(-282.05,-52.15);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text);
	}

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("rgba(255,255,255,0)").ss(2,1,1).p("EgtygH9MBblAAAIAAP7MhblAAAg");
	this.shape.setTransform(-15.025,3.15);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("rgba(0,0,0,0.047)").s().p("EgtyAH+IAAv7MBblAAAIAAP7g");
	this.shape_1.setTransform(-15.025,3.15);

	this.instance = new lib.CachedBmp_203();
	this.instance.setTransform(-309.1,-48.85,0.5,0.5);

	this.instance_1 = new lib.CachedBmp_202();
	this.instance_1.setTransform(-285.05,22.5,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape},{t:this.text}]}).to({state:[{t:this.instance_1},{t:this.instance},{t:this.text}]},1).to({state:[{t:this.shape_1},{t:this.shape},{t:this.text}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-309.1,-54.1,617.2,109.30000000000001);


(lib.btn_diary_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("AUTHOR'S DIARY", "normal 400 71px 'Playfair Display'", "#FFFFFF");
	this.text.lineHeight = 101;
	this.text.lineWidth = 574;
	this.text.parent = this;
	this.text.setTransform(-286.1,-57.5);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text);
	}

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("rgba(255,255,255,0)").ss(2,1,1).p("Egv5gJSMBfzAAAIAASlMhfzAAAg");
	this.shape.setTransform(-0.025,0);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("rgba(0,0,0,0.047)").s().p("Egv5AJTIAAylMBfzAAAIAASlg");
	this.shape_1.setTransform(-0.025,0);

	this.instance = new lib.CachedBmp_201();
	this.instance.setTransform(-307.6,-60.5,0.5,0.5);

	this.instance_1 = new lib.CachedBmp_200();
	this.instance_1.setTransform(-289.05,16.55,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape},{t:this.text}]}).to({state:[{t:this.instance_1},{t:this.instance},{t:this.text}]},1).to({state:[{t:this.shape_1},{t:this.shape},{t:this.text}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-307.6,-60.5,615.2,121);


(lib.Tween177 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("You barely survive due to a significant amount of blood lost. However, your consciousness pulls you back from the edge of darkness.", "normal 400 24px 'Inter'");
	this.text.lineHeight = 36;
	this.text.lineWidth = 452;
	this.text.parent = this;
	this.text.setTransform(-226.05,-71.7);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.instance = new lib.Tween173("synched",0);
	this.instance.alpha = 0;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance},{t:this.text}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-228,-73.7,456.1,147.4);


(lib.Tween133 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.Tween132("synched",0);

	this.instance_1 = new lib.Tween81("synched",0);
	this.instance_1.alpha = 0;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-231.1,-56.5,462.2,113);


(lib.mc_sound = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {label_on:0,label_off:1};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(2));

	// buttons
	this.btn_on = new lib.btn_sound();
	this.btn_on.name = "btn_on";
	new cjs.ButtonHelper(this.btn_on, 0, 1, 2, false, new lib.btn_sound(), 3);

	this.btn_off = new lib.btn_off();
	this.btn_off.name = "btn_off";
	new cjs.ButtonHelper(this.btn_off, 0, 1, 2, false, new lib.btn_off(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.btn_on}]}).to({state:[{t:this.btn_off}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-28.7,-28.7,57.5,57.5);


(lib.btn_scene_3_3_female = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("Jump across the soft cushions", "normal 500 18px 'Inter'");
	this.text.lineHeight = 28;
	this.text.lineWidth = 368;
	this.text.parent = this;
	this.text.setTransform(-182.55,-9.65);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#CCCCCC").ss(1.5,1,1).p("A96jqMA72AAAQBkAAAABkIAAEOQAABkhkAAMg72AAAQhkAAAAhkIAAkOQAAhkBkAAg");

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F3EFEF").s().p("A97DrQhkAAAAhjIAAkOQAAhlBkABMA72AAAQBkgBAABlIAAEOQAABjhkAAg");

	this.instance = new lib.mc_scene_3_3_female();
	this.instance.alpha = 0.5;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape},{t:this.text}]}).to({state:[{t:this.instance}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-202.5,-24.5,405.1,49.1);


(lib.btn_scene_3_3 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("Jump across the soft cushions", "normal 500 18px 'Inter'");
	this.text.lineHeight = 28;
	this.text.lineWidth = 368;
	this.text.parent = this;
	this.text.setTransform(-182.55,-9.65);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#CCCCCC").ss(1.5,1,1).p("A96jqMA72AAAQBkAAAABkIAAEOQAABkhkAAMg72AAAQhkAAAAhkIAAkOQAAhkBkAAg");

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F3EFEF").s().p("A97DrQhkAAAAhjIAAkOQAAhlBkABMA72AAAQBkgBAABlIAAEOQAABjhkAAg");

	this.instance = new lib.mc_scene_3_3_male();
	this.instance.setTransform(0.5,0.55);
	this.instance.alpha = 0.5;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape},{t:this.text}]}).to({state:[{t:this.instance}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-202.5,-24.5,405.3,49.4);


(lib.btn_scene_3_2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("Jump across the couches", "normal 500 18px 'Inter'");
	this.text.lineHeight = 28;
	this.text.lineWidth = 368;
	this.text.parent = this;
	this.text.setTransform(-182.55,-9.65);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#CCCCCC").ss(1.5,1,1).p("A96jqMA72AAAQBkAAAABkIAAEOQAABkhkAAMg72AAAQhkAAAAhkIAAkOQAAhkBkAAg");

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F3EFEF").s().p("A97DrQhkAAAAhjIAAkOQAAhlBkABMA72AAAQBkgBAABlIAAEOQAABjhkAAg");

	this.mc_scene_3_2 = new lib.mc_scene_3_2();
	this.mc_scene_3_2.name = "mc_scene_3_2";
	this.mc_scene_3_2.alpha = 0.5;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape},{t:this.text}]}).to({state:[{t:this.mc_scene_3_2}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-202.5,-24.5,405.1,49.1);


(lib.btn_scene_3_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("Jump across the sturdy tools", "normal 500 18px 'Inter'");
	this.text.lineHeight = 28;
	this.text.lineWidth = 318;
	this.text.parent = this;
	this.text.setTransform(-182.55,-9.65);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#CCCCCC").ss(1.5,1,1).p("A96jqMA72AAAQBkAAAABkIAAEOQAABkhkAAMg72AAAQhkAAAAhkIAAkOQAAhkBkAAg");

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F3EFEF").s().p("A97DrQhkAAAAhjIAAkOQAAhlBkABMA72AAAQBkgBAABlIAAEOQAABjhkAAg");

	this.mc_scene_3_1 = new lib.mc_scene_3_1();
	this.mc_scene_3_1.name = "mc_scene_3_1";
	this.mc_scene_3_1.alpha = 0.5;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape},{t:this.text}]}).to({state:[{t:this.mc_scene_3_1}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-202.5,-24.5,405.1,49.1);


(lib.btn_scene_2_3_male = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("Observe structure and test the steps", "normal 500 18px 'Inter'");
	this.text.lineHeight = 28;
	this.text.lineWidth = 318;
	this.text.parent = this;
	this.text.setTransform(-182.55,-9.65);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#CCCCCC").ss(1.5,1,1).p("A97jrMA73AAAQBkAAAABkIAAEPQAABkhkAAMg73AAAQhkAAAAhkIAAkPQAAhkBkAAg");

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F3EFEF").s().p("A96DsQhlAAABhkIAAkPQgBhkBlAAMA71AAAQBlAAgBBkIAAEPQABBkhlAAg");

	this.instance = new lib.mc_scene_2_3_male();
	this.instance.alpha = 0.5;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape},{t:this.text}]}).to({state:[{t:this.instance}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-202.5,-24.5,405.1,49.1);


(lib.btn_scene_2_2_male = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("Avoid and jump to retrieve the piece", "normal 500 18px 'Inter'");
	this.text.lineHeight = 28;
	this.text.lineWidth = 318;
	this.text.parent = this;
	this.text.setTransform(-182.55,-9.65);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#CCCCCC").ss(1.5,1,1).p("A97jrMA73AAAQBkAAAABkIAAEPQAABkhkAAMg73AAAQhkAAAAhkIAAkPQAAhkBkAAg");

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F3EFEF").s().p("A96DsQhlAAABhkIAAkPQgBhkBlAAMA71AAAQBlAAgBBkIAAEPQABBkhlAAg");

	this.instance = new lib.mc_scene_2_2_male();
	this.instance.alpha = 0.5;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape},{t:this.text}]}).to({state:[{t:this.instance}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-202.5,-24.5,405.1,49.1);


(lib.btn_scene_2_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("Climb the jungle gym recklessly", "normal 500 18px 'Inter'");
	this.text.lineHeight = 28;
	this.text.lineWidth = 318;
	this.text.parent = this;
	this.text.setTransform(-182.55,-9.65);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#CCCCCC").ss(1.5,1,1).p("A97jrMA73AAAQBkAAAABkIAAEPQAABkhkAAMg73AAAQhkAAAAhkIAAkPQAAhkBkAAg");

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F3EFEF").s().p("A96DsQhlAAABhkIAAkPQgBhkBlAAMA71AAAQBlAAgBBkIAAEPQABBkhlAAg");

	this.mc_scene_2_1 = new lib.mc_scene_2_1();
	this.mc_scene_2_1.name = "mc_scene_2_1";
	this.mc_scene_2_1.alpha = 0.5;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape},{t:this.text}]}).to({state:[{t:this.mc_scene_2_1}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-202.5,-24.5,405.1,49.1);


(lib.btn_scene_1_3 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("Rush quickly through the game", "normal 500 18px 'Inter'");
	this.text.lineHeight = 28;
	this.text.lineWidth = 382;
	this.text.parent = this;
	this.text.setTransform(-182.55,-10.1);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#CCCCCC").ss(1.5,1,1).p("A96jqMA72AAAQBkAAAABkIAAEOQAABkhkAAMg72AAAQhkAAAAhkIAAkOQAAhkBkAAg");

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F3EFEF").s().p("A97DrQhkAAAAhjIAAkOQAAhlBkABMA72AAAQBkgBAABlIAAEOQAABjhkAAg");

	this.mc_scene_1_3 = new lib.mc_scene_1_3();
	this.mc_scene_1_3.name = "mc_scene_1_3";
	this.mc_scene_1_3.alpha = 0.5;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape},{t:this.text}]}).to({state:[{t:this.mc_scene_1_3}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-202.5,-24.5,405.1,49.1);


(lib.btn_scene_1_2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("Speed up near the ending point", "normal 500 18px 'Inter'");
	this.text.lineHeight = 28;
	this.text.lineWidth = 315;
	this.text.parent = this;
	this.text.setTransform(-182.55,-9.65);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#CCCCCC").ss(1.5,1,1).p("A96jqMA72AAAQBkAAAABkIAAEOQAABkhkAAMg72AAAQhkAAAAhkIAAkOQAAhkBkAAg");

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F3EFEF").s().p("A97DrQhkAAAAhjIAAkOQAAhlBkABMA72AAAQBkgBAABlIAAEOQAABjhkAAg");

	this.mc_scene_1_2 = new lib.mc_scene_1_2();
	this.mc_scene_1_2.name = "mc_scene_1_2";
	this.mc_scene_1_2.alpha = 0.5;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape},{t:this.text}]}).to({state:[{t:this.mc_scene_1_2}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-202.5,-24.5,405.1,49.1);


(lib.btn_scene_1_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("Take as much time as possible", "normal 500 18px 'Inter'");
	this.text.lineHeight = 28;
	this.text.lineWidth = 268;
	this.text.parent = this;
	this.text.setTransform(-182.55,-9.65);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#CCCCCC").ss(1.5,1,1).p("A96jqMA72AAAQBkAAAABkIAAEOQAABkhkAAMg72AAAQhkAAAAhkIAAkOQAAhkBkAAg");

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F3EFEF").s().p("A97DrQhkAAAAhjIAAkOQAAhlBkABMA72AAAQBkgBAABlIAAEOQAABjhkAAg");

	this.mc_scene_1_1 = new lib.mc_scene_1_1();
	this.mc_scene_1_1.name = "mc_scene_1_1";
	this.mc_scene_1_1.alpha = 0.5;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape},{t:this.text}]}).to({state:[{t:this.mc_scene_1_1}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-202.5,-24.5,405.1,49.1);


(lib.btn_male = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.YouMale();
	this.instance.setTransform(-162.5,-171.9,0.8553,0.8552);

	this.mc_male = new lib.mc_male();
	this.mc_male.name = "mc_male";
	this.mc_male.alpha = 0.5;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.mc_male}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-162.5,-171.9,325,343.8);


(lib.btn_home_2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.btn_home = new lib.btn_home("synched",0);
	this.btn_home.name = "btn_home";
	this.btn_home.setTransform(4.65,0);

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("rgba(255,255,255,0)").ss(2,1,1).p("AyqmUMAlVAAAIAAMpMglVAAAg");
	this.shape.setTransform(0.0399,4.8426,1.1079,1.1566);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AyqGVIAAspMAlVAAAIAAMpg");
	this.shape_1.setTransform(0.0399,4.8426,1.1079,1.1566);

	this.instance = new lib.CachedBmp_205();
	this.instance.setTransform(-104.25,24.05,0.5,0.5);

	this.instance_1 = new lib.CachedBmp_204();
	this.instance_1.setTransform(-108.5,-38,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape},{t:this.btn_home}]}).to({state:[{t:this.instance_1},{t:this.instance},{t:this.btn_home}]},1).to({state:[{t:this.shape_1},{t:this.shape},{t:this.btn_home}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-133.4,-51.7,266.9,104.4);


(lib.btn_female = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.mc_female();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({alpha:0.5},0).wait(1).to({alpha:1},0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-162.5,-173.2,325,346.4);


(lib.AudioPlayer = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// PlayPauseButton
	this.mc_sound = new lib.mc_sound();
	this.mc_sound.name = "mc_sound";

	this.timeline.addTween(cjs.Tween.get(this.mc_sound).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.AudioPlayer, new cjs.Rectangle(-28.7,-28.7,57.5,57.5), null);


(lib.mc_nav = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {label_back_home:40,label_quiz:4,label_gosh:0};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		var _this = this;
		/*
		Stop a Movie Clip/Video
		Stops the specified movie clip or video.
		*/
		_this.stop();
		
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn_nav.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_quiz');
		});
	}
	this.frame_34 = function() {
		var _this = this;
		/*
		Stop a Movie Clip/Video
		Stops the specified movie clip or video.
		*/
		_this.stop();
		
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn_nav.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_back_home');
		});
		
		this.btn_trial_1.on('click', function(evt) {
		    evt.stopImmediatePropagation(); // Prevent any bubbling
		    window.location.href = "Interactive Quiz Page.html";
		});
		this.btn_diary_1.on('click', function(evt) {
		    evt.stopImmediatePropagation(); // Prevent any bubbling
		    window.location.href = "Author Page"; // Go to quiz page
		});
		this.btn_files_1.on('click', function(evt) {
		    evt.stopImmediatePropagation(); // Prevent any bubbling
		    window.location.href = "Characters Page"; // Go to quiz page
		});
		this.btn_log_1.on('click', function(evt) {
		    evt.stopImmediatePropagation(); // Prevent any bubbling
		    window.location.href = "Main Events Page.html"; // Go to quiz page
		});
		this.btn_home_1.on('click', function(evt) {
		    evt.stopImmediatePropagation(); // Prevent any bubbling
		    window.location.href = "Final_Homepage.html"; // Go to quiz page
		});
	}
	this.frame_65 = function() {
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn_nav.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_quiz');
		});
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(34).call(this.frame_34).wait(31).call(this.frame_65).wait(17));

	// btn_trial_1
	this.btn_trial_1 = new lib.btn_trial_1();
	this.btn_trial_1.name = "btn_trial_1";
	this.btn_trial_1.setTransform(266.5,343.5,1,1,0,0,0,-0.1,0.5);
	this.btn_trial_1.alpha = 0;
	this.btn_trial_1._off = true;
	new cjs.ButtonHelper(this.btn_trial_1, 0, 1, 2);

	this.timeline.addTween(cjs.Tween.get(this.btn_trial_1).wait(24).to({_off:false},0).to({y:436.6,alpha:1},5).wait(11).to({y:343.5,alpha:0},5).wait(37));

	// btn_diary_1
	this.btn_diary_1 = new lib.btn_diary_1();
	this.btn_diary_1.name = "btn_diary_1";
	this.btn_diary_1.setTransform(261.2,257);
	this.btn_diary_1.alpha = 0;
	this.btn_diary_1._off = true;
	new cjs.ButtonHelper(this.btn_diary_1, 0, 1, 2);

	this.timeline.addTween(cjs.Tween.get(this.btn_diary_1).wait(19).to({_off:false},0).to({y:344.4,alpha:1},5).wait(21).to({y:257,alpha:0},5).wait(32));

	// btn_files_1
	this.btn_files_1 = new lib.btn_files_1();
	this.btn_files_1.name = "btn_files_1";
	this.btn_files_1.setTransform(255.7,163.5,1,1,0,0,0,-0.5,0.5);
	this.btn_files_1.alpha = 0;
	this.btn_files_1._off = true;
	new cjs.ButtonHelper(this.btn_files_1, 0, 1, 2);

	this.timeline.addTween(cjs.Tween.get(this.btn_files_1).wait(14).to({_off:false},0).to({y:252.15,alpha:1},5).wait(31).to({y:163.5,alpha:0},5).wait(27));

	// btn_log_1
	this.btn_log_1 = new lib.btn_log_1();
	this.btn_log_1.name = "btn_log_1";
	this.btn_log_1.setTransform(250.1,73.5,1,1,0,0,0,-0.1,0.5);
	this.btn_log_1.alpha = 0;
	this.btn_log_1._off = true;
	new cjs.ButtonHelper(this.btn_log_1, 0, 1, 2);

	this.timeline.addTween(cjs.Tween.get(this.btn_log_1).wait(9).to({_off:false},0).to({y:161.1,alpha:1},5).wait(41).to({y:73.5,alpha:0},5).wait(22));

	// btn_home_1
	this.btn_home_1 = new lib.btn_home_2();
	this.btn_home_1.name = "btn_home_1";
	this.btn_home_1.setTransform(80.5,31.5,1,1,0,0,0,0,0.5);
	this.btn_home_1.alpha = 0;
	this.btn_home_1._off = true;
	new cjs.ButtonHelper(this.btn_home_1, 0, 1, 2);

	this.timeline.addTween(cjs.Tween.get(this.btn_home_1).wait(4).to({_off:false},0).to({y:73.7,alpha:1},5).wait(51).to({y:30.7,alpha:0},5).wait(17));

	// btn_nav
	this.btn_nav = new lib.btn_nav();
	this.btn_nav.name = "btn_nav";
	new cjs.ButtonHelper(this.btn_nav, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.btn_nav).wait(82));

	// Layer_2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("EhR4A+hMAAAh9BMCjxAAAMAAAB9Bg");
	this.shape.setTransform(460.175,328.1);
	this.shape._off = true;

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(4).to({_off:false},0).to({_off:true},62).wait(16));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-63.9,-72,1048.2,800.2);


// stage content:
(lib.InteractiveQuizPage = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {label_ending_3:3449,label_ending_2:3389,label_ending_1:3329,label_score_6:3318,label_btn_three_scene_3_female:3240,label_score_5:3237,label_btn_three_scene_3:3159,label_score_4:3152,label_btn_two_scene_3_female:3074,label_score_3:3071,label_btn_two_scene_3:2993,label_score_2:2986,label_btn_one_scene_3_female:2908,label_score_1:2905,label_btn_one_scene_3:2827,label_good:2768,label_female_scene_6:2725,label_wicked:2670,label_male_scene_6:2627,label_dog:2557,label_female_scene_5:2497,label_cat:2427,label_male_scene_5:2367,label_btn_three_scene_2_female:2267,label_btn_three_scene_2:2186,label_btn_two_scene_2_female:2101,label_btn_two_scene_2:2020,label_btn_one_scene_2_female:1935,label_btn_one_scene_2:1854,label_winter:1805,label_female_scene_4:1762,label_season:1707,label_male_scene_4:1664,label_sun:1594,label_female_scene_3:1534,label_energy:1464,label_male_scene_3:1404,label_btn_three_scene_1_female:1309,label_btn_three_scene_1:1228,abel_btn_two_scene_1_female:1146,label_btn_two_scene_1:1065,label_btn_one_scene_1_female:984,label_btn_one_scene_1:903,label_female_property:848,label_female_scene_2:805,label_male_property:750,label_male_scene_2:707,lightman_2:637,label_female_scene_1:576,lightman_1:507,label_male_scene_1:447,label_nowz_2:390,label_lightman_female:305,label_nowz:249,label_lightman_male:164,label_select:149,label_blackscreen:61,label_logout_start:0};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	this.actionFrames = [25,39,58,60,76,94,148,159,204,248,280,298,345,389,421,438,467,501,527,571,596,631,657,701,729,749,750,797,827,847,848,895,923,982,1004,1063,1085,1144,1166,1225,1248,1307,1329,1388,1424,1458,1484,1528,1554,1588,1614,1658,1686,1706,1754,1784,1804,1852,1874,1933,1955,2014,2040,2099,2121,2180,2206,2265,2287,2346,2387,2421,2447,2491,2517,2551,2577,2621,2649,2669,2717,2747,2767,2815,2847,2905,2906,2928,2986,2987,3013,3071,3072,3094,3152,3153,3179,3237,3238,3260,3318,3319,3378,3438,3498];
	// timeline functions:
	this.frame_25 = function() {
		var _this = this;
		window.root = this;
		
		// AudioPlayer constructor
		root.AudioPlayer = function(props) {
		    this.target = props.target;
		    this.soundLinkage = props.soundLinkage;
		    this.playProps = props.playProps || { volume: 1 };
		    this.sound = null;
		
		    // Click listener on mc_sound
		    this.target.mc_sound.on("click", this.toggle.bind(this));
		};
		
		// Toggle music on/off
		root.AudioPlayer.prototype.toggle = function() {
		    const mc = this.target.mc_sound;
		
		    if (this.sound) {
		        this.sound.stop();
		        this.sound = null;
		        mc.gotoAndStop("label_off"); // Show OFF button
		    } else {
		        this.sound = createjs.Sound.play(this.soundLinkage, this.playProps);
		
		        // Make sure frame is updated immediately after playing starts
		        mc.gotoAndStop("label_on"); // Show ON button
		    }
		};
		
		// Main initializer
		root.main = function() {
		    document.body.style.backgroundColor = lib.properties.color;
		    createjs.Touch.enable(stage);
		
		    root.audioPlayer0 = new root.AudioPlayer({
		        target: root.player0,
		        soundLinkage: "song_0",
		        playProps: { volume: 0.4 }
		    });
		};
		
		root.main();
	}
	this.frame_39 = function() {
		_this.mc_nav.btn_nav.on('click', function(evt) {
		    evt.stopPropagation(); // Prevent bubbling to parent timelines
		    evt.preventDefault();  // Prevent default behavior, just in case
		
		    // Play the animation inside mc_nav only
		    _this.mc_nav.gotoAndPlay('label_btn_nav');
		});
	}
	this.frame_58 = function() {
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn_start_trial.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_blackscreen');
		});
	}
	this.frame_60 = function() {
		var _this = this;
		/*
		Stop a Movie Clip/Video
		Stops the specified movie clip or video.
		*/
		_this.stop();
	}
	this.frame_76 = function() {
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn_logout.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_logout_start');
		});
	}
	this.frame_94 = function() {
		
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn_forward_0.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_select');
		});
	}
	this.frame_148 = function() {
		this.stop(); // Make sure timeline pauses
		
		setTimeout(() => {
		    this.play(); // Resume timeline after 10 seconds (10000 ms)
		}, 5000);
	}
	this.frame_159 = function() {
		var _this = this;
		/*
		Stop a Movie Clip/Video
		Stops the specified movie clip or video.
		*/
		_this.stop();
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn_female.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_lightman_female');
		});
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn_male.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_lightman_male');
		});
	}
	this.frame_204 = function() {
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn_forward_1.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_nowz');
		});
	}
	this.frame_248 = function() {
		this.stop(); // Make sure timeline pauses
		
		setTimeout(() => {
		    this.play(); // Resume timeline after 10 seconds (10000 ms)
		}, 5000);
	}
	this.frame_280 = function() {
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn_forward_2.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_male_scene_1');
		});
	}
	this.frame_298 = function() {
		var _this = this;
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_male_scene_1');
	}
	this.frame_345 = function() {
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn_forward_3.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_nowz_2');
		});
	}
	this.frame_389 = function() {
		this.stop(); // Make sure timeline pauses
		
		setTimeout(() => {
		    this.play(); // Resume timeline after 10 seconds (10000 ms)
		}, 5000);
	}
	this.frame_421 = function() {
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn_forward_4.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_female_scene_1');
		});
	}
	this.frame_438 = function() {
		var _this = this;
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_female_scene_1');
	}
	this.frame_467 = function() {
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn_forward_5.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('lightman_1');
		});
	}
	this.frame_501 = function() {
		this.stop(); // Make sure timeline pauses
		
		setTimeout(() => {
		    this.play(); // Resume timeline after 10 seconds (10000 ms)
		}, 5000);
	}
	this.frame_527 = function() {
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn_forward_6.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_male_scene_2');
		});
	}
	this.frame_571 = function() {
		this.stop(); // Pause timeline immediately
		
		setTimeout(() => {
		    this.gotoAndPlay('label_male_scene_2'); // After 5 seconds, jump and play
		}, 5000);
	}
	this.frame_596 = function() {
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn_forward_7.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('lightman_2');
		});
	}
	this.frame_631 = function() {
		this.stop(); // Make sure timeline pauses
		
		setTimeout(() => {
		    this.play(); // Resume timeline after 10 seconds (10000 ms)
		}, 5000);
	}
	this.frame_657 = function() {
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn_forward_8.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_female_scene_2');
		});
	}
	this.frame_701 = function() {
		this.stop(); // Pause timeline immediately
		
		setTimeout(() => {
		    this.gotoAndPlay('label_female_scene_2'); // After 5 seconds, jump and play
		}, 5000);
	}
	this.frame_729 = function() {
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn_forward_9.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_male_property');
		});
	}
	this.frame_749 = function() {
		this.stop(); // Make sure timeline pauses
		
		setTimeout(() => {
		    this.play(); // Resume timeline after 10 seconds (10000 ms)
		}, 5000);
	}
	this.frame_750 = function() {
		window.totalScore = 0;
		window.selectionsMade = 0;
		window.exportRoot = this;
	}
	this.frame_797 = function() {
		var _this = this;
		
		this.btn_male_scene_1_3.on('click', function () {
		    window.totalScore += 2;
		    window.selectionsMade++;
		
		    window.exportRoot.gotoAndPlay("label_btn_three_scene_1");
		});
		var _this = this;
		
		this.btn_male_scene_1_2.on('click', function () {
		    window.totalScore += 1;
		    window.selectionsMade++;
		
		    window.exportRoot.gotoAndPlay("label_btn_two_scene_1");
		});
		var _this = this;
		
		this.btn_male_scene_1_1.on('click', function () {
		    window.totalScore += 0;
		    window.selectionsMade++;
		
		    window.exportRoot.gotoAndPlay("label_btn_one_scene_1");
		});
		var _this = this;
		/*
		Stop a Movie Clip/Video
		Stops the specified movie clip or video.
		*/
		_this.stop();
	}
	this.frame_827 = function() {
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn_forward_10.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_female_property');
		});
	}
	this.frame_847 = function() {
		this.stop(); // Make sure timeline pauses
		
		setTimeout(() => {
		    this.play(); // Resume timeline after 10 seconds (10000 ms)
		}, 5000);
	}
	this.frame_848 = function() {
		window.totalScore = 0;
		window.selectionsMade = 0;
		window.exportRoot = this;
	}
	this.frame_895 = function() {
		var _this = this;
		
		this.btn_scene_1_3.on('click', function () {
		    window.totalScore += 2;
		    window.selectionsMade++;
		
		    window.exportRoot.gotoAndPlay("label_btn_three_scene_1_female");
		});
		var _this = this;
		
		this.btn_scene_1_2.on('click', function () {
		    window.totalScore += 1;
		    window.selectionsMade++;
		
		    window.exportRoot.gotoAndPlay("label_btn_two_scene_1_female");
		});
		var _this = this;
		
		this.btn_scene_1_1.on('click', function () {
		    window.totalScore += 0;
		    window.selectionsMade++;
		
		    window.exportRoot.gotoAndPlay("label_btn_one_scene_1_female");
		});
		var _this = this;
		/*
		Stop a Movie Clip/Video
		Stops the specified movie clip or video.
		*/
		_this.stop();
	}
	this.frame_923 = function() {
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn_forward_11.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_male_scene_3');
		});
	}
	this.frame_982 = function() {
		this.stop(); // Pause timeline immediately
		
		setTimeout(() => {
		    this.gotoAndPlay('label_male_scene_3'); // After 5 seconds, jump and play
		}, 5000);
	}
	this.frame_1004 = function() {
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn_forward_12.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_female_scene_3');
		});
	}
	this.frame_1063 = function() {
		this.stop(); // Pause timeline immediately
		
		setTimeout(() => {
		    this.gotoAndPlay('label_female_scene_3'); // After 5 seconds, jump and play
		}, 5000);
	}
	this.frame_1085 = function() {
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn_forward_13.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_male_scene_3');
		});
	}
	this.frame_1144 = function() {
		this.stop(); // Pause timeline immediately
		
		setTimeout(() => {
		    this.gotoAndPlay('label_male_scene_3'); // After 5 seconds, jump and play
		}, 5000);
	}
	this.frame_1166 = function() {
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn_forward_14.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_female_scene_3');
		});
	}
	this.frame_1225 = function() {
		this.stop(); // Pause timeline immediately
		
		setTimeout(() => {
		    this.gotoAndPlay('label_female_scene_3'); // After 5 seconds, jump and play
		}, 5000);
	}
	this.frame_1248 = function() {
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn_forward_15.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_male_scene_3');
		});
	}
	this.frame_1307 = function() {
		this.stop(); // Pause timeline immediately
		
		setTimeout(() => {
		    this.gotoAndPlay('label_male_scene_3'); // After 5 seconds, jump and play
		}, 5000);
	}
	this.frame_1329 = function() {
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn_forward_16.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_female_scene_3');
		});
	}
	this.frame_1388 = function() {
		this.stop(); // Pause timeline immediately
		
		setTimeout(() => {
		    this.gotoAndPlay('label_female_scene_3'); // After 5 seconds, jump and play
		}, 5000);
	}
	this.frame_1424 = function() {
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn_forward_17.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_energy');
		});
	}
	this.frame_1458 = function() {
		this.stop(); // Make sure timeline pauses
		
		setTimeout(() => {
		    this.play(); // Resume timeline after 10 seconds (10000 ms)
		}, 5000);
	}
	this.frame_1484 = function() {
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn_forward_18.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_male_scene_4');
		});
	}
	this.frame_1528 = function() {
		this.stop(); // Pause timeline immediately
		
		setTimeout(() => {
		    this.gotoAndPlay('label_male_scene_4'); // After 5 seconds, jump and play
		}, 5000);
	}
	this.frame_1554 = function() {
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn_forward_19.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_sun');
		});
	}
	this.frame_1588 = function() {
		this.stop(); // Make sure timeline pauses
		
		setTimeout(() => {
		    this.play(); // Resume timeline after 10 seconds (10000 ms)
		}, 5000);
	}
	this.frame_1614 = function() {
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn_forward_20.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_female_scene_4');
		});
	}
	this.frame_1658 = function() {
		this.stop(); // Pause timeline immediately
		
		setTimeout(() => {
		    this.gotoAndPlay('label_female_scene_4'); // After 5 seconds, jump and play
		}, 5000);
	}
	this.frame_1686 = function() {
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn_forward_21.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_season');
		});
	}
	this.frame_1706 = function() {
		this.stop(); // Make sure timeline pauses
		
		setTimeout(() => {
		    this.play(); // Resume timeline after 10 seconds (10000 ms)
		}, 5000);
	}
	this.frame_1754 = function() {
		var _this = this;
		
		this.btn_scene_2_3_male.on('click', function () {
		    window.totalScore += 0;
		    window.selectionsMade++;
		
		    window.exportRoot.gotoAndPlay("label_btn_one_scene_2");
		});
		var _this = this;
		
		this.btn_scene_2_2_male.on('click', function () {
		    window.totalScore += 2;
		    window.selectionsMade++;
		
		    window.exportRoot.gotoAndPlay("label_btn_three_scene_2");
		});
		var _this = this;
		
		this.btn_scene_2_1.on('click', function () {
		    window.totalScore += 1;
		    window.selectionsMade++;
		
		    window.exportRoot.gotoAndPlay("label_btn_two_scene_2");
		});
		var _this = this;
		/*
		Stop a Movie Clip/Video
		Stops the specified movie clip or video.
		*/
		_this.stop();
	}
	this.frame_1784 = function() {
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn_forward_22.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_winter');
		});
	}
	this.frame_1804 = function() {
		this.stop(); // Make sure timeline pauses
		
		setTimeout(() => {
		    this.play(); // Resume timeline after 10 seconds (10000 ms)
		}, 5000);
	}
	this.frame_1852 = function() {
		var _this = this;
		
		this.btn_scene_2_3_female.on('click', function () {
		    window.totalScore += 0;
		    window.selectionsMade++;
		
		    window.exportRoot.gotoAndPlay("label_btn_one_scene_2_female");
		});
		var _this = this;
		
		this.btn_scene_2_2_female.on('click', function () {
		    window.totalScore += 2;
		    window.selectionsMade++;
		
		    window.exportRoot.gotoAndPlay("label_btn_three_scene_2_female");
		});
		var _this = this;
		
		this.btn_female_scene_2_1.on('click', function () {
		    window.totalScore += 1;
		    window.selectionsMade++;
		
		    window.exportRoot.gotoAndPlay("label_btn_two_scene_2_female");
		});
		var _this = this;
		/*
		Stop a Movie Clip/Video
		Stops the specified movie clip or video.
		*/
		_this.stop();
	}
	this.frame_1874 = function() {
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn_forward_23.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_male_scene_5');
		});
	}
	this.frame_1933 = function() {
		this.stop(); // Pause timeline immediately
		
		setTimeout(() => {
		    this.gotoAndPlay('label_male_scene_5'); // After 5 seconds, jump and play
		}, 5000);
	}
	this.frame_1955 = function() {
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn_forward_24.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_female_scene_5');
		});
	}
	this.frame_2014 = function() {
		this.stop(); // Pause timeline immediately
		
		setTimeout(() => {
		    this.gotoAndPlay('label_female_scene_5'); // After 5 seconds, jump and play
		}, 5000);
	}
	this.frame_2040 = function() {
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn_forward_25.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_male_scene_5');
		});
	}
	this.frame_2099 = function() {
		this.stop(); // Pause timeline immediately
		
		setTimeout(() => {
		    this.gotoAndPlay('label_male_scene_5'); // After 5 seconds, jump and play
		}, 5000);
	}
	this.frame_2121 = function() {
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn_forward_26.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_female_scene_5');
		});
	}
	this.frame_2180 = function() {
		this.stop(); // Pause timeline immediately
		
		setTimeout(() => {
		    this.gotoAndPlay('label_female_scene_5'); // After 5 seconds, jump and play
		}, 5000);
	}
	this.frame_2206 = function() {
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn_forward_27.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_male_scene_5');
		});
	}
	this.frame_2265 = function() {
		this.stop(); // Pause timeline immediately
		
		setTimeout(() => {
		    this.gotoAndPlay('label_male_scene_5'); // After 5 seconds, jump and play
		}, 5000);
	}
	this.frame_2287 = function() {
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn_forward_28.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_female_scene_5');
		});
	}
	this.frame_2346 = function() {
		this.stop(); // Pause timeline immediately
		
		setTimeout(() => {
		    this.gotoAndPlay('label_female_scene_5'); // After 5 seconds, jump and play
		}, 5000);
	}
	this.frame_2387 = function() {
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn_forward_29.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_cat');
		});
	}
	this.frame_2421 = function() {
		this.stop(); // Make sure timeline pauses
		
		setTimeout(() => {
		    this.play(); // Resume timeline after 10 seconds (10000 ms)
		}, 5000);
	}
	this.frame_2447 = function() {
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn_forward_30.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_male_scene_6');
		});
	}
	this.frame_2491 = function() {
		this.stop(); // Pause timeline immediately
		
		setTimeout(() => {
		    this.gotoAndPlay('label_male_scene_6'); // After 5 seconds, jump and play
		}, 5000);
	}
	this.frame_2517 = function() {
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn_forward_31.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_dog');
		});
	}
	this.frame_2551 = function() {
		this.stop(); // Make sure timeline pauses
		
		setTimeout(() => {
		    this.play(); // Resume timeline after 10 seconds (10000 ms)
		}, 5000);
	}
	this.frame_2577 = function() {
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn_forward_32.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_female_scene_6');
		});
	}
	this.frame_2621 = function() {
		this.stop(); // Pause timeline immediately
		
		setTimeout(() => {
		    this.gotoAndPlay('label_female_scene_6'); // After 5 seconds, jump and play
		}, 5000);
	}
	this.frame_2649 = function() {
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn_forward_33.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_wicked');
		});
	}
	this.frame_2669 = function() {
		this.stop(); // Make sure timeline pauses
		
		setTimeout(() => {
		    this.play(); // Resume timeline after 10 seconds (10000 ms)
		}, 5000);
	}
	this.frame_2717 = function() {
		var _this = this;
		
		this.btn_scene_3_3.on('click', function () {
		    window.totalScore += 2;
		    window.selectionsMade++;
		
		    window.exportRoot.gotoAndPlay("label_btn_three_scene_3");
		});
		var _this = this;
		
		this.btn_scene_3_2.on('click', function () {
		    window.totalScore += 0;
		    window.selectionsMade++;
		
		    window.exportRoot.gotoAndPlay("label_btn_one_scene_3");
		});
		var _this = this;
		
		this.btn_scene_3_1.on('click', function () {
		    window.totalScore += 1;
		    window.selectionsMade++;
		
		    window.exportRoot.gotoAndPlay("label_btn_two_scene_3");
		});
		var _this = this;
		/*
		Stop a Movie Clip/Video
		Stops the specified movie clip or video.
		*/
		_this.stop();
	}
	this.frame_2747 = function() {
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn_forward_34.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_good');
		});
	}
	this.frame_2767 = function() {
		this.stop(); // Make sure timeline pauses
		
		setTimeout(() => {
		    this.play(); // Resume timeline after 10 seconds (10000 ms)
		}, 5000);
	}
	this.frame_2815 = function() {
		var _this = this;
		
		this.btn_scene_3_3_female.on('click', function () {
		    window.totalScore += 2;
		    window.selectionsMade++;
		
		    window.exportRoot.gotoAndPlay("label_btn_three_scene_3_female");
		});
		var _this = this;
		
		this.btn_female_scene_3_2.on('click', function () {
		    window.totalScore += 0;
		    window.selectionsMade++;
		
		    window.exportRoot.gotoAndPlay("label_btn_one_scene_3_female");
		});
		var _this = this;
		
		this.btn_female_scene_3_1.on('click', function () {
		    window.totalScore += 1;
		    window.selectionsMade++;
		
		    window.exportRoot.gotoAndPlay("label_btn_two_scene_3_female");
		});
		var _this = this;
		/*
		Stop a Movie Clip/Video
		Stops the specified movie clip or video.
		*/
		_this.stop();
	}
	this.frame_2847 = function() {
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn_forward_35.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_score_1');
		});
	}
	this.frame_2905 = function() {
		this.stop(); // Pause timeline immediately
		
		if (window.selectionsMade >= 3) {
		    if (window.totalScore <= 2) {
		        window.exportRoot.gotoAndPlay("label_ending_1");
		    } else if (window.totalScore <= 4) {
		        window.exportRoot.gotoAndPlay("label_ending_2");
		    } else {
		        window.exportRoot.gotoAndPlay("label_ending_3");
		    }
		} else {
		    this.play(); // Resume timeline if not yet at final selection
		}
	}
	this.frame_2906 = function() {
		this.stop(); // Pause timeline immediately
		
		setTimeout(() => {
		    if (window.selectionsMade >= 3) {
		        if (window.totalScore <= 2) {
		            window.exportRoot.gotoAndPlay("label_ending_1");
		        } else if (window.totalScore <= 4) {
		            window.exportRoot.gotoAndPlay("label_ending_2");
		        } else {
		            window.exportRoot.gotoAndPlay("label_ending_3");
		        }
		    } else {
		        this.play(); // Resume timeline normally if not the 3rd selection
		    }
		}, 5000); // Wait 5 seconds before checking
	}
	this.frame_2928 = function() {
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn_forward_36.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_score_2');
		});
	}
	this.frame_2986 = function() {
		this.stop(); // Pause timeline immediately
		
		if (window.selectionsMade >= 3) {
		    if (window.totalScore <= 2) {
		        window.exportRoot.gotoAndPlay("label_ending_1");
		    } else if (window.totalScore <= 4) {
		        window.exportRoot.gotoAndPlay("label_ending_2");
		    } else {
		        window.exportRoot.gotoAndPlay("label_ending_3");
		    }
		} else {
		    this.play(); // Resume timeline if not yet at final selection
		}
	}
	this.frame_2987 = function() {
		this.stop(); // Pause timeline immediately
		
		setTimeout(() => {
		    if (window.selectionsMade >= 3) {
		        if (window.totalScore <= 2) {
		            window.exportRoot.gotoAndPlay("label_ending_1");
		        } else if (window.totalScore <= 4) {
		            window.exportRoot.gotoAndPlay("label_ending_2");
		        } else {
		            window.exportRoot.gotoAndPlay("label_ending_3");
		        }
		    } else {
		        this.play(); // Resume timeline normally if not the 3rd selection
		    }
		}, 5000); // Wait 5 seconds before checking
	}
	this.frame_3013 = function() {
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn_forward_37.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_score_3');
		});
	}
	this.frame_3071 = function() {
		this.stop(); // Pause timeline immediately
		
		if (window.selectionsMade >= 3) {
		    if (window.totalScore <= 2) {
		        window.exportRoot.gotoAndPlay("label_ending_1");
		    } else if (window.totalScore <= 4) {
		        window.exportRoot.gotoAndPlay("label_ending_2");
		    } else {
		        window.exportRoot.gotoAndPlay("label_ending_3");
		    }
		} else {
		    this.play(); // Resume timeline if not yet at final selection
		}
	}
	this.frame_3072 = function() {
		this.stop(); // Pause timeline immediately
		
		setTimeout(() => {
		    if (window.selectionsMade >= 3) {
		        if (window.totalScore <= 2) {
		            window.exportRoot.gotoAndPlay("label_ending_1");
		        } else if (window.totalScore <= 4) {
		            window.exportRoot.gotoAndPlay("label_ending_2");
		        } else {
		            window.exportRoot.gotoAndPlay("label_ending_3");
		        }
		    } else {
		        this.play(); // Resume timeline normally if not the 3rd selection
		    }
		}, 5000); // Wait 5 seconds before checking
	}
	this.frame_3094 = function() {
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn_forward_38.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_score_4');
		});
	}
	this.frame_3152 = function() {
		this.stop(); // Pause timeline immediately
		
		if (window.selectionsMade >= 3) {
		    if (window.totalScore <= 2) {
		        window.exportRoot.gotoAndPlay("label_ending_1");
		    } else if (window.totalScore <= 4) {
		        window.exportRoot.gotoAndPlay("label_ending_2");
		    } else {
		        window.exportRoot.gotoAndPlay("label_ending_3");
		    }
		} else {
		    this.play(); // Resume timeline if not yet at final selection
		}
	}
	this.frame_3153 = function() {
		this.stop(); // Pause timeline immediately
		
		setTimeout(() => {
		    if (window.selectionsMade >= 3) {
		        if (window.totalScore <= 2) {
		            window.exportRoot.gotoAndPlay("label_ending_1");
		        } else if (window.totalScore <= 4) {
		            window.exportRoot.gotoAndPlay("label_ending_2");
		        } else {
		            window.exportRoot.gotoAndPlay("label_ending_3");
		        }
		    } else {
		        this.play(); // Resume timeline normally if not the 3rd selection
		    }
		}, 5000); // Wait 5 seconds before checking
	}
	this.frame_3179 = function() {
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn_forward_39.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_score_5');
		});
	}
	this.frame_3237 = function() {
		this.stop(); // Pause timeline immediately
		
		if (window.selectionsMade >= 3) {
		    if (window.totalScore <= 2) {
		        window.exportRoot.gotoAndPlay("label_ending_1");
		    } else if (window.totalScore <= 4) {
		        window.exportRoot.gotoAndPlay("label_ending_2");
		    } else {
		        window.exportRoot.gotoAndPlay("label_ending_3");
		    }
		} else {
		    this.play(); // Resume timeline if not yet at final selection
		}
	}
	this.frame_3238 = function() {
		this.stop(); // Pause timeline immediately
		
		setTimeout(() => {
		    if (window.selectionsMade >= 3) {
		        if (window.totalScore <= 2) {
		            window.exportRoot.gotoAndPlay("label_ending_1");
		        } else if (window.totalScore <= 4) {
		            window.exportRoot.gotoAndPlay("label_ending_2");
		        } else {
		            window.exportRoot.gotoAndPlay("label_ending_3");
		        }
		    } else {
		        this.play(); // Resume timeline normally if not the 3rd selection
		    }
		}, 5000); // Wait 5 seconds before checking
	}
	this.frame_3260 = function() {
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn_forward_40.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_score_6');
		});
	}
	this.frame_3318 = function() {
		this.stop(); // Pause timeline immediately
		
		if (window.selectionsMade >= 3) {
		    if (window.totalScore <= 2) {
		        window.exportRoot.gotoAndPlay("label_ending_1");
		    } else if (window.totalScore <= 4) {
		        window.exportRoot.gotoAndPlay("label_ending_2");
		    } else {
		        window.exportRoot.gotoAndPlay("label_ending_3");
		    }
		} else {
		    this.play(); // Resume timeline if not yet at final selection
		}
	}
	this.frame_3319 = function() {
		this.stop(); // Pause timeline immediately
		
		setTimeout(() => {
		    if (window.selectionsMade >= 3) {
		        if (window.totalScore <= 2) {
		            window.exportRoot.gotoAndPlay("label_ending_1");
		        } else if (window.totalScore <= 4) {
		            window.exportRoot.gotoAndPlay("label_ending_2");
		        } else {
		            window.exportRoot.gotoAndPlay("label_ending_3");
		        }
		    } else {
		        this.play(); // Resume timeline normally if not the 3rd selection
		    }
		}, 5000); // Wait 5 seconds before checking
	}
	this.frame_3378 = function() {
		var _this = this;
		/*
		Stop a Movie Clip/Video
		Stops the specified movie clip or video.
		*/
		_this.stop();
		
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn_replay_1.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_blackscreen');
		});
	}
	this.frame_3438 = function() {
		var _this = this;
		/*
		Stop a Movie Clip/Video
		Stops the specified movie clip or video.
		*/
		_this.stop();
		
		
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn_replay_2.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_blackscreen');
		});
	}
	this.frame_3498 = function() {
		var _this = this;
		/*
		Stop a Movie Clip/Video
		Stops the specified movie clip or video.
		*/
		_this.stop();
		
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn_replay_3.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_blackscreen');
		});
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(25).call(this.frame_25).wait(14).call(this.frame_39).wait(19).call(this.frame_58).wait(2).call(this.frame_60).wait(16).call(this.frame_76).wait(18).call(this.frame_94).wait(54).call(this.frame_148).wait(11).call(this.frame_159).wait(45).call(this.frame_204).wait(44).call(this.frame_248).wait(32).call(this.frame_280).wait(18).call(this.frame_298).wait(47).call(this.frame_345).wait(44).call(this.frame_389).wait(32).call(this.frame_421).wait(17).call(this.frame_438).wait(29).call(this.frame_467).wait(34).call(this.frame_501).wait(26).call(this.frame_527).wait(44).call(this.frame_571).wait(25).call(this.frame_596).wait(35).call(this.frame_631).wait(26).call(this.frame_657).wait(44).call(this.frame_701).wait(28).call(this.frame_729).wait(20).call(this.frame_749).wait(1).call(this.frame_750).wait(47).call(this.frame_797).wait(30).call(this.frame_827).wait(20).call(this.frame_847).wait(1).call(this.frame_848).wait(47).call(this.frame_895).wait(28).call(this.frame_923).wait(59).call(this.frame_982).wait(22).call(this.frame_1004).wait(59).call(this.frame_1063).wait(22).call(this.frame_1085).wait(59).call(this.frame_1144).wait(22).call(this.frame_1166).wait(59).call(this.frame_1225).wait(23).call(this.frame_1248).wait(59).call(this.frame_1307).wait(22).call(this.frame_1329).wait(59).call(this.frame_1388).wait(36).call(this.frame_1424).wait(34).call(this.frame_1458).wait(26).call(this.frame_1484).wait(44).call(this.frame_1528).wait(26).call(this.frame_1554).wait(34).call(this.frame_1588).wait(26).call(this.frame_1614).wait(44).call(this.frame_1658).wait(28).call(this.frame_1686).wait(20).call(this.frame_1706).wait(48).call(this.frame_1754).wait(30).call(this.frame_1784).wait(20).call(this.frame_1804).wait(48).call(this.frame_1852).wait(22).call(this.frame_1874).wait(59).call(this.frame_1933).wait(22).call(this.frame_1955).wait(59).call(this.frame_2014).wait(26).call(this.frame_2040).wait(59).call(this.frame_2099).wait(22).call(this.frame_2121).wait(59).call(this.frame_2180).wait(26).call(this.frame_2206).wait(59).call(this.frame_2265).wait(22).call(this.frame_2287).wait(59).call(this.frame_2346).wait(41).call(this.frame_2387).wait(34).call(this.frame_2421).wait(26).call(this.frame_2447).wait(44).call(this.frame_2491).wait(26).call(this.frame_2517).wait(34).call(this.frame_2551).wait(26).call(this.frame_2577).wait(44).call(this.frame_2621).wait(28).call(this.frame_2649).wait(20).call(this.frame_2669).wait(48).call(this.frame_2717).wait(30).call(this.frame_2747).wait(20).call(this.frame_2767).wait(48).call(this.frame_2815).wait(32).call(this.frame_2847).wait(58).call(this.frame_2905).wait(1).call(this.frame_2906).wait(22).call(this.frame_2928).wait(58).call(this.frame_2986).wait(1).call(this.frame_2987).wait(26).call(this.frame_3013).wait(58).call(this.frame_3071).wait(1).call(this.frame_3072).wait(22).call(this.frame_3094).wait(58).call(this.frame_3152).wait(1).call(this.frame_3153).wait(26).call(this.frame_3179).wait(58).call(this.frame_3237).wait(1).call(this.frame_3238).wait(22).call(this.frame_3260).wait(58).call(this.frame_3318).wait(1).call(this.frame_3319).wait(59).call(this.frame_3378).wait(60).call(this.frame_3438).wait(60).call(this.frame_3498).wait(66));

	// btn_nav_1
	this.mc_nav = new lib.mc_nav();
	this.mc_nav.name = "mc_nav";
	this.mc_nav.setTransform(56,53);
	this.mc_nav.alpha = 0;
	this.mc_nav._off = true;

	this.timeline.addTween(cjs.Tween.get(this.mc_nav).wait(24).to({_off:false},0).to({alpha:1},15).to({_off:true},22).wait(3503));

	// arrow
	this.instance = new lib.arrow();
	this.instance.setTransform(80,662,0.4095,0.5179,0,-90.0017,90);

	this.text = new cjs.Text("Want to see what happens when you choose other choices! Replay here!", "normal 700 12px 'Inter'", "#FFFFFF");
	this.text.lineHeight = 21;
	this.text.lineWidth = 128;
	this.text.parent = this;
	this.text.setTransform(169.75,635.4);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.text_1 = new cjs.Text("Tips #3", "normal 700 17px 'Inter'");
	this.text_1.textAlign = "center";
	this.text_1.lineHeight = 29;
	this.text_1.lineWidth = 90;
	this.text_1.parent = this;
	this.text_1.setTransform(231.55,603.25);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_1);
	}

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#FFFFFF").ss(1,1,1).p("AmpihINTAAQA+AAAsAsQAsAsAAA+IAAAXQAAA+gsAsQgsAsg+AAItTAAQg+AAgsgsQgsgsAAg+IAAgXQAAg+AsgsQAsgsA+AAg");
	this.shape.setTransform(231.55,610.475);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AmpCiQg+AAgsgsQgsgsAAg+IAAgXQAAg+AsgsQAsgsA+AAINTAAQA+AAAsAsQAsAsAAA+IAAAXQAAA+gsAsQgsAsg+AAg");
	this.shape_1.setTransform(231.55,610.475);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#FFFFFF").ss(1,1,1).p("ApSpXISlAAQCWAAAACWIAAODQAACWiWAAIylAAQiWAAAAiWIAAuDQAAiWCWAAg");
	this.shape_2.setTransform(231.575,669.375);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("rgba(102,102,102,0)").s().p("ApSJYQiWAAAAiWIAAuDQAAiWCWAAISlAAQCWAAAACWIAAODQAACWiWAAg");
	this.shape_3.setTransform(231.575,669.375);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape},{t:this.text_1},{t:this.text},{t:this.instance}]},3489).to({state:[]},10).wait(65));

	// btn_replay
	this.btn_replay = new lib.btn_replay();
	this.btn_replay.name = "btn_replay";
	this.btn_replay.setTransform(60.4,724.2);
	this.btn_replay.alpha = 0;
	this.btn_replay._off = true;
	new cjs.ButtonHelper(this.btn_replay, 0, 1, 1);

	this.btn_replay_3 = new lib.btn_replay();
	this.btn_replay_3.name = "btn_replay_3";
	this.btn_replay_3.setTransform(60.4,724.2);
	new cjs.ButtonHelper(this.btn_replay_3, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.btn_replay}]},3479).to({state:[{t:this.btn_replay_3}]},10).to({state:[]},10).to({state:[]},62).wait(3));
	this.timeline.addTween(cjs.Tween.get(this.btn_replay).wait(3479).to({_off:false},0).to({_off:true,alpha:1},10).wait(75));

	// text_2
	this.instance_1 = new lib.Tween181("synched",0);
	this.instance_1.setTransform(514.15,452.9);
	this.instance_1.alpha = 0;
	this.instance_1._off = true;

	this.instance_2 = new lib.Tween182("synched",0);
	this.instance_2.setTransform(514.15,452.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_1}]},3469).to({state:[{t:this.instance_2}]},10).to({state:[]},20).to({state:[]},1).wait(64));
	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(3469).to({_off:false},0).to({_off:true,alpha:1},10).wait(85));

	// text
	this.instance_3 = new lib.Tween179("synched",0);
	this.instance_3.setTransform(511.85,342.35,1.221,2.161,0,0,0,0,0.1);
	this.instance_3.alpha = 0;
	this.instance_3._off = true;

	this.instance_4 = new lib.Tween180("synched",0);
	this.instance_4.setTransform(511.85,342.15);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_3}]},3459).to({state:[{t:this.instance_4}]},10).to({state:[]},30).to({state:[]},1).wait(64));
	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(3459).to({_off:false},0).to({_off:true,regY:0,scaleX:1,scaleY:1,y:342.15,alpha:1},10).wait(95));

	// dialog_box
	this.instance_5 = new lib.dialog_box("synched",0);
	this.instance_5.setTransform(512.15,383.95);
	this.instance_5.alpha = 0;
	this.instance_5._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(3449).to({_off:false},0).to({alpha:1},10).to({_off:true},40).wait(65));

	// arrow
	this.instance_6 = new lib.arrow();
	this.instance_6.setTransform(80,662,0.4095,0.5179,0,-90.0017,90);

	this.text_2 = new cjs.Text("Want to see what happens when you choose other choices! Replay here!", "normal 700 12px 'Inter'", "#FFFFFF");
	this.text_2.lineHeight = 21;
	this.text_2.lineWidth = 128;
	this.text_2.parent = this;
	this.text_2.setTransform(169.75,635.4);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_2);
	}

	this.text_3 = new cjs.Text("Tips #3", "normal 700 17px 'Inter'");
	this.text_3.textAlign = "center";
	this.text_3.lineHeight = 29;
	this.text_3.lineWidth = 90;
	this.text_3.parent = this;
	this.text_3.setTransform(231.55,603.25);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_3);
	}

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f().s("#FFFFFF").ss(1,1,1).p("AmpihINTAAQA+AAAsAsQAsAsAAA+IAAAXQAAA+gsAsQgsAsg+AAItTAAQg+AAgsgsQgsgsAAg+IAAgXQAAg+AsgsQAsgsA+AAg");
	this.shape_4.setTransform(231.55,610.475);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("AmpCiQg+AAgsgsQgsgsAAg+IAAgXQAAg+AsgsQAsgsA+AAINTAAQA+AAAsAsQAsAsAAA+IAAAXQAAA+gsAsQgsAsg+AAg");
	this.shape_5.setTransform(231.55,610.475);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f().s("#FFFFFF").ss(1,1,1).p("ApSpXISlAAQCWAAAACWIAAODQAACWiWAAIylAAQiWAAAAiWIAAuDQAAiWCWAAg");
	this.shape_6.setTransform(231.575,669.375);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("rgba(102,102,102,0)").s().p("ApSJYQiWAAAAiWIAAuDQAAiWCWAAISlAAQCWAAAACWIAAODQAACWiWAAg");
	this.shape_7.setTransform(231.575,669.375);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.text_3},{t:this.text_2},{t:this.instance_6}]},3429).to({state:[]},10).wait(125));

	// btn_replay
	this.btn_replay_1 = new lib.btn_replay();
	this.btn_replay_1.name = "btn_replay_1";
	this.btn_replay_1.setTransform(60.4,724.2);
	this.btn_replay_1.alpha = 0;
	this.btn_replay_1._off = true;
	new cjs.ButtonHelper(this.btn_replay_1, 0, 1, 1);

	this.btn_replay_2 = new lib.btn_replay();
	this.btn_replay_2.name = "btn_replay_2";
	this.btn_replay_2.setTransform(60.4,724.2);
	new cjs.ButtonHelper(this.btn_replay_2, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.btn_replay_1}]},3419).to({state:[{t:this.btn_replay_2}]},10).to({state:[]},10).to({state:[]},124).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.btn_replay_1).wait(3419).to({_off:false},0).to({_off:true,alpha:1},10).wait(135));

	// text_2
	this.instance_7 = new lib.Tween177("synched",0);
	this.instance_7.setTransform(514.15,452.9);
	this.instance_7.alpha = 0;
	this.instance_7._off = true;

	this.instance_8 = new lib.Tween178("synched",0);
	this.instance_8.setTransform(514.15,452.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_7}]},3409).to({state:[{t:this.instance_8}]},10).to({state:[]},20).to({state:[]},5).wait(120));
	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(3409).to({_off:false},0).to({_off:true,alpha:1},10).wait(145));

	// text
	this.instance_9 = new lib.Tween175("synched",0);
	this.instance_9.setTransform(511.85,342.35,1.2438,2.161,0,0,0,0,0.1);
	this.instance_9.alpha = 0;
	this.instance_9._off = true;

	this.instance_10 = new lib.Tween176("synched",0);
	this.instance_10.setTransform(511.85,342.15);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_9}]},3399).to({state:[{t:this.instance_10}]},10).to({state:[]},30).to({state:[]},5).wait(120));
	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(3399).to({_off:false},0).to({_off:true,regY:0,scaleX:1,scaleY:1,y:342.15,alpha:1},10).wait(155));

	// dialog_box
	this.instance_11 = new lib.dialog_box("synched",0);
	this.instance_11.setTransform(512.15,383.95);
	this.instance_11.alpha = 0;
	this.instance_11._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(3389).to({_off:false},0).to({alpha:1},10).to({_off:true},40).wait(125));

	// arrow
	this.text_4 = new cjs.Text("Want to see what happens when you choose other choices! Replay here!", "normal 700 12px 'Inter'", "#FFFFFF");
	this.text_4.lineHeight = 21;
	this.text_4.lineWidth = 128;
	this.text_4.parent = this;
	this.text_4.setTransform(169.75,635.4);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_4);
	}

	this.text_5 = new cjs.Text("Tips #3", "normal 700 17px 'Inter'");
	this.text_5.textAlign = "center";
	this.text_5.lineHeight = 29;
	this.text_5.lineWidth = 90;
	this.text_5.parent = this;
	this.text_5.setTransform(231.55,603.25);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_5);
	}

	this.instance_12 = new lib.CachedBmp_153();
	this.instance_12.setTransform(156.55,593.75,0.5,0.5);

	this.instance_13 = new lib.CachedBmp_152();
	this.instance_13.setTransform(80,662,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_13},{t:this.instance_12},{t:this.text_5},{t:this.text_4}]},3369).to({state:[]},10).wait(185));

	// btn_replay
	this.btn_replay_1_1 = new lib.btn_replay();
	this.btn_replay_1_1.name = "btn_replay_1_1";
	this.btn_replay_1_1.setTransform(60.4,724.2);
	this.btn_replay_1_1.alpha = 0;
	this.btn_replay_1_1._off = true;
	new cjs.ButtonHelper(this.btn_replay_1_1, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.btn_replay_1_1).wait(3359).to({_off:false},0).to({alpha:1},10).to({_off:true},10).wait(185));

	// text_2
	this.instance_14 = new lib.Tween173("synched",0);
	this.instance_14.setTransform(514.15,452.9);
	this.instance_14.alpha = 0;
	this.instance_14._off = true;

	this.instance_15 = new lib.Tween174("synched",0);
	this.instance_15.setTransform(514.15,452.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_14}]},3349).to({state:[{t:this.instance_15}]},10).to({state:[]},20).to({state:[]},6).wait(179));
	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(3349).to({_off:false},0).to({_off:true,alpha:1},10).wait(205));

	// text
	this.instance_16 = new lib.Tween171("synched",0);
	this.instance_16.setTransform(512,342.35,1.2742,2.0306,0,0,0,0.1,0.1);
	this.instance_16.alpha = 0;
	this.instance_16._off = true;

	this.instance_17 = new lib.Tween172("synched",0);
	this.instance_17.setTransform(511.85,342.15);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_16}]},3339).to({state:[{t:this.instance_17}]},10).to({state:[]},30).to({state:[]},6).wait(179));
	this.timeline.addTween(cjs.Tween.get(this.instance_16).wait(3339).to({_off:false},0).to({_off:true,regX:0,regY:0,scaleX:1,scaleY:1,x:511.85,y:342.15,alpha:1},10).wait(215));

	// dialog_box
	this.instance_18 = new lib.dialog_box("synched",0);
	this.instance_18.setTransform(512.15,383.95);
	this.instance_18.alpha = 0;
	this.instance_18._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_18).wait(3329).to({_off:false},0).to({alpha:1},10).to({_off:true},40).wait(185));

	// status
	this.instance_19 = new lib.Tween232("synched",0);
	this.instance_19.setTransform(556.65,-79.35);
	this.instance_19._off = true;

	this.instance_20 = new lib.Tween233("synched",0);
	this.instance_20.setTransform(556.65,128.05);

	this.instance_21 = new lib.Tween234("synched",0);
	this.instance_21.setTransform(556.65,128.05);
	this.instance_21._off = true;

	this.instance_22 = new lib.Tween235("synched",0);
	this.instance_22.setTransform(556.65,-78.35);
	this.instance_22.alpha = 0;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_19}]},3250).to({state:[{t:this.instance_20}]},10).to({state:[{t:this.instance_21}]},24).to({state:[{t:this.instance_22}]},16).to({state:[]},20).wait(244));
	this.timeline.addTween(cjs.Tween.get(this.instance_19).wait(3250).to({_off:false},0).to({_off:true,y:128.05},10).wait(304));
	this.timeline.addTween(cjs.Tween.get(this.instance_21).wait(3284).to({_off:false},0).to({_off:true,y:-78.35,alpha:0},16).wait(264));

	// btn_forward
	this.btn_forward_40 = new lib.btn_forward();
	this.btn_forward_40.name = "btn_forward_40";
	this.btn_forward_40.setTransform(747.45,458.5);
	this.btn_forward_40.alpha = 0;
	this.btn_forward_40._off = true;
	new cjs.ButtonHelper(this.btn_forward_40, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.btn_forward_40).wait(3250).to({_off:false},0).to({alpha:1},10).wait(58).to({_off:true},2).wait(244));

	// btn_three_stat_copy
	this.instance_23 = new lib.Tween103("synched",0);
	this.instance_23.setTransform(694.35,202.5);
	this.instance_23.alpha = 0;
	this.instance_23._off = true;

	this.instance_24 = new lib.Tween104("synched",0);
	this.instance_24.setTransform(694.35,189.55);
	this.instance_24._off = true;

	this.instance_25 = new lib.Tween105("synched",0);
	this.instance_25.setTransform(694.35,184);
	this.instance_25.alpha = 0;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_23}]},3270).to({state:[{t:this.instance_24}]},20).to({state:[{t:this.instance_25}]},10).to({state:[]},20).to({state:[]},10).wait(234));
	this.timeline.addTween(cjs.Tween.get(this.instance_23).wait(3270).to({_off:false},0).to({_off:true,y:189.55,alpha:1},20).wait(274));
	this.timeline.addTween(cjs.Tween.get(this.instance_24).wait(3270).to({_off:false},20).to({_off:true,y:184,alpha:0},10).wait(264));

	// btn_three_result_text_2_copy
	this.instance_26 = new lib.Tween169("synched",0);
	this.instance_26.setTransform(512.35,383.85);
	this.instance_26.alpha = 0;
	this.instance_26._off = true;

	this.instance_27 = new lib.Tween170("synched",0);
	this.instance_27.setTransform(512.35,383.85);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_26}]},3260).to({state:[{t:this.instance_27}]},10).to({state:[]},50).to({state:[]},10).wait(234));
	this.timeline.addTween(cjs.Tween.get(this.instance_26).wait(3260).to({_off:false},0).to({_off:true,alpha:1},10).wait(294));

	// btn_three_result_text_copy
	this.instance_28 = new lib.Tween167("synched",0);
	this.instance_28.setTransform(512.35,383.85);
	this.instance_28.alpha = 0;
	this.instance_28._off = true;

	this.instance_29 = new lib.Tween168("synched",0);
	this.instance_29.setTransform(512.35,383.85);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_28}]},3250).to({state:[{t:this.instance_29}]},10).to({state:[]},60).to({state:[]},10).wait(234));
	this.timeline.addTween(cjs.Tween.get(this.instance_28).wait(3250).to({_off:false},0).to({_off:true,alpha:1},10).wait(304));

	// btn_three_result_copy
	this.instance_30 = new lib.Tween95("synched",0);
	this.instance_30.setTransform(512.25,351.7);
	this.instance_30.alpha = 0;
	this.instance_30._off = true;

	this.instance_31 = new lib.Tween96("synched",0);
	this.instance_31.setTransform(512.25,351.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_30}]},3240).to({state:[{t:this.instance_31}]},10).to({state:[]},70).to({state:[]},10).wait(234));
	this.timeline.addTween(cjs.Tween.get(this.instance_30).wait(3240).to({_off:false},0).to({_off:true,alpha:1},10).wait(314));

	// status
	this.instance_32 = new lib.Tween232("synched",0);
	this.instance_32.setTransform(556.65,-79.35);
	this.instance_32._off = true;

	this.instance_33 = new lib.Tween233("synched",0);
	this.instance_33.setTransform(556.65,128.05);

	this.instance_34 = new lib.Tween234("synched",0);
	this.instance_34.setTransform(556.65,128.05);
	this.instance_34._off = true;

	this.instance_35 = new lib.Tween235("synched",0);
	this.instance_35.setTransform(556.65,-78.35);
	this.instance_35.alpha = 0;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_32}]},3169).to({state:[{t:this.instance_33}]},10).to({state:[{t:this.instance_34}]},25).to({state:[{t:this.instance_35}]},15).to({state:[]},20).wait(325));
	this.timeline.addTween(cjs.Tween.get(this.instance_32).wait(3169).to({_off:false},0).to({_off:true,y:128.05},10).wait(385));
	this.timeline.addTween(cjs.Tween.get(this.instance_34).wait(3204).to({_off:false},0).to({_off:true,y:-78.35,alpha:0},15).wait(345));

	// btn_forward
	this.btn_forward_39 = new lib.btn_forward();
	this.btn_forward_39.name = "btn_forward_39";
	this.btn_forward_39.setTransform(747.45,458.5);
	this.btn_forward_39.alpha = 0;
	this.btn_forward_39._off = true;
	new cjs.ButtonHelper(this.btn_forward_39, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.btn_forward_39).wait(3169).to({_off:false},0).to({alpha:1},10).wait(58).to({_off:true},2).wait(325));

	// btn_three_stat
	this.instance_36 = new lib.Tween103("synched",0);
	this.instance_36.setTransform(694.35,202.5);
	this.instance_36.alpha = 0;
	this.instance_36._off = true;

	this.instance_37 = new lib.Tween104("synched",0);
	this.instance_37.setTransform(694.35,189.55);
	this.instance_37._off = true;

	this.instance_38 = new lib.Tween105("synched",0);
	this.instance_38.setTransform(694.35,184);
	this.instance_38.alpha = 0;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_36}]},3189).to({state:[{t:this.instance_37}]},20).to({state:[{t:this.instance_38}]},10).to({state:[]},20).to({state:[]},51).wait(274));
	this.timeline.addTween(cjs.Tween.get(this.instance_36).wait(3189).to({_off:false},0).to({_off:true,y:189.55,alpha:1},20).wait(355));
	this.timeline.addTween(cjs.Tween.get(this.instance_37).wait(3189).to({_off:false},20).to({_off:true,y:184,alpha:0},10).wait(345));

	// btn_three_result_text_2
	this.instance_39 = new lib.Tween169("synched",0);
	this.instance_39.setTransform(512.35,383.85);
	this.instance_39.alpha = 0;
	this.instance_39._off = true;

	this.instance_40 = new lib.Tween170("synched",0);
	this.instance_40.setTransform(512.35,383.85);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_39}]},3179).to({state:[{t:this.instance_40}]},10).to({state:[]},50).to({state:[]},51).wait(274));
	this.timeline.addTween(cjs.Tween.get(this.instance_39).wait(3179).to({_off:false},0).to({_off:true,alpha:1},10).wait(375));

	// btn_three_result_text
	this.instance_41 = new lib.Tween167("synched",0);
	this.instance_41.setTransform(512.35,383.85);
	this.instance_41.alpha = 0;
	this.instance_41._off = true;

	this.instance_42 = new lib.Tween168("synched",0);
	this.instance_42.setTransform(512.35,383.85);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_41}]},3169).to({state:[{t:this.instance_42}]},10).to({state:[]},60).to({state:[]},51).wait(274));
	this.timeline.addTween(cjs.Tween.get(this.instance_41).wait(3169).to({_off:false},0).to({_off:true,alpha:1},10).wait(385));

	// btn_three_result
	this.instance_43 = new lib.Tween95("synched",0);
	this.instance_43.setTransform(512.25,351.7);
	this.instance_43.alpha = 0;
	this.instance_43._off = true;

	this.instance_44 = new lib.Tween96("synched",0);
	this.instance_44.setTransform(512.25,351.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_43}]},3159).to({state:[{t:this.instance_44}]},10).to({state:[]},70).to({state:[]},51).wait(274));
	this.timeline.addTween(cjs.Tween.get(this.instance_43).wait(3159).to({_off:false},0).to({_off:true,alpha:1},10).wait(395));

	// status
	this.instance_45 = new lib.Tween232("synched",0);
	this.instance_45.setTransform(556.65,-79.35);
	this.instance_45._off = true;

	this.instance_46 = new lib.Tween233("synched",0);
	this.instance_46.setTransform(556.65,128.05);

	this.instance_47 = new lib.Tween234("synched",0);
	this.instance_47.setTransform(556.65,128.05);
	this.instance_47._off = true;

	this.instance_48 = new lib.Tween235("synched",0);
	this.instance_48.setTransform(556.65,-78.35);
	this.instance_48.alpha = 0;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_45}]},3084).to({state:[{t:this.instance_46}]},10).to({state:[{t:this.instance_47}]},25).to({state:[{t:this.instance_48}]},15).to({state:[]},20).wait(410));
	this.timeline.addTween(cjs.Tween.get(this.instance_45).wait(3084).to({_off:false},0).to({_off:true,y:128.05},10).wait(470));
	this.timeline.addTween(cjs.Tween.get(this.instance_47).wait(3119).to({_off:false},0).to({_off:true,y:-78.35,alpha:0},15).wait(430));

	// btn_forward
	this.btn_forward_38 = new lib.btn_forward();
	this.btn_forward_38.name = "btn_forward_38";
	this.btn_forward_38.setTransform(747.45,428.5);
	this.btn_forward_38.alpha = 0;
	this.btn_forward_38._off = true;
	new cjs.ButtonHelper(this.btn_forward_38, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.btn_forward_38).wait(3084).to({_off:false},0).to({alpha:1},10).wait(58).to({_off:true},2).wait(410));

	// btn_two_stat_copy
	this.instance_49 = new lib.Tween97("synched",0);
	this.instance_49.setTransform(732.5,201.7);
	this.instance_49.alpha = 0;
	this.instance_49._off = true;

	this.instance_50 = new lib.Tween98("synched",0);
	this.instance_50.setTransform(732.5,189.55);
	this.instance_50._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_49).wait(3104).to({_off:false},0).to({_off:true,y:189.55,alpha:1},20).wait(440));
	this.timeline.addTween(cjs.Tween.get(this.instance_50).wait(3104).to({_off:false},20).to({y:188.2,alpha:0},10).to({_off:true},20).wait(410));

	// btn_two_result_text_2_copy
	this.instance_51 = new lib.Tween165("synched",0);
	this.instance_51.setTransform(512.35,370);
	this.instance_51.alpha = 0;
	this.instance_51._off = true;

	this.instance_52 = new lib.Tween166("synched",0);
	this.instance_52.setTransform(512.35,370);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_51}]},3094).to({state:[{t:this.instance_52}]},10).to({state:[]},50).to({state:[]},86).wait(324));
	this.timeline.addTween(cjs.Tween.get(this.instance_51).wait(3094).to({_off:false},0).to({_off:true,alpha:1},10).wait(460));

	// btn_two_result_text_copy
	this.instance_53 = new lib.Tween163("synched",0);
	this.instance_53.setTransform(512.35,370);
	this.instance_53.alpha = 0;
	this.instance_53._off = true;

	this.instance_54 = new lib.Tween164("synched",0);
	this.instance_54.setTransform(512.35,370);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_53}]},3084).to({state:[{t:this.instance_54}]},10).to({state:[]},60).to({state:[]},86).wait(324));
	this.timeline.addTween(cjs.Tween.get(this.instance_53).wait(3084).to({_off:false},0).to({_off:true,alpha:1},10).wait(470));

	// btn_two_result_copy
	this.instance_55 = new lib.Tween140("synched",0);
	this.instance_55.setTransform(512.25,335.95);
	this.instance_55.alpha = 0;
	this.instance_55._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_55).wait(3074).to({_off:false},0).to({alpha:1},10).to({_off:true},70).wait(410));

	// status
	this.instance_56 = new lib.Tween232("synched",0);
	this.instance_56.setTransform(556.65,-79.35);
	this.instance_56._off = true;

	this.instance_57 = new lib.Tween233("synched",0);
	this.instance_57.setTransform(556.65,128.05);

	this.instance_58 = new lib.Tween234("synched",0);
	this.instance_58.setTransform(556.65,128.05);
	this.instance_58._off = true;

	this.instance_59 = new lib.Tween235("synched",0);
	this.instance_59.setTransform(556.65,-78.35);
	this.instance_59.alpha = 0;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_56}]},3003).to({state:[{t:this.instance_57}]},10).to({state:[{t:this.instance_58}]},26).to({state:[{t:this.instance_59}]},14).to({state:[]},20).wait(491));
	this.timeline.addTween(cjs.Tween.get(this.instance_56).wait(3003).to({_off:false},0).to({_off:true,y:128.05},10).wait(551));
	this.timeline.addTween(cjs.Tween.get(this.instance_58).wait(3039).to({_off:false},0).to({_off:true,y:-78.35,alpha:0},14).wait(511));

	// btn_forwward
	this.btn_forward_37 = new lib.btn_forward();
	this.btn_forward_37.name = "btn_forward_37";
	this.btn_forward_37.setTransform(747.45,428.5);
	this.btn_forward_37.alpha = 0;
	this.btn_forward_37._off = true;
	new cjs.ButtonHelper(this.btn_forward_37, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.btn_forward_37).wait(3003).to({_off:false},0).to({alpha:1},10).wait(58).to({_off:true},2).wait(491));

	// btn_two_stat
	this.instance_60 = new lib.Tween97("synched",0);
	this.instance_60.setTransform(732.5,201.7);
	this.instance_60.alpha = 0;
	this.instance_60._off = true;

	this.instance_61 = new lib.Tween98("synched",0);
	this.instance_61.setTransform(732.5,189.55);
	this.instance_61._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_60).wait(3023).to({_off:false},0).to({_off:true,y:189.55,alpha:1},20).wait(521));
	this.timeline.addTween(cjs.Tween.get(this.instance_61).wait(3023).to({_off:false},20).to({y:188.2,alpha:0},10).to({_off:true},20).wait(491));

	// btn_two_result_text_2
	this.instance_62 = new lib.Tween165("synched",0);
	this.instance_62.setTransform(512.35,370);
	this.instance_62.alpha = 0;
	this.instance_62._off = true;

	this.instance_63 = new lib.Tween166("synched",0);
	this.instance_63.setTransform(512.35,370);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_62}]},3013).to({state:[{t:this.instance_63}]},10).to({state:[]},50).to({state:[]},86).wait(405));
	this.timeline.addTween(cjs.Tween.get(this.instance_62).wait(3013).to({_off:false},0).to({_off:true,alpha:1},10).wait(541));

	// btn_two_result_text
	this.instance_64 = new lib.Tween163("synched",0);
	this.instance_64.setTransform(512.35,370);
	this.instance_64.alpha = 0;
	this.instance_64._off = true;

	this.instance_65 = new lib.Tween164("synched",0);
	this.instance_65.setTransform(512.35,370);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_64}]},3003).to({state:[{t:this.instance_65}]},10).to({state:[]},60).to({state:[]},86).wait(405));
	this.timeline.addTween(cjs.Tween.get(this.instance_64).wait(3003).to({_off:false},0).to({_off:true,alpha:1},10).wait(551));

	// btn_two_result
	this.instance_66 = new lib.Tween140("synched",0);
	this.instance_66.setTransform(512.25,335.95);
	this.instance_66.alpha = 0;
	this.instance_66._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_66).wait(2993).to({_off:false},0).to({alpha:1},10).to({_off:true},70).wait(491));

	// status
	this.instance_67 = new lib.Tween232("synched",0);
	this.instance_67.setTransform(556.65,-79.35);
	this.instance_67._off = true;

	this.instance_68 = new lib.Tween233("synched",0);
	this.instance_68.setTransform(556.65,128.05);

	this.instance_69 = new lib.Tween234("synched",0);
	this.instance_69.setTransform(556.65,128.05);
	this.instance_69._off = true;

	this.instance_70 = new lib.Tween235("synched",0);
	this.instance_70.setTransform(556.65,-78.35);
	this.instance_70.alpha = 0;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_67}]},2918).to({state:[{t:this.instance_68}]},10).to({state:[{t:this.instance_69}]},26).to({state:[{t:this.instance_70}]},14).to({state:[]},20).wait(576));
	this.timeline.addTween(cjs.Tween.get(this.instance_67).wait(2918).to({_off:false},0).to({_off:true,y:128.05},10).wait(636));
	this.timeline.addTween(cjs.Tween.get(this.instance_69).wait(2954).to({_off:false},0).to({_off:true,y:-78.35,alpha:0},14).wait(596));

	// btn_forward
	this.btn_forward_36 = new lib.btn_forward();
	this.btn_forward_36.name = "btn_forward_36";
	this.btn_forward_36.setTransform(747.45,432.5);
	this.btn_forward_36.alpha = 0;
	this.btn_forward_36._off = true;
	new cjs.ButtonHelper(this.btn_forward_36, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.btn_forward_36).wait(2918).to({_off:false},0).to({alpha:1},10).wait(58).to({_off:true},2).wait(576));

	// btn_one_stat_copy
	this.instance_71 = new lib.Tween87("synched",0);
	this.instance_71.setTransform(715.1,201.75);
	this.instance_71.alpha = 0;
	this.instance_71._off = true;

	this.instance_72 = new lib.Tween88("synched",0);
	this.instance_72.setTransform(715.1,189.55);
	this.instance_72._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_71).wait(2938).to({_off:false},0).to({_off:true,y:189.55,alpha:1},20).wait(606));
	this.timeline.addTween(cjs.Tween.get(this.instance_72).wait(2938).to({_off:false},20).to({y:185.85,alpha:0},10).to({_off:true},20).wait(576));

	// btn_one_result_text_2_copy
	this.instance_73 = new lib.Tween161("synched",0);
	this.instance_73.setTransform(512.35,370);
	this.instance_73.alpha = 0;
	this.instance_73._off = true;

	this.instance_74 = new lib.Tween162("synched",0);
	this.instance_74.setTransform(512.35,370);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_73}]},2928).to({state:[{t:this.instance_74}]},10).to({state:[]},50).to({state:[]},171).wait(405));
	this.timeline.addTween(cjs.Tween.get(this.instance_73).wait(2928).to({_off:false},0).to({_off:true,alpha:1},10).wait(626));

	// btn_one_result_text_copy
	this.instance_75 = new lib.Tween159("synched",0);
	this.instance_75.setTransform(512.35,370);
	this.instance_75.alpha = 0;
	this.instance_75._off = true;

	this.instance_76 = new lib.Tween160("synched",0);
	this.instance_76.setTransform(512.35,370);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_75}]},2918).to({state:[{t:this.instance_76}]},10).to({state:[]},60).to({state:[]},171).wait(405));
	this.timeline.addTween(cjs.Tween.get(this.instance_75).wait(2918).to({_off:false},0).to({_off:true,alpha:1},10).wait(636));

	// btn_one_result_copy
	this.instance_77 = new lib.Tween79("synched",0);
	this.instance_77.setTransform(512.25,337.7);
	this.instance_77.alpha = 0;
	this.instance_77._off = true;

	this.instance_78 = new lib.Tween80("synched",0);
	this.instance_78.setTransform(512.25,337.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_77}]},2908).to({state:[{t:this.instance_78}]},10).to({state:[]},70).to({state:[]},171).wait(405));
	this.timeline.addTween(cjs.Tween.get(this.instance_77).wait(2908).to({_off:false},0).to({_off:true,alpha:1},10).wait(646));

	// status
	this.instance_79 = new lib.Tween232("synched",0);
	this.instance_79.setTransform(556.65,-79.35);
	this.instance_79._off = true;

	this.instance_80 = new lib.Tween233("synched",0);
	this.instance_80.setTransform(556.65,128.05);

	this.instance_81 = new lib.Tween234("synched",0);
	this.instance_81.setTransform(556.65,128.05);
	this.instance_81._off = true;

	this.instance_82 = new lib.Tween235("synched",0);
	this.instance_82.setTransform(556.65,-78.35);
	this.instance_82.alpha = 0;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_79}]},2837).to({state:[{t:this.instance_80}]},10).to({state:[{t:this.instance_81}]},25).to({state:[{t:this.instance_82}]},15).to({state:[]},20).wait(657));
	this.timeline.addTween(cjs.Tween.get(this.instance_79).wait(2837).to({_off:false},0).to({_off:true,y:128.05},10).wait(717));
	this.timeline.addTween(cjs.Tween.get(this.instance_81).wait(2872).to({_off:false},0).to({_off:true,y:-78.35,alpha:0},15).wait(677));

	// btn_forward
	this.btn_forward_35 = new lib.btn_forward();
	this.btn_forward_35.name = "btn_forward_35";
	this.btn_forward_35.setTransform(747.45,432.5);
	this.btn_forward_35.alpha = 0;
	this.btn_forward_35._off = true;
	new cjs.ButtonHelper(this.btn_forward_35, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.btn_forward_35).wait(2837).to({_off:false},0).to({alpha:1},10).wait(58).to({_off:true},2).wait(657));

	// btn_one_stat
	this.instance_83 = new lib.Tween87("synched",0);
	this.instance_83.setTransform(715.1,201.75);
	this.instance_83.alpha = 0;
	this.instance_83._off = true;

	this.instance_84 = new lib.Tween88("synched",0);
	this.instance_84.setTransform(715.1,189.55);
	this.instance_84._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_83).wait(2857).to({_off:false},0).to({_off:true,y:189.55,alpha:1},20).wait(687));
	this.timeline.addTween(cjs.Tween.get(this.instance_84).wait(2857).to({_off:false},20).to({y:185.85,alpha:0},10).to({_off:true},20).wait(657));

	// btn_one_result_text_2
	this.instance_85 = new lib.Tween161("synched",0);
	this.instance_85.setTransform(512.35,370);
	this.instance_85.alpha = 0;
	this.instance_85._off = true;

	this.instance_86 = new lib.Tween162("synched",0);
	this.instance_86.setTransform(512.35,370);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_85}]},2847).to({state:[{t:this.instance_86}]},10).to({state:[]},50).to({state:[]},171).wait(486));
	this.timeline.addTween(cjs.Tween.get(this.instance_85).wait(2847).to({_off:false},0).to({_off:true,alpha:1},10).wait(707));

	// btn_one_result_text
	this.instance_87 = new lib.Tween159("synched",0);
	this.instance_87.setTransform(512.35,370);
	this.instance_87.alpha = 0;
	this.instance_87._off = true;

	this.instance_88 = new lib.Tween160("synched",0);
	this.instance_88.setTransform(512.35,370);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_87}]},2837).to({state:[{t:this.instance_88}]},10).to({state:[]},60).to({state:[]},171).wait(486));
	this.timeline.addTween(cjs.Tween.get(this.instance_87).wait(2837).to({_off:false},0).to({_off:true,alpha:1},10).wait(717));

	// btn_one_result
	this.instance_89 = new lib.Tween79("synched",0);
	this.instance_89.setTransform(512.25,337.7);
	this.instance_89.alpha = 0;
	this.instance_89._off = true;

	this.instance_90 = new lib.Tween80("synched",0);
	this.instance_90.setTransform(512.25,337.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_89}]},2827).to({state:[{t:this.instance_90}]},10).to({state:[]},70).to({state:[]},171).wait(486));
	this.timeline.addTween(cjs.Tween.get(this.instance_89).wait(2827).to({_off:false},0).to({_off:true,alpha:1},10).wait(727));

	// btn_three
	this.btn_scene_3_3_female = new lib.btn_scene_3_3_female();
	this.btn_scene_3_3_female.name = "btn_scene_3_3_female";
	this.btn_scene_3_3_female.setTransform(316.6,590.55);
	this.btn_scene_3_3_female.alpha = 0;
	this.btn_scene_3_3_female._off = true;
	new cjs.ButtonHelper(this.btn_scene_3_3_female, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.btn_scene_3_3_female).wait(2796).to({_off:false},0).to({y:650.15,alpha:1},10).wait(9).to({_off:true},1).wait(748));

	// btn_two
	this.instance_91 = new lib.btn_scene_3_2();
	this.instance_91.setTransform(316.6,533.55);
	this.instance_91.alpha = 0;
	this.instance_91._off = true;
	new cjs.ButtonHelper(this.instance_91, 0, 1, 1);

	this.btn_female_scene_3_2 = new lib.btn_scene_3_2();
	this.btn_female_scene_3_2.name = "btn_female_scene_3_2";
	this.btn_female_scene_3_2.setTransform(316.6,590.55);
	new cjs.ButtonHelper(this.btn_female_scene_3_2, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_91}]},2786).to({state:[{t:this.btn_female_scene_3_2}]},10).to({state:[{t:this.btn_female_scene_3_2}]},19).to({state:[]},1).to({state:[]},11).wait(737));
	this.timeline.addTween(cjs.Tween.get(this.instance_91).wait(2786).to({_off:false},0).to({_off:true,y:590.55,alpha:1},10).wait(768));

	// btn_one
	this.instance_92 = new lib.btn_scene_3_1();
	this.instance_92.setTransform(316.6,492.7);
	this.instance_92.alpha = 0;
	this.instance_92._off = true;
	new cjs.ButtonHelper(this.instance_92, 0, 1, 1);

	this.btn_female_scene_3_1 = new lib.btn_scene_3_1();
	this.btn_female_scene_3_1.name = "btn_female_scene_3_1";
	this.btn_female_scene_3_1.setTransform(316.6,533.55);
	new cjs.ButtonHelper(this.btn_female_scene_3_1, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_92}]},2777).to({state:[{t:this.btn_female_scene_3_1}]},9).to({state:[{t:this.btn_female_scene_3_1}]},29).to({state:[]},1).to({state:[]},11).wait(737));
	this.timeline.addTween(cjs.Tween.get(this.instance_92).wait(2777).to({_off:false},0).to({_off:true,y:533.55,alpha:1},9).wait(778));

	// you_dialogue_1
	this.instance_93 = new lib.Tween61("synched",0);
	this.instance_93.setTransform(315.1,493.7);
	this.instance_93.alpha = 0;
	this.instance_93._off = true;

	this.instance_94 = new lib.Tween62("synched",0);
	this.instance_94.setTransform(315.1,493.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_93}]},2768).to({state:[{t:this.instance_94}]},9).to({state:[]},39).to({state:[]},11).wait(737));
	this.timeline.addTween(cjs.Tween.get(this.instance_93).wait(2768).to({_off:false},0).to({_off:true,alpha:1},9).wait(787));

	// you_dialogue
	this.text_6 = new cjs.Text("YOU", "normal 600 28px 'Playfair Display'", "#FFFFFF");
	this.text_6.textAlign = "center";
	this.text_6.lineHeight = 41;
	this.text_6.lineWidth = 153;
	this.text_6.parent = this;
	this.text_6.setTransform(414.5,428.75);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text_6);
	}
	this.text_6._off = true;

	this.timeline.addTween(cjs.Tween.get(this.text_6).wait(2768).to({_off:false},0).to({_off:true},48).wait(748));

	// you_dialogue_box
	this.instance_95 = new lib.CachedBmp_197();
	this.instance_95.setTransform(164.75,422.9,0.5,0.5);

	this.instance_96 = new lib.CachedBmp_182();
	this.instance_96.setTransform(99,416.75,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_96},{t:this.instance_95}]},2768).to({state:[]},48).to({state:[]},11).wait(737));

	// you_female
	this.instance_97 = new lib.Tween42("synched",0);
	this.instance_97.setTransform(201.5,363.7);
	this.instance_97._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_97).wait(2768).to({_off:false},0).to({_off:true},48).wait(748));

	// btn_forward
	this.btn_forward_34 = new lib.btn_forward();
	this.btn_forward_34.name = "btn_forward_34";
	this.btn_forward_34.setTransform(501.65,568.95);
	this.btn_forward_34.alpha = 0;
	this.btn_forward_34._off = true;
	new cjs.ButtonHelper(this.btn_forward_34, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.btn_forward_34).wait(2736).to({_off:false},0).to({alpha:1},11).to({_off:true},21).wait(796));

	// you_dialogue_1
	this.instance_98 = new lib.Tween157("synched",0);
	this.instance_98.setTransform(315.1,527.3);
	this.instance_98.alpha = 0;
	this.instance_98._off = true;

	this.instance_99 = new lib.Tween158("synched",0);
	this.instance_99.setTransform(315.1,527.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_98}]},2747).to({state:[{t:this.instance_99}]},9).to({state:[]},12).to({state:[]},59).wait(737));
	this.timeline.addTween(cjs.Tween.get(this.instance_98).wait(2747).to({_off:false},0).to({_off:true,alpha:1},9).wait(808));

	// you_dialogue
	this.text_7 = new cjs.Text("YOU", "normal 600 28px 'Playfair Display'", "#FFFFFF");
	this.text_7.textAlign = "center";
	this.text_7.lineHeight = 41;
	this.text_7.lineWidth = 153;
	this.text_7.parent = this;
	this.text_7.setTransform(414.5,428.75);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text_7);
	}
	this.text_7._off = true;

	this.timeline.addTween(cjs.Tween.get(this.text_7).wait(2736).to({_off:false},0).to({_off:true},32).wait(796));

	// you_dialogue_box
	this.instance_100 = new lib.CachedBmp_197();
	this.instance_100.setTransform(164.75,422.9,0.5,0.5);

	this.instance_101 = new lib.CachedBmp_184();
	this.instance_101.setTransform(99,416.75,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_101},{t:this.instance_100}]},2736).to({state:[]},32).to({state:[]},59).wait(737));

	// you_female
	this.instance_102 = new lib.Tween42("synched",0);
	this.instance_102.setTransform(-3.5,523.75,0.4891,0.482);
	this.instance_102.alpha = 0;
	this.instance_102._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_102).wait(2725).to({_off:false},0).to({scaleX:1,scaleY:1,x:201.5,y:363.7,alpha:1},11).to({_off:true},32).wait(796));

	// btn_three
	this.btn_scene_3_3 = new lib.btn_scene_3_3();
	this.btn_scene_3_3.name = "btn_scene_3_3";
	this.btn_scene_3_3.setTransform(316.6,590.55);
	this.btn_scene_3_3.alpha = 0;
	this.btn_scene_3_3._off = true;
	new cjs.ButtonHelper(this.btn_scene_3_3, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.btn_scene_3_3).wait(2698).to({_off:false},0).to({y:648.15,alpha:1},10).wait(9).to({_off:true},1).wait(846));

	// btn_two
	this.instance_103 = new lib.btn_scene_3_2();
	this.instance_103.setTransform(316.6,533.55);
	this.instance_103.alpha = 0;
	this.instance_103._off = true;
	new cjs.ButtonHelper(this.instance_103, 0, 1, 1);

	this.btn_scene_3_2 = new lib.btn_scene_3_2();
	this.btn_scene_3_2.name = "btn_scene_3_2";
	this.btn_scene_3_2.setTransform(316.6,590.55);
	new cjs.ButtonHelper(this.btn_scene_3_2, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_103}]},2688).to({state:[{t:this.btn_scene_3_2}]},10).to({state:[{t:this.btn_scene_3_2}]},19).to({state:[]},1).to({state:[]},109).wait(737));
	this.timeline.addTween(cjs.Tween.get(this.instance_103).wait(2688).to({_off:false},0).to({_off:true,y:590.55,alpha:1},10).wait(866));

	// btn_one
	this.instance_104 = new lib.btn_scene_3_1();
	this.instance_104.setTransform(316.6,492.7);
	this.instance_104.alpha = 0;
	this.instance_104._off = true;
	new cjs.ButtonHelper(this.instance_104, 0, 1, 1);

	this.btn_scene_3_1 = new lib.btn_scene_3_1();
	this.btn_scene_3_1.name = "btn_scene_3_1";
	this.btn_scene_3_1.setTransform(316.6,533.55);
	new cjs.ButtonHelper(this.btn_scene_3_1, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_104}]},2679).to({state:[{t:this.btn_scene_3_1}]},9).to({state:[{t:this.btn_scene_3_1}]},29).to({state:[]},1).to({state:[]},109).wait(737));
	this.timeline.addTween(cjs.Tween.get(this.instance_104).wait(2679).to({_off:false},0).to({_off:true,y:533.55,alpha:1},9).wait(876));

	// you_dialogue_1
	this.instance_105 = new lib.Tween61("synched",0);
	this.instance_105.setTransform(315.1,493.7);
	this.instance_105.alpha = 0;
	this.instance_105._off = true;

	this.instance_106 = new lib.Tween62("synched",0);
	this.instance_106.setTransform(315.1,493.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_105}]},2670).to({state:[{t:this.instance_106}]},9).to({state:[]},39).to({state:[]},109).wait(737));
	this.timeline.addTween(cjs.Tween.get(this.instance_105).wait(2670).to({_off:false},0).to({_off:true,alpha:1},9).wait(885));

	// you_dialogue
	this.text_8 = new cjs.Text("YOU", "normal 600 28px 'Playfair Display'", "#FFFFFF");
	this.text_8.textAlign = "center";
	this.text_8.lineHeight = 41;
	this.text_8.lineWidth = 153;
	this.text_8.parent = this;
	this.text_8.setTransform(414.5,428.75);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text_8);
	}
	this.text_8._off = true;

	this.timeline.addTween(cjs.Tween.get(this.text_8).wait(2670).to({_off:false},0).to({_off:true},48).wait(846));

	// you_dialogue_box
	this.instance_107 = new lib.CachedBmp_197();
	this.instance_107.setTransform(164.75,422.9,0.5,0.5);

	this.instance_108 = new lib.CachedBmp_182();
	this.instance_108.setTransform(99,416.75,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_108},{t:this.instance_107}]},2670).to({state:[]},48).to({state:[]},109).wait(737));

	// you_male
	this.instance_109 = new lib.Tween38("synched",0);
	this.instance_109.setTransform(201.5,363.65);
	this.instance_109._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_109).wait(2670).to({_off:false},0).to({_off:true},48).wait(846));

	// btn_forward
	this.btn_forward_33 = new lib.btn_forward();
	this.btn_forward_33.name = "btn_forward_33";
	this.btn_forward_33.setTransform(499.5,569.7);
	this.btn_forward_33.alpha = 0;
	this.btn_forward_33._off = true;
	new cjs.ButtonHelper(this.btn_forward_33, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.btn_forward_33).wait(2638).to({_off:false},0).to({alpha:1},11).to({_off:true},21).wait(894));

	// you_dialogue_1
	this.instance_110 = new lib.Tween157("synched",0);
	this.instance_110.setTransform(315.1,527.3);
	this.instance_110.alpha = 0;
	this.instance_110._off = true;

	this.instance_111 = new lib.Tween158("synched",0);
	this.instance_111.setTransform(315.1,527.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_110}]},2649).to({state:[{t:this.instance_111}]},9).to({state:[]},12).to({state:[]},157).wait(737));
	this.timeline.addTween(cjs.Tween.get(this.instance_110).wait(2649).to({_off:false},0).to({_off:true,alpha:1},9).wait(906));

	// you_dialogue
	this.text_9 = new cjs.Text("YOU", "normal 600 28px 'Playfair Display'", "#FFFFFF");
	this.text_9.textAlign = "center";
	this.text_9.lineHeight = 41;
	this.text_9.lineWidth = 153;
	this.text_9.parent = this;
	this.text_9.setTransform(414.5,428.75);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text_9);
	}
	this.text_9._off = true;

	this.timeline.addTween(cjs.Tween.get(this.text_9).wait(2638).to({_off:false},0).to({_off:true},32).wait(894));

	// you_dialogue_box
	this.instance_112 = new lib.CachedBmp_197();
	this.instance_112.setTransform(164.75,422.9,0.5,0.5);

	this.instance_113 = new lib.CachedBmp_184();
	this.instance_113.setTransform(99,416.75,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_113},{t:this.instance_112}]},2638).to({state:[]},32).to({state:[]},157).wait(737));

	// you_male
	this.instance_114 = new lib.Tween38("synched",0);
	this.instance_114.setTransform(-40.55,503.75,0.5866,0.5508,0,0,0,0,0.1);
	this.instance_114.alpha = 0;
	this.instance_114._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_114).wait(2627).to({_off:false},0).to({regY:0,scaleX:1,scaleY:1,x:201.5,y:363.65,alpha:1},11).to({_off:true},32).wait(894));

	// btn_forward
	this.btn_forward_32 = new lib.btn_forward();
	this.btn_forward_32.name = "btn_forward_32";
	this.btn_forward_32.setTransform(834.85,651.75);
	this.btn_forward_32.alpha = 0;
	this.btn_forward_32._off = true;
	new cjs.ButtonHelper(this.btn_forward_32, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.btn_forward_32).wait(2567).to({_off:false},0).to({alpha:1},10).to({_off:true},45).wait(942));

	// dialogue_2
	this.instance_115 = new lib.Tween220("synched",0);
	this.instance_115.setTransform(650.95,573.2);
	this.instance_115.alpha = 0;
	this.instance_115._off = true;

	this.instance_116 = new lib.Tween221("synched",0);
	this.instance_116.setTransform(650.95,573.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_115}]},2597).to({state:[{t:this.instance_116}]},10).to({state:[]},15).to({state:[]},1).wait(941));
	this.timeline.addTween(cjs.Tween.get(this.instance_115).wait(2597).to({_off:false},0).to({_off:true,alpha:1},10).wait(957));

	// dialogue_1
	this.instance_117 = new lib.Tween222("synched",0);
	this.instance_117.setTransform(650.95,573.2);
	this.instance_117.alpha = 0;
	this.instance_117._off = true;

	this.instance_118 = new lib.Tween223("synched",0);
	this.instance_118.setTransform(650.95,573.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_117}]},2587).to({state:[{t:this.instance_118}]},10).to({state:[]},25).to({state:[]},1).wait(941));
	this.timeline.addTween(cjs.Tween.get(this.instance_117).wait(2587).to({_off:false},0).to({_off:true,alpha:1},10).wait(967));

	// dialogue_copy
	this.text_10 = new cjs.Text("LIGHTMAN", "normal 600 28px 'Playfair Display'", "#FFFFFF");
	this.text_10.lineHeight = 41;
	this.text_10.lineWidth = 153;
	this.text_10.parent = this;
	this.text_10.setTransform(474,428.75);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text_10);
	}
	this.text_10._off = true;

	this.timeline.addTween(cjs.Tween.get(this.text_10).wait(2577).to({_off:false},0).to({_off:true},45).wait(942));

	// first_dialogue_copy
	this.instance_119 = new lib.CachedBmp_197();
	this.instance_119.setTransform(732.9,423.2,0.5,0.5);

	this.instance_120 = new lib.CachedBmp_196();
	this.instance_120.setTransform(434.15,413.75,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_120},{t:this.instance_119}]},2567).to({state:[]},55).to({state:[]},1).wait(941));

	// first_character_copy
	this.instance_121 = new lib.mc_lightman();
	this.instance_121.setTransform(1020.95,486.45,0.2541,0.2412);
	this.instance_121.alpha = 0;
	this.instance_121._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_121).wait(2557).to({_off:false},0).to({scaleX:1,scaleY:1,x:775.5,y:363.7,alpha:1},10).to({_off:true},55).wait(942));

	// Layer_34
	this.btn_forward_31 = new lib.btn_forward();
	this.btn_forward_31.name = "btn_forward_31";
	this.btn_forward_31.setTransform(744.8,443.5);
	this.btn_forward_31.alpha = 0;
	this.btn_forward_31._off = true;
	new cjs.ButtonHelper(this.btn_forward_31, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.btn_forward_31).wait(2507).to({_off:false},0).to({alpha:1},10).to({_off:true},35).wait(1012));

	// text_2
	this.instance_122 = new lib.Tween214("synched",0);
	this.instance_122.setTransform(514.15,420.1);
	this.instance_122.alpha = 0;
	this.instance_122._off = true;

	this.instance_123 = new lib.Tween215("synched",0);
	this.instance_123.setTransform(514.15,420.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_122}]},2517).to({state:[{t:this.instance_123}]},10).to({state:[]},25).to({state:[]},71).wait(941));
	this.timeline.addTween(cjs.Tween.get(this.instance_122).wait(2517).to({_off:false},0).to({_off:true,alpha:1},10).wait(1037));

	// text
	this.instance_124 = new lib.Tween216("synched",0);
	this.instance_124.setTransform(514.15,420.1);
	this.instance_124.alpha = 0;
	this.instance_124._off = true;

	this.instance_125 = new lib.Tween217("synched",0);
	this.instance_125.setTransform(514.15,420.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_124}]},2507).to({state:[{t:this.instance_125}]},10).to({state:[]},35).to({state:[]},71).wait(941));
	this.timeline.addTween(cjs.Tween.get(this.instance_124).wait(2507).to({_off:false},0).to({_off:true,alpha:1},10).wait(1047));

	// dialog_box
	this.instance_126 = new lib.Tween218("synched",0);
	this.instance_126.setTransform(512.25,343.95);
	this.instance_126.alpha = 0;
	this.instance_126._off = true;

	this.instance_127 = new lib.Tween219("synched",0);
	this.instance_127.setTransform(512.25,343.95);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_126}]},2497).to({state:[{t:this.instance_127}]},10).to({state:[]},45).to({state:[]},71).wait(941));
	this.timeline.addTween(cjs.Tween.get(this.instance_126).wait(2497).to({_off:false},0).to({_off:true,alpha:1},10).wait(1057));

	// btn_foward
	this.btn_forward_30 = new lib.btn_forward();
	this.btn_forward_30.name = "btn_forward_30";
	this.btn_forward_30.setTransform(832.85,651.6);
	this.btn_forward_30._off = true;
	new cjs.ButtonHelper(this.btn_forward_30, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.btn_forward_30).wait(2437).to({_off:false},0).wait(10).to({_off:true},45).wait(1072));

	// dialogue_2
	this.instance_128 = new lib.Tween220("synched",0);
	this.instance_128.setTransform(650.95,573.2);
	this.instance_128.alpha = 0;
	this.instance_128._off = true;

	this.instance_129 = new lib.Tween221("synched",0);
	this.instance_129.setTransform(650.95,573.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_128}]},2467).to({state:[{t:this.instance_129}]},10).to({state:[]},15).to({state:[]},131).wait(941));
	this.timeline.addTween(cjs.Tween.get(this.instance_128).wait(2467).to({_off:false},0).to({_off:true,alpha:1},10).wait(1087));

	// dialogue_1
	this.instance_130 = new lib.Tween222("synched",0);
	this.instance_130.setTransform(650.95,573.2);
	this.instance_130.alpha = 0;
	this.instance_130._off = true;

	this.instance_131 = new lib.Tween223("synched",0);
	this.instance_131.setTransform(650.95,573.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_130}]},2457).to({state:[{t:this.instance_131}]},10).to({state:[]},25).to({state:[]},131).wait(941));
	this.timeline.addTween(cjs.Tween.get(this.instance_130).wait(2457).to({_off:false},0).to({_off:true,alpha:1},10).wait(1097));

	// dialogue
	this.text_11 = new cjs.Text("LIGHTMAN", "normal 600 28px 'Playfair Display'", "#FFFFFF");
	this.text_11.lineHeight = 41;
	this.text_11.lineWidth = 153;
	this.text_11.parent = this;
	this.text_11.setTransform(474,428.75);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text_11);
	}
	this.text_11._off = true;

	this.timeline.addTween(cjs.Tween.get(this.text_11).wait(2447).to({_off:false},0).to({_off:true},45).wait(1072));

	// first_dialogue
	this.instance_132 = new lib.CachedBmp_197();
	this.instance_132.setTransform(732.9,423.2,0.5,0.5);

	this.instance_133 = new lib.CachedBmp_196();
	this.instance_133.setTransform(434.15,413.75,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_133},{t:this.instance_132}]},2437).to({state:[]},55).to({state:[]},131).wait(941));

	// first_character
	this.instance_134 = new lib.mc_lightman();
	this.instance_134.setTransform(1020.95,486.45,0.2541,0.2412);
	this.instance_134.alpha = 0;
	this.instance_134._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_134).wait(2427).to({_off:false},0).to({scaleX:1,scaleY:1,x:775.5,y:363.7,alpha:1},10).to({_off:true},55).wait(1072));

	// btn_forward
	this.btn_forward_29 = new lib.btn_forward();
	this.btn_forward_29.name = "btn_forward_29";
	this.btn_forward_29.setTransform(744.8,441.5);
	this.btn_forward_29.alpha = 0;
	this.btn_forward_29._off = true;
	new cjs.ButtonHelper(this.btn_forward_29, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.btn_forward_29).wait(2377).to({_off:false},0).to({alpha:1},10).to({_off:true},35).wait(1142));

	// text_2
	this.instance_135 = new lib.Tween214("synched",0);
	this.instance_135.setTransform(514.15,420.1);
	this.instance_135.alpha = 0;
	this.instance_135._off = true;

	this.instance_136 = new lib.Tween215("synched",0);
	this.instance_136.setTransform(514.15,420.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_135}]},2387).to({state:[{t:this.instance_136}]},10).to({state:[]},25).to({state:[]},201).wait(941));
	this.timeline.addTween(cjs.Tween.get(this.instance_135).wait(2387).to({_off:false},0).to({_off:true,alpha:1},10).wait(1167));

	// text
	this.instance_137 = new lib.Tween216("synched",0);
	this.instance_137.setTransform(514.15,420.1);
	this.instance_137.alpha = 0;
	this.instance_137._off = true;

	this.instance_138 = new lib.Tween217("synched",0);
	this.instance_138.setTransform(514.15,420.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_137}]},2377).to({state:[{t:this.instance_138}]},10).to({state:[]},35).to({state:[]},201).wait(941));
	this.timeline.addTween(cjs.Tween.get(this.instance_137).wait(2377).to({_off:false},0).to({_off:true,alpha:1},10).wait(1177));

	// dialog_box
	this.instance_139 = new lib.Tween218("synched",0);
	this.instance_139.setTransform(512.25,343.95);
	this.instance_139.alpha = 0;
	this.instance_139._off = true;

	this.instance_140 = new lib.Tween219("synched",0);
	this.instance_140.setTransform(512.25,343.95);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_139}]},2367).to({state:[{t:this.instance_140}]},10).to({state:[]},45).to({state:[]},201).wait(941));
	this.timeline.addTween(cjs.Tween.get(this.instance_139).wait(2367).to({_off:false},0).to({_off:true,alpha:1},10).wait(1187));

	// status
	this.instance_141 = new lib.Tween228("synched",0);
	this.instance_141.setTransform(556.65,-91.35);
	this.instance_141.alpha = 0;
	this.instance_141._off = true;

	this.instance_142 = new lib.Tween229("synched",0);
	this.instance_142.setTransform(556.65,128.05);

	this.instance_143 = new lib.Tween230("synched",0);
	this.instance_143.setTransform(556.65,128.05);
	this.instance_143._off = true;

	this.instance_144 = new lib.Tween231("synched",0);
	this.instance_144.setTransform(556.65,-60.35);
	this.instance_144.alpha = 0;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_141}]},2277).to({state:[{t:this.instance_142}]},10).to({state:[{t:this.instance_143}]},22).to({state:[{t:this.instance_144}]},18).to({state:[]},20).wait(1217));
	this.timeline.addTween(cjs.Tween.get(this.instance_141).wait(2277).to({_off:false},0).to({_off:true,y:128.05,alpha:1},10).wait(1277));
	this.timeline.addTween(cjs.Tween.get(this.instance_143).wait(2309).to({_off:false},0).to({_off:true,y:-60.35,alpha:0},18).wait(1237));

	// btn_forward
	this.btn_forward_28 = new lib.btn_forward();
	this.btn_forward_28.name = "btn_forward_28";
	this.btn_forward_28.setTransform(748.8,462.55);
	this.btn_forward_28.alpha = 0;
	this.btn_forward_28._off = true;
	new cjs.ButtonHelper(this.btn_forward_28, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.btn_forward_28).wait(2277).to({_off:false},0).to({alpha:1},10).to({_off:true},60).wait(1217));

	// btn_three_stat_copy
	this.instance_145 = new lib.Tween103("synched",0);
	this.instance_145.setTransform(694.35,202.5);
	this.instance_145.alpha = 0;
	this.instance_145._off = true;

	this.instance_146 = new lib.Tween104("synched",0);
	this.instance_146.setTransform(694.35,189.55);
	this.instance_146._off = true;

	this.instance_147 = new lib.Tween105("synched",0);
	this.instance_147.setTransform(694.35,184);
	this.instance_147.alpha = 0;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_145}]},2297).to({state:[{t:this.instance_146}]},20).to({state:[{t:this.instance_147}]},10).to({state:[]},20).to({state:[]},6).wait(1211));
	this.timeline.addTween(cjs.Tween.get(this.instance_145).wait(2297).to({_off:false},0).to({_off:true,y:189.55,alpha:1},20).wait(1247));
	this.timeline.addTween(cjs.Tween.get(this.instance_146).wait(2297).to({_off:false},20).to({_off:true,y:184,alpha:0},10).wait(1237));

	// btn_three_result_text_2_copy
	this.instance_148 = new lib.Tween147("synched",0);
	this.instance_148.setTransform(512.35,383.85);
	this.instance_148.alpha = 0;
	this.instance_148._off = true;

	this.instance_149 = new lib.Tween148("synched",0);
	this.instance_149.setTransform(512.35,383.85);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_148}]},2287).to({state:[{t:this.instance_149}]},10).to({state:[]},50).to({state:[]},6).wait(1211));
	this.timeline.addTween(cjs.Tween.get(this.instance_148).wait(2287).to({_off:false},0).to({_off:true,alpha:1},10).wait(1267));

	// btn_three_result_text_copy
	this.instance_150 = new lib.Tween145("synched",0);
	this.instance_150.setTransform(512.35,383.85);
	this.instance_150.alpha = 0;
	this.instance_150._off = true;

	this.instance_151 = new lib.Tween146("synched",0);
	this.instance_151.setTransform(512.35,383.85);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_150}]},2277).to({state:[{t:this.instance_151}]},10).to({state:[]},60).to({state:[]},6).wait(1211));
	this.timeline.addTween(cjs.Tween.get(this.instance_150).wait(2277).to({_off:false},0).to({_off:true,alpha:1},10).wait(1277));

	// btn_three_result_copy
	this.instance_152 = new lib.Tween95("synched",0);
	this.instance_152.setTransform(512.25,351.7);
	this.instance_152.alpha = 0;
	this.instance_152._off = true;

	this.instance_153 = new lib.Tween96("synched",0);
	this.instance_153.setTransform(512.25,351.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_152}]},2267).to({state:[{t:this.instance_153}]},10).to({state:[]},70).to({state:[]},6).wait(1211));
	this.timeline.addTween(cjs.Tween.get(this.instance_152).wait(2267).to({_off:false},0).to({_off:true,alpha:1},10).wait(1287));

	// status
	this.instance_154 = new lib.Tween228("synched",0);
	this.instance_154.setTransform(556.65,-91.35);
	this.instance_154.alpha = 0;
	this.instance_154._off = true;

	this.instance_155 = new lib.Tween229("synched",0);
	this.instance_155.setTransform(556.65,128.05);

	this.instance_156 = new lib.Tween230("synched",0);
	this.instance_156.setTransform(556.65,128.05);
	this.instance_156._off = true;

	this.instance_157 = new lib.Tween231("synched",0);
	this.instance_157.setTransform(556.65,-60.35);
	this.instance_157.alpha = 0;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_154}]},2196).to({state:[{t:this.instance_155}]},10).to({state:[{t:this.instance_156}]},23).to({state:[{t:this.instance_157}]},17).to({state:[]},20).wait(1298));
	this.timeline.addTween(cjs.Tween.get(this.instance_154).wait(2196).to({_off:false},0).to({_off:true,y:128.05,alpha:1},10).wait(1358));
	this.timeline.addTween(cjs.Tween.get(this.instance_156).wait(2229).to({_off:false},0).to({_off:true,y:-60.35,alpha:0},17).wait(1318));

	// btn_forward
	this.btn_forward_27 = new lib.btn_forward();
	this.btn_forward_27.name = "btn_forward_27";
	this.btn_forward_27.setTransform(743.45,457.25);
	this.btn_forward_27.alpha = 0;
	this.btn_forward_27._off = true;
	new cjs.ButtonHelper(this.btn_forward_27, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.btn_forward_27).wait(2196).to({_off:false},0).to({alpha:1},10).to({_off:true},60).wait(1298));

	// btn_three_stat
	this.instance_158 = new lib.Tween103("synched",0);
	this.instance_158.setTransform(694.35,202.5);
	this.instance_158.alpha = 0;
	this.instance_158._off = true;

	this.instance_159 = new lib.Tween104("synched",0);
	this.instance_159.setTransform(694.35,189.55);
	this.instance_159._off = true;

	this.instance_160 = new lib.Tween105("synched",0);
	this.instance_160.setTransform(694.35,184);
	this.instance_160.alpha = 0;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_158}]},2216).to({state:[{t:this.instance_159}]},20).to({state:[{t:this.instance_160}]},10).to({state:[]},20).to({state:[]},86).wait(1212));
	this.timeline.addTween(cjs.Tween.get(this.instance_158).wait(2216).to({_off:false},0).to({_off:true,y:189.55,alpha:1},20).wait(1328));
	this.timeline.addTween(cjs.Tween.get(this.instance_159).wait(2216).to({_off:false},20).to({_off:true,y:184,alpha:0},10).wait(1318));

	// btn_three_result_text_2
	this.instance_161 = new lib.Tween147("synched",0);
	this.instance_161.setTransform(512.35,383.85);
	this.instance_161.alpha = 0;
	this.instance_161._off = true;

	this.instance_162 = new lib.Tween148("synched",0);
	this.instance_162.setTransform(512.35,383.85);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_161}]},2206).to({state:[{t:this.instance_162}]},10).to({state:[]},50).to({state:[]},86).wait(1212));
	this.timeline.addTween(cjs.Tween.get(this.instance_161).wait(2206).to({_off:false},0).to({_off:true,alpha:1},10).wait(1348));

	// btn_three_result_text
	this.instance_163 = new lib.Tween145("synched",0);
	this.instance_163.setTransform(512.35,383.85);
	this.instance_163.alpha = 0;
	this.instance_163._off = true;

	this.instance_164 = new lib.Tween146("synched",0);
	this.instance_164.setTransform(512.35,383.85);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_163}]},2196).to({state:[{t:this.instance_164}]},10).to({state:[]},60).to({state:[]},86).wait(1212));
	this.timeline.addTween(cjs.Tween.get(this.instance_163).wait(2196).to({_off:false},0).to({_off:true,alpha:1},10).wait(1358));

	// btn_three_result
	this.instance_165 = new lib.Tween95("synched",0);
	this.instance_165.setTransform(512.25,351.7);
	this.instance_165.alpha = 0;
	this.instance_165._off = true;

	this.instance_166 = new lib.Tween96("synched",0);
	this.instance_166.setTransform(512.25,351.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_165}]},2186).to({state:[{t:this.instance_166}]},10).to({state:[]},70).to({state:[]},86).wait(1212));
	this.timeline.addTween(cjs.Tween.get(this.instance_165).wait(2186).to({_off:false},0).to({_off:true,alpha:1},10).wait(1368));

	// status
	this.instance_167 = new lib.Tween228("synched",0);
	this.instance_167.setTransform(556.65,-91.35);
	this.instance_167.alpha = 0;
	this.instance_167._off = true;

	this.instance_168 = new lib.Tween229("synched",0);
	this.instance_168.setTransform(556.65,128.05);

	this.instance_169 = new lib.Tween230("synched",0);
	this.instance_169.setTransform(556.65,128.05);
	this.instance_169._off = true;

	this.instance_170 = new lib.Tween231("synched",0);
	this.instance_170.setTransform(556.65,-60.35);
	this.instance_170.alpha = 0;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_167}]},2111).to({state:[{t:this.instance_168}]},10).to({state:[{t:this.instance_169}]},23).to({state:[{t:this.instance_170}]},17).to({state:[]},20).wait(1383));
	this.timeline.addTween(cjs.Tween.get(this.instance_167).wait(2111).to({_off:false},0).to({_off:true,y:128.05,alpha:1},10).wait(1443));
	this.timeline.addTween(cjs.Tween.get(this.instance_169).wait(2144).to({_off:false},0).to({_off:true,y:-60.35,alpha:0},17).wait(1403));

	// btn_forward
	this.btn_forward_26 = new lib.btn_forward();
	this.btn_forward_26.name = "btn_forward_26";
	this.btn_forward_26.setTransform(748.8,430.5);
	this.btn_forward_26.alpha = 0;
	this.btn_forward_26._off = true;
	new cjs.ButtonHelper(this.btn_forward_26, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.btn_forward_26).wait(2111).to({_off:false},0).to({alpha:1},10).to({_off:true},60).wait(1383));

	// btn_two_stat_copy
	this.instance_171 = new lib.Tween97("synched",0);
	this.instance_171.setTransform(732.5,201.7);
	this.instance_171.alpha = 0;
	this.instance_171._off = true;

	this.instance_172 = new lib.Tween98("synched",0);
	this.instance_172.setTransform(732.5,189.55);
	this.instance_172._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_171).wait(2131).to({_off:false},0).to({_off:true,y:189.55,alpha:1},20).wait(1413));
	this.timeline.addTween(cjs.Tween.get(this.instance_172).wait(2131).to({_off:false},20).to({y:188.2,alpha:0},10).to({_off:true},20).wait(1383));

	// btn_two_result_text_2_copy
	this.instance_173 = new lib.Tween138("synched",0);
	this.instance_173.setTransform(512.35,370);
	this.instance_173.alpha = 0;
	this.instance_173._off = true;

	this.instance_174 = new lib.Tween139("synched",0);
	this.instance_174.setTransform(512.35,370);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_173}]},2121).to({state:[{t:this.instance_174}]},10).to({state:[]},50).to({state:[]},86).wait(1297));
	this.timeline.addTween(cjs.Tween.get(this.instance_173).wait(2121).to({_off:false},0).to({_off:true,alpha:1},10).wait(1433));

	// btn_two_result_text_copy
	this.instance_175 = new lib.Tween136("synched",0);
	this.instance_175.setTransform(512.35,370);
	this.instance_175.alpha = 0;
	this.instance_175._off = true;

	this.instance_176 = new lib.Tween137("synched",0);
	this.instance_176.setTransform(512.35,370);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_175}]},2111).to({state:[{t:this.instance_176}]},10).to({state:[]},60).to({state:[]},86).wait(1297));
	this.timeline.addTween(cjs.Tween.get(this.instance_175).wait(2111).to({_off:false},0).to({_off:true,alpha:1},10).wait(1443));

	// btn_two_result_copy
	this.instance_177 = new lib.Tween140("synched",0);
	this.instance_177.setTransform(512.25,335.95);
	this.instance_177.alpha = 0;
	this.instance_177._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_177).wait(2101).to({_off:false},0).to({alpha:1},10).to({_off:true},70).wait(1383));

	// status
	this.instance_178 = new lib.Tween228("synched",0);
	this.instance_178.setTransform(556.65,-91.35);
	this.instance_178.alpha = 0;
	this.instance_178._off = true;

	this.instance_179 = new lib.Tween229("synched",0);
	this.instance_179.setTransform(556.65,128.05);

	this.instance_180 = new lib.Tween230("synched",0);
	this.instance_180.setTransform(556.65,128.05);
	this.instance_180._off = true;

	this.instance_181 = new lib.Tween231("synched",0);
	this.instance_181.setTransform(556.65,-60.35);
	this.instance_181.alpha = 0;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_178}]},2030).to({state:[{t:this.instance_179}]},10).to({state:[{t:this.instance_180}]},24).to({state:[{t:this.instance_181}]},16).to({state:[]},20).wait(1464));
	this.timeline.addTween(cjs.Tween.get(this.instance_178).wait(2030).to({_off:false},0).to({_off:true,y:128.05,alpha:1},10).wait(1524));
	this.timeline.addTween(cjs.Tween.get(this.instance_180).wait(2064).to({_off:false},0).to({_off:true,y:-60.35,alpha:0},16).wait(1484));

	// btn_forward
	this.btn_forward_25 = new lib.btn_forward();
	this.btn_forward_25.name = "btn_forward_25";
	this.btn_forward_25.setTransform(748.8,429.5);
	this.btn_forward_25.alpha = 0;
	this.btn_forward_25._off = true;
	new cjs.ButtonHelper(this.btn_forward_25, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.btn_forward_25).wait(2030).to({_off:false},0).to({alpha:1},10).to({_off:true},60).wait(1464));

	// btn_two_stat
	this.instance_182 = new lib.Tween97("synched",0);
	this.instance_182.setTransform(732.5,201.7);
	this.instance_182.alpha = 0;
	this.instance_182._off = true;

	this.instance_183 = new lib.Tween98("synched",0);
	this.instance_183.setTransform(732.5,189.55);
	this.instance_183._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_182).wait(2050).to({_off:false},0).to({_off:true,y:189.55,alpha:1},20).wait(1494));
	this.timeline.addTween(cjs.Tween.get(this.instance_183).wait(2050).to({_off:false},20).to({y:188.2,alpha:0},10).to({_off:true},20).wait(1464));

	// btn_two_result_text_2
	this.instance_184 = new lib.Tween138("synched",0);
	this.instance_184.setTransform(512.35,370);
	this.instance_184.alpha = 0;
	this.instance_184._off = true;

	this.instance_185 = new lib.Tween139("synched",0);
	this.instance_185.setTransform(512.35,370);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_184}]},2040).to({state:[{t:this.instance_185}]},10).to({state:[]},50).to({state:[]},86).wait(1378));
	this.timeline.addTween(cjs.Tween.get(this.instance_184).wait(2040).to({_off:false},0).to({_off:true,alpha:1},10).wait(1514));

	// btn_two_result_text
	this.instance_186 = new lib.Tween136("synched",0);
	this.instance_186.setTransform(512.35,370);
	this.instance_186.alpha = 0;
	this.instance_186._off = true;

	this.instance_187 = new lib.Tween137("synched",0);
	this.instance_187.setTransform(512.35,370);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_186}]},2030).to({state:[{t:this.instance_187}]},10).to({state:[]},60).to({state:[]},86).wait(1378));
	this.timeline.addTween(cjs.Tween.get(this.instance_186).wait(2030).to({_off:false},0).to({_off:true,alpha:1},10).wait(1524));

	// btn_two_result
	this.instance_188 = new lib.Tween140("synched",0);
	this.instance_188.setTransform(512.25,335.95);
	this.instance_188.alpha = 0;
	this.instance_188._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_188).wait(2020).to({_off:false},0).to({alpha:1},10).to({_off:true},70).wait(1464));

	// status
	this.instance_189 = new lib.Tween228("synched",0);
	this.instance_189.setTransform(556.65,-91.35);
	this.instance_189.alpha = 0;
	this.instance_189._off = true;

	this.instance_190 = new lib.Tween229("synched",0);
	this.instance_190.setTransform(556.65,128.05);

	this.instance_191 = new lib.Tween230("synched",0);
	this.instance_191.setTransform(556.65,128.05);
	this.instance_191._off = true;

	this.instance_192 = new lib.Tween231("synched",0);
	this.instance_192.setTransform(556.65,-60.35);
	this.instance_192.alpha = 0;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_189}]},1945).to({state:[{t:this.instance_190}]},10).to({state:[{t:this.instance_191}]},24).to({state:[{t:this.instance_192}]},16).to({state:[]},20).wait(1549));
	this.timeline.addTween(cjs.Tween.get(this.instance_189).wait(1945).to({_off:false},0).to({_off:true,y:128.05,alpha:1},10).wait(1609));
	this.timeline.addTween(cjs.Tween.get(this.instance_191).wait(1979).to({_off:false},0).to({_off:true,y:-60.35,alpha:0},16).wait(1569));

	// btn_forward
	this.btn_forward_24 = new lib.btn_forward();
	this.btn_forward_24.name = "btn_forward_24";
	this.btn_forward_24.setTransform(748.8,435.5);
	this.btn_forward_24._off = true;
	new cjs.ButtonHelper(this.btn_forward_24, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.btn_forward_24).wait(1945).to({_off:false},0).wait(10).to({_off:true},60).wait(1549));

	// btn_one_stat_copy
	this.instance_193 = new lib.Tween87("synched",0);
	this.instance_193.setTransform(715.1,201.75);
	this.instance_193.alpha = 0;
	this.instance_193._off = true;

	this.instance_194 = new lib.Tween88("synched",0);
	this.instance_194.setTransform(715.1,189.55);
	this.instance_194._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_193).wait(1965).to({_off:false},0).to({_off:true,y:189.55,alpha:1},20).wait(1579));
	this.timeline.addTween(cjs.Tween.get(this.instance_194).wait(1965).to({_off:false},20).to({y:185.85,alpha:0},10).to({_off:true},20).wait(1549));

	// btn_one_result_text_2_copy
	this.instance_195 = new lib.Tween134("synched",0);
	this.instance_195.setTransform(512.35,370);
	this.instance_195.alpha = 0;
	this.instance_195._off = true;

	this.instance_196 = new lib.Tween135("synched",0);
	this.instance_196.setTransform(512.35,370);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_195}]},1955).to({state:[{t:this.instance_196}]},10).to({state:[]},50).to({state:[]},171).wait(1378));
	this.timeline.addTween(cjs.Tween.get(this.instance_195).wait(1955).to({_off:false},0).to({_off:true,alpha:1},10).wait(1599));

	// btn_one_result_text_copy
	this.instance_197 = new lib.Tween131("synched",0);
	this.instance_197.setTransform(512.35,370);
	this.instance_197.alpha = 0;
	this.instance_197._off = true;

	this.instance_198 = new lib.Tween132("synched",0);
	this.instance_198.setTransform(512.35,370);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_197}]},1945).to({state:[{t:this.instance_198}]},10).to({state:[]},60).to({state:[]},171).wait(1378));
	this.timeline.addTween(cjs.Tween.get(this.instance_197).wait(1945).to({_off:false},0).to({_off:true,alpha:1},10).wait(1609));

	// btn_one_result_copy
	this.instance_199 = new lib.Tween79("synched",0);
	this.instance_199.setTransform(512.25,337.7);
	this.instance_199.alpha = 0;
	this.instance_199._off = true;

	this.instance_200 = new lib.Tween80("synched",0);
	this.instance_200.setTransform(512.25,337.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_199}]},1935).to({state:[{t:this.instance_200}]},10).to({state:[]},70).to({state:[]},171).wait(1378));
	this.timeline.addTween(cjs.Tween.get(this.instance_199).wait(1935).to({_off:false},0).to({_off:true,alpha:1},10).wait(1619));

	// status
	this.instance_201 = new lib.Tween228("synched",0);
	this.instance_201.setTransform(556.65,-91.35);
	this.instance_201.alpha = 0;
	this.instance_201._off = true;

	this.instance_202 = new lib.Tween229("synched",0);
	this.instance_202.setTransform(556.65,128.05);

	this.instance_203 = new lib.Tween230("synched",0);
	this.instance_203.setTransform(556.65,128.05);
	this.instance_203._off = true;

	this.instance_204 = new lib.Tween231("synched",0);
	this.instance_204.setTransform(556.65,-60.35);
	this.instance_204.alpha = 0;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_201}]},1864).to({state:[{t:this.instance_202}]},10).to({state:[{t:this.instance_203}]},25).to({state:[{t:this.instance_204}]},15).to({state:[]},20).wait(1630));
	this.timeline.addTween(cjs.Tween.get(this.instance_201).wait(1864).to({_off:false},0).to({_off:true,y:128.05,alpha:1},10).wait(1690));
	this.timeline.addTween(cjs.Tween.get(this.instance_203).wait(1899).to({_off:false},0).to({_off:true,y:-60.35,alpha:0},15).wait(1650));

	// btn_forward
	this.btn_forward_23 = new lib.btn_forward();
	this.btn_forward_23.name = "btn_forward_23";
	this.btn_forward_23.setTransform(744.45,431.5);
	this.btn_forward_23.alpha = 0;
	this.btn_forward_23._off = true;
	new cjs.ButtonHelper(this.btn_forward_23, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.btn_forward_23).wait(1864).to({_off:false},0).to({alpha:1},10).to({_off:true},60).wait(1630));

	// btn_one_stat
	this.instance_205 = new lib.Tween87("synched",0);
	this.instance_205.setTransform(715.1,201.75);
	this.instance_205.alpha = 0;
	this.instance_205._off = true;

	this.instance_206 = new lib.Tween88("synched",0);
	this.instance_206.setTransform(715.1,189.55);
	this.instance_206._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_205).wait(1884).to({_off:false},0).to({_off:true,y:189.55,alpha:1},20).wait(1660));
	this.timeline.addTween(cjs.Tween.get(this.instance_206).wait(1884).to({_off:false},20).to({y:185.85,alpha:0},10).to({_off:true},20).wait(1630));

	// btn_one_result_text_2
	this.instance_207 = new lib.Tween184("synched",0);
	this.instance_207.setTransform(512.35,370);
	this.instance_207.alpha = 0;
	this.instance_207._off = true;

	this.instance_208 = new lib.Tween185("synched",0);
	this.instance_208.setTransform(512.35,370);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_207}]},1874).to({state:[{t:this.instance_208}]},10).to({state:[]},50).to({state:[]},171).wait(1459));
	this.timeline.addTween(cjs.Tween.get(this.instance_207).wait(1874).to({_off:false},0).to({_off:true,alpha:1},10).wait(1680));

	// btn_one_result_text
	this.instance_209 = new lib.Tween133("synched",0);
	this.instance_209.setTransform(512.35,370);
	this.instance_209.alpha = 0;
	this.instance_209._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_209).wait(1864).to({_off:false},0).to({alpha:1},10).to({_off:true},60).wait(1630));

	// btn_one_result
	this.instance_210 = new lib.Tween79("synched",0);
	this.instance_210.setTransform(512.25,337.7);
	this.instance_210.alpha = 0;
	this.instance_210._off = true;

	this.instance_211 = new lib.Tween80("synched",0);
	this.instance_211.setTransform(512.25,337.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_210}]},1854).to({state:[{t:this.instance_211}]},10).to({state:[]},70).to({state:[]},171).wait(1459));
	this.timeline.addTween(cjs.Tween.get(this.instance_210).wait(1854).to({_off:false},0).to({_off:true,alpha:1},10).wait(1700));

	// btn_three
	this.btn_scene_2_3_female = new lib.btn_scene_2_3_male();
	this.btn_scene_2_3_female.name = "btn_scene_2_3_female";
	this.btn_scene_2_3_female.setTransform(316.6,590.65);
	this.btn_scene_2_3_female.alpha = 0;
	this.btn_scene_2_3_female._off = true;
	new cjs.ButtonHelper(this.btn_scene_2_3_female, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.btn_scene_2_3_female).wait(1833).to({_off:false},0).to({y:648.2,alpha:1},10).wait(9).to({_off:true},1).wait(1711));

	// btn_two
	this.btn_scene_2_2_female = new lib.btn_scene_2_2_male();
	this.btn_scene_2_2_female.name = "btn_scene_2_2_female";
	this.btn_scene_2_2_female.setTransform(316.6,533.55);
	this.btn_scene_2_2_female.alpha = 0;
	this.btn_scene_2_2_female._off = true;
	new cjs.ButtonHelper(this.btn_scene_2_2_female, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.btn_scene_2_2_female).wait(1823).to({_off:false},0).to({y:590.65,alpha:1},10).wait(19).to({_off:true},1).wait(1711));

	// btn_one
	this.instance_212 = new lib.btn_scene_2_1();
	this.instance_212.setTransform(316.6,493.65);
	this.instance_212.alpha = 0;
	this.instance_212._off = true;
	new cjs.ButtonHelper(this.instance_212, 0, 1, 1);

	this.btn_female_scene_2_1 = new lib.btn_scene_2_1();
	this.btn_female_scene_2_1.name = "btn_female_scene_2_1";
	this.btn_female_scene_2_1.setTransform(316.6,533.55);
	new cjs.ButtonHelper(this.btn_female_scene_2_1, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_212}]},1814).to({state:[{t:this.btn_female_scene_2_1}]},9).to({state:[{t:this.btn_female_scene_2_1}]},29).to({state:[]},1).to({state:[]},82).wait(1629));
	this.timeline.addTween(cjs.Tween.get(this.instance_212).wait(1814).to({_off:false},0).to({_off:true,y:533.55,alpha:1},9).wait(1741));

	// you_dialogue_1
	this.instance_213 = new lib.Tween61("synched",0);
	this.instance_213.setTransform(315.1,493.7);
	this.instance_213.alpha = 0;
	this.instance_213._off = true;

	this.instance_214 = new lib.Tween62("synched",0);
	this.instance_214.setTransform(315.1,493.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_213}]},1805).to({state:[{t:this.instance_214}]},9).to({state:[]},39).to({state:[]},82).wait(1629));
	this.timeline.addTween(cjs.Tween.get(this.instance_213).wait(1805).to({_off:false},0).to({_off:true,alpha:1},9).wait(1750));

	// you_dialogue
	this.text_12 = new cjs.Text("YOU", "normal 600 28px 'Playfair Display'", "#FFFFFF");
	this.text_12.textAlign = "center";
	this.text_12.lineHeight = 41;
	this.text_12.lineWidth = 153;
	this.text_12.parent = this;
	this.text_12.setTransform(414.5,428.75);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text_12);
	}
	this.text_12._off = true;

	this.timeline.addTween(cjs.Tween.get(this.text_12).wait(1805).to({_off:false},0).to({_off:true},48).wait(1711));

	// you_dialogue_box
	this.instance_215 = new lib.CachedBmp_197();
	this.instance_215.setTransform(164.75,422.9,0.5,0.5);

	this.instance_216 = new lib.CachedBmp_182();
	this.instance_216.setTransform(99,416.75,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_216},{t:this.instance_215}]},1805).to({state:[]},48).to({state:[]},82).wait(1629));

	// you_female
	this.instance_217 = new lib.Tween42("synched",0);
	this.instance_217.setTransform(201.5,363.7);
	this.instance_217._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_217).wait(1805).to({_off:false},0).to({_off:true},48).wait(1711));

	// btn_forward
	this.btn_forward_22 = new lib.btn_forward();
	this.btn_forward_22.name = "btn_forward_22";
	this.btn_forward_22.setTransform(501.75,572.55);
	this.btn_forward_22.alpha = 0;
	this.btn_forward_22._off = true;
	new cjs.ButtonHelper(this.btn_forward_22, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.btn_forward_22).wait(1773).to({_off:false},0).to({alpha:1},11).to({_off:true},21).wait(1759));

	// you_dialogue_1
	this.instance_218 = new lib.Tween129("synched",0);
	this.instance_218.setTransform(315.1,527.3);
	this.instance_218.alpha = 0;
	this.instance_218._off = true;

	this.instance_219 = new lib.Tween130("synched",0);
	this.instance_219.setTransform(315.1,527.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_218}]},1784).to({state:[{t:this.instance_219}]},9).to({state:[]},12).to({state:[]},49).wait(1710));
	this.timeline.addTween(cjs.Tween.get(this.instance_218).wait(1784).to({_off:false},0).to({_off:true,alpha:1},9).wait(1771));

	// you_dialogue
	this.text_13 = new cjs.Text("YOU", "normal 600 28px 'Playfair Display'", "#FFFFFF");
	this.text_13.textAlign = "center";
	this.text_13.lineHeight = 41;
	this.text_13.lineWidth = 153;
	this.text_13.parent = this;
	this.text_13.setTransform(414.5,428.75);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text_13);
	}
	this.text_13._off = true;

	this.timeline.addTween(cjs.Tween.get(this.text_13).wait(1773).to({_off:false},0).to({_off:true},32).wait(1759));

	// you_dialogue_box
	this.instance_220 = new lib.CachedBmp_197();
	this.instance_220.setTransform(164.75,422.9,0.5,0.5);

	this.instance_221 = new lib.CachedBmp_184();
	this.instance_221.setTransform(99,416.75,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_221},{t:this.instance_220}]},1773).to({state:[]},32).to({state:[]},49).wait(1710));

	// you_female
	this.instance_222 = new lib.Tween42("synched",0);
	this.instance_222.setTransform(-3.5,523.75,0.4891,0.482);
	this.instance_222.alpha = 0;
	this.instance_222._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_222).wait(1762).to({_off:false},0).to({scaleX:1,scaleY:1,x:201.5,y:363.7,alpha:1},11).to({_off:true},32).wait(1759));

	// btn_three
	this.btn_scene_2_3_male = new lib.btn_scene_2_3_male();
	this.btn_scene_2_3_male.name = "btn_scene_2_3_male";
	this.btn_scene_2_3_male.setTransform(316.6,590.65);
	this.btn_scene_2_3_male.alpha = 0;
	this.btn_scene_2_3_male._off = true;
	new cjs.ButtonHelper(this.btn_scene_2_3_male, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.btn_scene_2_3_male).wait(1735).to({_off:false},0).to({y:648.2,alpha:1},10).wait(9).to({_off:true},1).wait(1809));

	// btn_two
	this.btn_scene_2_2_male = new lib.btn_scene_2_2_male();
	this.btn_scene_2_2_male.name = "btn_scene_2_2_male";
	this.btn_scene_2_2_male.setTransform(316.6,533.55);
	this.btn_scene_2_2_male.alpha = 0;
	this.btn_scene_2_2_male._off = true;
	new cjs.ButtonHelper(this.btn_scene_2_2_male, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.btn_scene_2_2_male).wait(1725).to({_off:false},0).to({y:590.65,alpha:1},10).wait(19).to({_off:true},1).wait(1809));

	// btn_one
	this.instance_223 = new lib.btn_scene_2_1();
	this.instance_223.setTransform(316.6,493.65);
	this.instance_223.alpha = 0;
	this.instance_223._off = true;
	new cjs.ButtonHelper(this.instance_223, 0, 1, 1);

	this.btn_scene_2_1 = new lib.btn_scene_2_1();
	this.btn_scene_2_1.name = "btn_scene_2_1";
	this.btn_scene_2_1.setTransform(316.6,533.55);
	new cjs.ButtonHelper(this.btn_scene_2_1, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_223}]},1716).to({state:[{t:this.btn_scene_2_1}]},9).to({state:[{t:this.btn_scene_2_1}]},29).to({state:[]},1).to({state:[]},99).wait(1710));
	this.timeline.addTween(cjs.Tween.get(this.instance_223).wait(1716).to({_off:false},0).to({_off:true,y:533.55,alpha:1},9).wait(1839));

	// you_dialogue_1
	this.instance_224 = new lib.Tween61("synched",0);
	this.instance_224.setTransform(315.1,493.7);
	this.instance_224.alpha = 0;
	this.instance_224._off = true;

	this.instance_225 = new lib.Tween62("synched",0);
	this.instance_225.setTransform(315.1,493.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_224}]},1707).to({state:[{t:this.instance_225}]},9).to({state:[]},39).to({state:[]},99).wait(1710));
	this.timeline.addTween(cjs.Tween.get(this.instance_224).wait(1707).to({_off:false},0).to({_off:true,alpha:1},9).wait(1848));

	// you_dialogue
	this.text_14 = new cjs.Text("YOU", "normal 600 28px 'Playfair Display'", "#FFFFFF");
	this.text_14.textAlign = "center";
	this.text_14.lineHeight = 41;
	this.text_14.lineWidth = 153;
	this.text_14.parent = this;
	this.text_14.setTransform(414.5,428.75);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text_14);
	}
	this.text_14._off = true;

	this.timeline.addTween(cjs.Tween.get(this.text_14).wait(1707).to({_off:false},0).to({_off:true},48).wait(1809));

	// you_dialogue_box
	this.instance_226 = new lib.CachedBmp_197();
	this.instance_226.setTransform(164.75,422.9,0.5,0.5);

	this.instance_227 = new lib.CachedBmp_182();
	this.instance_227.setTransform(99,416.75,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_227},{t:this.instance_226}]},1707).to({state:[]},48).to({state:[]},99).wait(1710));

	// you_male
	this.instance_228 = new lib.Tween38("synched",0);
	this.instance_228.setTransform(201.5,363.65);
	this.instance_228._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_228).wait(1707).to({_off:false},0).to({_off:true},48).wait(1809));

	// btn_forward
	this.btn_forward_21 = new lib.btn_forward();
	this.btn_forward_21.name = "btn_forward_21";
	this.btn_forward_21.setTransform(501.55,571.2);
	this.btn_forward_21.alpha = 0;
	this.btn_forward_21._off = true;
	new cjs.ButtonHelper(this.btn_forward_21, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.btn_forward_21).wait(1675).to({_off:false},0).to({alpha:1},11).to({_off:true},21).wait(1857));

	// you_dialogue_1
	this.instance_229 = new lib.Tween126("synched",0);
	this.instance_229.setTransform(315.1,527.3);
	this.instance_229.alpha = 0;
	this.instance_229._off = true;

	this.instance_230 = new lib.Tween127("synched",0);
	this.instance_230.setTransform(315.1,527.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_229}]},1686).to({state:[{t:this.instance_230}]},9).to({state:[]},12).to({state:[]},147).wait(1710));
	this.timeline.addTween(cjs.Tween.get(this.instance_229).wait(1686).to({_off:false},0).to({_off:true,alpha:1},9).wait(1869));

	// you_dialogue
	this.text_15 = new cjs.Text("YOU", "normal 600 28px 'Playfair Display'", "#FFFFFF");
	this.text_15.textAlign = "center";
	this.text_15.lineHeight = 41;
	this.text_15.lineWidth = 153;
	this.text_15.parent = this;
	this.text_15.setTransform(414.5,428.75);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text_15);
	}
	this.text_15._off = true;

	this.timeline.addTween(cjs.Tween.get(this.text_15).wait(1675).to({_off:false},0).to({_off:true},32).wait(1857));

	// you_dialogue_box
	this.instance_231 = new lib.CachedBmp_197();
	this.instance_231.setTransform(164.75,422.9,0.5,0.5);

	this.instance_232 = new lib.CachedBmp_184();
	this.instance_232.setTransform(99,416.75,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_232},{t:this.instance_231}]},1675).to({state:[]},32).to({state:[]},147).wait(1710));

	// you_male
	this.instance_233 = new lib.Tween38("synched",0);
	this.instance_233.setTransform(-40.55,503.75,0.5866,0.5508,0,0,0,0,0.1);
	this.instance_233.alpha = 0;
	this.instance_233._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_233).wait(1664).to({_off:false},0).to({regY:0,scaleX:1,scaleY:1,x:201.5,y:363.65,alpha:1},11).to({_off:true},32).wait(1857));

	// btn_forward
	this.btn_forward_20 = new lib.btn_forward();
	this.btn_forward_20.name = "btn_forward_20";
	this.btn_forward_20.setTransform(836.85,633.55);
	this.btn_forward_20.alpha = 0;
	this.btn_forward_20._off = true;
	new cjs.ButtonHelper(this.btn_forward_20, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.btn_forward_20).wait(1604).to({_off:false},0).to({alpha:1},10).to({_off:true},45).wait(1905));

	// dialogue_2
	this.instance_234 = new lib.Tween210("synched",0);
	this.instance_234.setTransform(649.45,557.9);
	this.instance_234.alpha = 0;
	this.instance_234._off = true;

	this.instance_235 = new lib.Tween211("synched",0);
	this.instance_235.setTransform(649.45,557.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_234}]},1634).to({state:[{t:this.instance_235}]},10).to({state:[]},15).to({state:[]},531).wait(1374));
	this.timeline.addTween(cjs.Tween.get(this.instance_234).wait(1634).to({_off:false},0).to({_off:true,alpha:1},10).wait(1920));

	// dialogue_1
	this.instance_236 = new lib.Tween212("synched",0);
	this.instance_236.setTransform(649.45,557.9);
	this.instance_236.alpha = 0;
	this.instance_236._off = true;

	this.instance_237 = new lib.Tween213("synched",0);
	this.instance_237.setTransform(649.45,557.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_236}]},1624).to({state:[{t:this.instance_237}]},10).to({state:[]},25).to({state:[]},531).wait(1374));
	this.timeline.addTween(cjs.Tween.get(this.instance_236).wait(1624).to({_off:false},0).to({_off:true,alpha:1},10).wait(1930));

	// dialogue
	this.text_16 = new cjs.Text("LIGHTMAN", "normal 600 28px 'Playfair Display'", "#FFFFFF");
	this.text_16.lineHeight = 41;
	this.text_16.lineWidth = 153;
	this.text_16.parent = this;
	this.text_16.setTransform(474,428.75);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text_16);
	}
	this.text_16._off = true;

	this.timeline.addTween(cjs.Tween.get(this.text_16).wait(1614).to({_off:false},0).to({_off:true},45).wait(1905));

	// first_dialogue
	this.instance_238 = new lib.CachedBmp_197();
	this.instance_238.setTransform(732.9,423.2,0.5,0.5);

	this.instance_239 = new lib.CachedBmp_176();
	this.instance_239.setTransform(434.15,413.75,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_239},{t:this.instance_238}]},1604).to({state:[]},55).to({state:[]},531).wait(1374));

	// first_character_copy
	this.instance_240 = new lib.mc_lightman();
	this.instance_240.setTransform(1020.95,486.45,0.2541,0.2412);
	this.instance_240.alpha = 0;
	this.instance_240._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_240).wait(1594).to({_off:false},0).to({scaleX:1,scaleY:1,x:775.5,y:363.7,alpha:1},10).to({_off:true},55).wait(1905));

	// btn_forward
	this.btn_forward_19 = new lib.btn_forward();
	this.btn_forward_19.name = "btn_forward_19";
	this.btn_forward_19.setTransform(743.45,439.5);
	this.btn_forward_19.alpha = 0;
	this.btn_forward_19._off = true;
	new cjs.ButtonHelper(this.btn_forward_19, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.btn_forward_19).wait(1544).to({_off:false},0).to({alpha:1},10).to({_off:true},35).wait(1975));

	// text_2
	this.instance_241 = new lib.Tween204("synched",0);
	this.instance_241.setTransform(514.15,420.1);
	this.instance_241.alpha = 0;
	this.instance_241._off = true;

	this.instance_242 = new lib.Tween205("synched",0);
	this.instance_242.setTransform(514.15,420.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_241}]},1554).to({state:[{t:this.instance_242}]},10).to({state:[]},25).to({state:[]},601).wait(1374));
	this.timeline.addTween(cjs.Tween.get(this.instance_241).wait(1554).to({_off:false},0).to({_off:true,alpha:1},10).wait(2000));

	// text
	this.instance_243 = new lib.Tween206("synched",0);
	this.instance_243.setTransform(514.15,420.1);
	this.instance_243.alpha = 0;
	this.instance_243._off = true;

	this.instance_244 = new lib.Tween207("synched",0);
	this.instance_244.setTransform(514.15,420.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_243}]},1544).to({state:[{t:this.instance_244}]},10).to({state:[]},35).to({state:[]},601).wait(1374));
	this.timeline.addTween(cjs.Tween.get(this.instance_243).wait(1544).to({_off:false},0).to({_off:true,alpha:1},10).wait(2010));

	// dialog_box
	this.instance_245 = new lib.Tween208("synched",0);
	this.instance_245.setTransform(512.25,341.9);
	this.instance_245.alpha = 0;
	this.instance_245._off = true;

	this.instance_246 = new lib.Tween209("synched",0);
	this.instance_246.setTransform(512.25,341.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_245}]},1534).to({state:[{t:this.instance_246}]},10).to({state:[]},45).to({state:[]},601).wait(1374));
	this.timeline.addTween(cjs.Tween.get(this.instance_245).wait(1534).to({_off:false},0).to({_off:true,alpha:1},10).wait(2020));

	// btn_forward
	this.btn_forward_18 = new lib.btn_forward();
	this.btn_forward_18.name = "btn_forward_18";
	this.btn_forward_18.setTransform(833.6,631.3);
	this.btn_forward_18.alpha = 0;
	this.btn_forward_18._off = true;
	new cjs.ButtonHelper(this.btn_forward_18, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.btn_forward_18).wait(1474).to({_off:false},0).to({alpha:1},10).to({_off:true},45).wait(2035));

	// dialogue_2
	this.instance_247 = new lib.Tween210("synched",0);
	this.instance_247.setTransform(649.45,557.9);
	this.instance_247.alpha = 0;
	this.instance_247._off = true;

	this.instance_248 = new lib.Tween211("synched",0);
	this.instance_248.setTransform(649.45,557.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_247}]},1504).to({state:[{t:this.instance_248}]},10).to({state:[]},15).to({state:[]},661).wait(1374));
	this.timeline.addTween(cjs.Tween.get(this.instance_247).wait(1504).to({_off:false},0).to({_off:true,alpha:1},10).wait(2050));

	// dialogue_1
	this.instance_249 = new lib.Tween212("synched",0);
	this.instance_249.setTransform(649.45,557.9);
	this.instance_249.alpha = 0;
	this.instance_249._off = true;

	this.instance_250 = new lib.Tween213("synched",0);
	this.instance_250.setTransform(649.45,557.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_249}]},1494).to({state:[{t:this.instance_250}]},10).to({state:[]},25).to({state:[]},661).wait(1374));
	this.timeline.addTween(cjs.Tween.get(this.instance_249).wait(1494).to({_off:false},0).to({_off:true,alpha:1},10).wait(2060));

	// dialogue
	this.text_17 = new cjs.Text("LIGHTMAN", "normal 600 28px 'Playfair Display'", "#FFFFFF");
	this.text_17.lineHeight = 41;
	this.text_17.lineWidth = 153;
	this.text_17.parent = this;
	this.text_17.setTransform(474,428.75);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text_17);
	}
	this.text_17._off = true;

	this.timeline.addTween(cjs.Tween.get(this.text_17).wait(1484).to({_off:false},0).to({_off:true},45).wait(2035));

	// first_dialogue
	this.instance_251 = new lib.CachedBmp_197();
	this.instance_251.setTransform(732.9,423.2,0.5,0.5);

	this.instance_252 = new lib.CachedBmp_176();
	this.instance_252.setTransform(434.15,413.75,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_252},{t:this.instance_251}]},1474).to({state:[]},55).to({state:[]},661).wait(1374));

	// first_character
	this.instance_253 = new lib.mc_lightman();
	this.instance_253.setTransform(1020.95,486.45,0.2541,0.2412);
	this.instance_253.alpha = 0;
	this.instance_253._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_253).wait(1464).to({_off:false},0).to({scaleX:1,scaleY:1,x:775.5,y:363.7,alpha:1},10).to({_off:true},55).wait(2035));

	// btn_forward
	this.btn_forward_17 = new lib.btn_forward();
	this.btn_forward_17.name = "btn_forward_17";
	this.btn_forward_17.setTransform(743.45,441.5);
	this.btn_forward_17.alpha = 0;
	this.btn_forward_17._off = true;
	new cjs.ButtonHelper(this.btn_forward_17, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.btn_forward_17).wait(1414).to({_off:false},0).to({alpha:1},10).to({_off:true},35).wait(2105));

	// text_2
	this.instance_254 = new lib.Tween204("synched",0);
	this.instance_254.setTransform(514.15,420.1);
	this.instance_254.alpha = 0;
	this.instance_254._off = true;

	this.instance_255 = new lib.Tween205("synched",0);
	this.instance_255.setTransform(514.15,420.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_254}]},1424).to({state:[{t:this.instance_255}]},10).to({state:[]},25).to({state:[]},731).wait(1374));
	this.timeline.addTween(cjs.Tween.get(this.instance_254).wait(1424).to({_off:false},0).to({_off:true,alpha:1},10).wait(2130));

	// text
	this.instance_256 = new lib.Tween206("synched",0);
	this.instance_256.setTransform(514.15,420.1);
	this.instance_256.alpha = 0;
	this.instance_256._off = true;

	this.instance_257 = new lib.Tween207("synched",0);
	this.instance_257.setTransform(514.15,420.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_256}]},1414).to({state:[{t:this.instance_257}]},10).to({state:[]},35).to({state:[]},731).wait(1374));
	this.timeline.addTween(cjs.Tween.get(this.instance_256).wait(1414).to({_off:false},0).to({_off:true,alpha:1},10).wait(2140));

	// dialog_box
	this.instance_258 = new lib.Tween208("synched",0);
	this.instance_258.setTransform(512.25,341.9);
	this.instance_258.alpha = 0;
	this.instance_258._off = true;

	this.instance_259 = new lib.Tween209("synched",0);
	this.instance_259.setTransform(512.25,341.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_258}]},1404).to({state:[{t:this.instance_259}]},10).to({state:[]},45).to({state:[]},731).wait(1374));
	this.timeline.addTween(cjs.Tween.get(this.instance_258).wait(1404).to({_off:false},0).to({_off:true,alpha:1},10).wait(2150));

	// status
	this.instance_260 = new lib.Tween224("synched",0);
	this.instance_260.setTransform(556.65,-92.2);
	this.instance_260.alpha = 0;
	this.instance_260._off = true;

	this.instance_261 = new lib.Tween225("synched",0);
	this.instance_261.setTransform(556.65,128.05);

	this.instance_262 = new lib.Tween226("synched",0);
	this.instance_262.setTransform(556.65,128.05);
	this.instance_262._off = true;

	this.instance_263 = new lib.Tween227("synched",0);
	this.instance_263.setTransform(556.65,-58.15);
	this.instance_263.alpha = 0;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_260}]},1319).to({state:[{t:this.instance_261}]},10).to({state:[{t:this.instance_262}]},25).to({state:[{t:this.instance_263}]},15).to({state:[]},20).wait(2175));
	this.timeline.addTween(cjs.Tween.get(this.instance_260).wait(1319).to({_off:false},0).to({_off:true,y:128.05,alpha:1},10).wait(2235));
	this.timeline.addTween(cjs.Tween.get(this.instance_262).wait(1354).to({_off:false},0).to({_off:true,y:-58.15,alpha:0},15).wait(2195));

	// btn_forward
	this.btn_forward_16 = new lib.btn_forward();
	this.btn_forward_16.name = "btn_forward_16";
	this.btn_forward_16.setTransform(743.45,459.5);
	this.btn_forward_16.alpha = 0;
	this.btn_forward_16._off = true;
	new cjs.ButtonHelper(this.btn_forward_16, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.btn_forward_16).wait(1319).to({_off:false},0).to({alpha:1},10).to({_off:true},60).wait(2175));

	// btn_three_stat_copy
	this.instance_264 = new lib.Tween103("synched",0);
	this.instance_264.setTransform(694.35,202.5);
	this.instance_264.alpha = 0;
	this.instance_264._off = true;

	this.instance_265 = new lib.Tween104("synched",0);
	this.instance_265.setTransform(694.35,189.55);
	this.instance_265._off = true;

	this.instance_266 = new lib.Tween105("synched",0);
	this.instance_266.setTransform(694.35,184);
	this.instance_266.alpha = 0;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_264}]},1339).to({state:[{t:this.instance_265}]},20).to({state:[{t:this.instance_266}]},10).to({state:[]},20).to({state:[]},433).wait(1742));
	this.timeline.addTween(cjs.Tween.get(this.instance_264).wait(1339).to({_off:false},0).to({_off:true,y:189.55,alpha:1},20).wait(2205));
	this.timeline.addTween(cjs.Tween.get(this.instance_265).wait(1339).to({_off:false},20).to({_off:true,y:184,alpha:0},10).wait(2195));

	// btn_three_result_text_2_copy
	this.instance_267 = new lib.Tween101("synched",0);
	this.instance_267.setTransform(512.35,383.85);
	this.instance_267.alpha = 0;
	this.instance_267._off = true;

	this.instance_268 = new lib.Tween102("synched",0);
	this.instance_268.setTransform(512.35,383.85);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_267}]},1329).to({state:[{t:this.instance_268}]},10).to({state:[]},50).to({state:[]},423).wait(1752));
	this.timeline.addTween(cjs.Tween.get(this.instance_267).wait(1329).to({_off:false},0).to({_off:true,alpha:1},10).wait(2225));

	// btn_three_result_text_copy
	this.instance_269 = new lib.Tween99("synched",0);
	this.instance_269.setTransform(512.35,370);
	this.instance_269.alpha = 0;
	this.instance_269._off = true;

	this.instance_270 = new lib.Tween100("synched",0);
	this.instance_270.setTransform(512.35,370);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_269}]},1319).to({state:[{t:this.instance_270}]},10).to({state:[]},60).to({state:[]},413).wait(1762));
	this.timeline.addTween(cjs.Tween.get(this.instance_269).wait(1319).to({_off:false},0).to({_off:true,alpha:1},10).wait(2235));

	// btn_three_result_copy
	this.instance_271 = new lib.Tween95("synched",0);
	this.instance_271.setTransform(512.25,351.7);
	this.instance_271.alpha = 0;
	this.instance_271._off = true;

	this.instance_272 = new lib.Tween96("synched",0);
	this.instance_272.setTransform(512.25,351.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_271}]},1309).to({state:[{t:this.instance_272}]},10).to({state:[]},70).to({state:[]},403).wait(1772));
	this.timeline.addTween(cjs.Tween.get(this.instance_271).wait(1309).to({_off:false},0).to({_off:true,alpha:1},10).wait(2245));

	// status
	this.instance_273 = new lib.Tween224("synched",0);
	this.instance_273.setTransform(556.65,-92.2);
	this.instance_273.alpha = 0;
	this.instance_273._off = true;

	this.instance_274 = new lib.Tween225("synched",0);
	this.instance_274.setTransform(556.65,128.05);

	this.instance_275 = new lib.Tween226("synched",0);
	this.instance_275.setTransform(556.65,128.05);
	this.instance_275._off = true;

	this.instance_276 = new lib.Tween227("synched",0);
	this.instance_276.setTransform(556.65,-58.15);
	this.instance_276.alpha = 0;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_273}]},1238).to({state:[{t:this.instance_274}]},10).to({state:[{t:this.instance_275}]},26).to({state:[{t:this.instance_276}]},14).to({state:[]},20).wait(2256));
	this.timeline.addTween(cjs.Tween.get(this.instance_273).wait(1238).to({_off:false},0).to({_off:true,y:128.05,alpha:1},10).wait(2316));
	this.timeline.addTween(cjs.Tween.get(this.instance_275).wait(1274).to({_off:false},0).to({_off:true,y:-58.15,alpha:0},14).wait(2276));

	// btn_forward
	this.btn_forward_15 = new lib.btn_forward();
	this.btn_forward_15.name = "btn_forward_15";
	this.btn_forward_15.setTransform(743.45,459.5);
	this.btn_forward_15.alpha = 0;
	this.btn_forward_15._off = true;
	new cjs.ButtonHelper(this.btn_forward_15, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.btn_forward_15).wait(1238).to({_off:false},0).to({alpha:1},10).to({_off:true},60).wait(2256));

	// btn_three_stat
	this.instance_277 = new lib.Tween103("synched",0);
	this.instance_277.setTransform(694.35,202.5);
	this.instance_277.alpha = 0;
	this.instance_277._off = true;

	this.instance_278 = new lib.Tween104("synched",0);
	this.instance_278.setTransform(694.35,189.55);
	this.instance_278._off = true;

	this.instance_279 = new lib.Tween105("synched",0);
	this.instance_279.setTransform(694.35,184);
	this.instance_279.alpha = 0;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_277}]},1258).to({state:[{t:this.instance_278}]},20).to({state:[{t:this.instance_279}]},10).to({state:[]},20).to({state:[]},433).wait(1823));
	this.timeline.addTween(cjs.Tween.get(this.instance_277).wait(1258).to({_off:false},0).to({_off:true,y:189.55,alpha:1},20).wait(2286));
	this.timeline.addTween(cjs.Tween.get(this.instance_278).wait(1258).to({_off:false},20).to({_off:true,y:184,alpha:0},10).wait(2276));

	// btn_three_result_text_2
	this.instance_280 = new lib.Tween101("synched",0);
	this.instance_280.setTransform(512.35,383.85);
	this.instance_280.alpha = 0;
	this.instance_280._off = true;

	this.instance_281 = new lib.Tween102("synched",0);
	this.instance_281.setTransform(512.35,383.85);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_280}]},1248).to({state:[{t:this.instance_281}]},10).to({state:[]},50).to({state:[]},423).wait(1833));
	this.timeline.addTween(cjs.Tween.get(this.instance_280).wait(1248).to({_off:false},0).to({_off:true,alpha:1},10).wait(2306));

	// btn_three_result_text
	this.instance_282 = new lib.Tween99("synched",0);
	this.instance_282.setTransform(512.35,370);
	this.instance_282.alpha = 0;
	this.instance_282._off = true;

	this.instance_283 = new lib.Tween100("synched",0);
	this.instance_283.setTransform(512.35,370);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_282}]},1238).to({state:[{t:this.instance_283}]},10).to({state:[]},60).to({state:[]},413).wait(1843));
	this.timeline.addTween(cjs.Tween.get(this.instance_282).wait(1238).to({_off:false},0).to({_off:true,alpha:1},10).wait(2316));

	// btn_three_result
	this.instance_284 = new lib.Tween95("synched",0);
	this.instance_284.setTransform(512.25,351.7);
	this.instance_284.alpha = 0;
	this.instance_284._off = true;

	this.instance_285 = new lib.Tween96("synched",0);
	this.instance_285.setTransform(512.25,351.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_284}]},1228).to({state:[{t:this.instance_285}]},10).to({state:[]},70).to({state:[]},403).wait(1853));
	this.timeline.addTween(cjs.Tween.get(this.instance_284).wait(1228).to({_off:false},0).to({_off:true,alpha:1},10).wait(2326));

	// status
	this.instance_286 = new lib.Tween224("synched",0);
	this.instance_286.setTransform(556.65,-92.2);
	this.instance_286.alpha = 0;
	this.instance_286._off = true;

	this.instance_287 = new lib.Tween225("synched",0);
	this.instance_287.setTransform(556.65,128.05);

	this.instance_288 = new lib.Tween226("synched",0);
	this.instance_288.setTransform(556.65,128.05);
	this.instance_288._off = true;

	this.instance_289 = new lib.Tween227("synched",0);
	this.instance_289.setTransform(556.65,-58.15);
	this.instance_289.alpha = 0;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_286}]},1156).to({state:[{t:this.instance_287}]},10).to({state:[{t:this.instance_288}]},23).to({state:[{t:this.instance_289}]},17).to({state:[]},20).wait(2338));
	this.timeline.addTween(cjs.Tween.get(this.instance_286).wait(1156).to({_off:false},0).to({_off:true,y:128.05,alpha:1},10).wait(2398));
	this.timeline.addTween(cjs.Tween.get(this.instance_288).wait(1189).to({_off:false},0).to({_off:true,y:-58.15,alpha:0},17).wait(2358));

	// btn_forward
	this.btn_forward_14 = new lib.btn_forward();
	this.btn_forward_14.name = "btn_forward_14";
	this.btn_forward_14.setTransform(743.45,459.5);
	this.btn_forward_14.alpha = 0;
	this.btn_forward_14._off = true;
	new cjs.ButtonHelper(this.btn_forward_14, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.btn_forward_14).wait(1156).to({_off:false},0).to({alpha:1},10).to({_off:true},60).wait(2338));

	// btn_two_stat_copy
	this.instance_290 = new lib.Tween97("synched",0);
	this.instance_290.setTransform(732.5,201.7);
	this.instance_290.alpha = 0;
	this.instance_290._off = true;

	this.instance_291 = new lib.Tween98("synched",0);
	this.instance_291.setTransform(732.5,189.55);
	this.instance_291._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_290).wait(1176).to({_off:false},0).to({_off:true,y:189.55,alpha:1},20).wait(2368));
	this.timeline.addTween(cjs.Tween.get(this.instance_291).wait(1176).to({_off:false},20).to({y:188.2,alpha:0},10).to({_off:true},20).wait(2338));

	// btn_two_result_text_2_copy
	this.instance_292 = new lib.Tween93("synched",0);
	this.instance_292.setTransform(512.35,383.85);
	this.instance_292.alpha = 0;
	this.instance_292._off = true;

	this.instance_293 = new lib.Tween94("synched",0);
	this.instance_293.setTransform(512.35,383.85);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_292}]},1166).to({state:[{t:this.instance_293}]},10).to({state:[]},50).to({state:[]},488).wait(1850));
	this.timeline.addTween(cjs.Tween.get(this.instance_292).wait(1166).to({_off:false},0).to({_off:true,alpha:1},10).wait(2388));

	// btn_two_result_text_copy
	this.instance_294 = new lib.Tween91("synched",0);
	this.instance_294.setTransform(512.35,370);
	this.instance_294.alpha = 0;
	this.instance_294._off = true;

	this.instance_295 = new lib.Tween92("synched",0);
	this.instance_295.setTransform(512.35,370);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_294}]},1156).to({state:[{t:this.instance_295}]},10).to({state:[]},60).to({state:[]},478).wait(1860));
	this.timeline.addTween(cjs.Tween.get(this.instance_294).wait(1156).to({_off:false},0).to({_off:true,alpha:1},10).wait(2398));

	// btn_two_result_copy
	this.instance_296 = new lib.Tween95("synched",0);
	this.instance_296.setTransform(512.25,351.7);
	this.instance_296.alpha = 0;
	this.instance_296._off = true;

	this.instance_297 = new lib.Tween96("synched",0);
	this.instance_297.setTransform(512.25,351.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_296}]},1146).to({state:[{t:this.instance_297}]},10).to({state:[]},70).to({state:[]},468).wait(1870));
	this.timeline.addTween(cjs.Tween.get(this.instance_296).wait(1146).to({_off:false},0).to({_off:true,alpha:1},10).wait(2408));

	// status
	this.instance_298 = new lib.Tween224("synched",0);
	this.instance_298.setTransform(556.65,-92.2);
	this.instance_298.alpha = 0;
	this.instance_298._off = true;

	this.instance_299 = new lib.Tween225("synched",0);
	this.instance_299.setTransform(556.65,128.05);

	this.instance_300 = new lib.Tween226("synched",0);
	this.instance_300.setTransform(556.65,128.05);
	this.instance_300._off = true;

	this.instance_301 = new lib.Tween227("synched",0);
	this.instance_301.setTransform(556.65,-58.15);
	this.instance_301.alpha = 0;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_298}]},1075).to({state:[{t:this.instance_299}]},10).to({state:[{t:this.instance_300}]},24).to({state:[{t:this.instance_301}]},16).to({state:[]},20).wait(2419));
	this.timeline.addTween(cjs.Tween.get(this.instance_298).wait(1075).to({_off:false},0).to({_off:true,y:128.05,alpha:1},10).wait(2479));
	this.timeline.addTween(cjs.Tween.get(this.instance_300).wait(1109).to({_off:false},0).to({_off:true,y:-58.15,alpha:0},16).wait(2439));

	// btn_forward
	this.btn_forward_13 = new lib.btn_forward();
	this.btn_forward_13.name = "btn_forward_13";
	this.btn_forward_13.setTransform(743.45,458.25);
	this.btn_forward_13.alpha = 0;
	this.btn_forward_13._off = true;
	new cjs.ButtonHelper(this.btn_forward_13, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.btn_forward_13).wait(1075).to({_off:false},0).to({alpha:1},10).to({_off:true},60).wait(2419));

	// btn_two_stat
	this.instance_302 = new lib.Tween97("synched",0);
	this.instance_302.setTransform(732.5,201.7);
	this.instance_302.alpha = 0;
	this.instance_302._off = true;

	this.instance_303 = new lib.Tween98("synched",0);
	this.instance_303.setTransform(732.5,189.55);
	this.instance_303._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_302).wait(1095).to({_off:false},0).to({_off:true,y:189.55,alpha:1},20).wait(2449));
	this.timeline.addTween(cjs.Tween.get(this.instance_303).wait(1095).to({_off:false},20).to({y:188.2,alpha:0},10).to({_off:true},20).wait(2419));

	// btn_two_result_text_2
	this.instance_304 = new lib.Tween93("synched",0);
	this.instance_304.setTransform(512.35,383.85);
	this.instance_304.alpha = 0;
	this.instance_304._off = true;

	this.instance_305 = new lib.Tween94("synched",0);
	this.instance_305.setTransform(512.35,383.85);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_304}]},1085).to({state:[{t:this.instance_305}]},10).to({state:[]},50).to({state:[]},488).wait(1931));
	this.timeline.addTween(cjs.Tween.get(this.instance_304).wait(1085).to({_off:false},0).to({_off:true,alpha:1},10).wait(2469));

	// btn_two_result_text
	this.instance_306 = new lib.Tween91("synched",0);
	this.instance_306.setTransform(512.35,370);
	this.instance_306.alpha = 0;
	this.instance_306._off = true;

	this.instance_307 = new lib.Tween92("synched",0);
	this.instance_307.setTransform(512.35,370);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_306}]},1075).to({state:[{t:this.instance_307}]},10).to({state:[]},60).to({state:[]},478).wait(1941));
	this.timeline.addTween(cjs.Tween.get(this.instance_306).wait(1075).to({_off:false},0).to({_off:true,alpha:1},10).wait(2479));

	// btn_two_result
	this.instance_308 = new lib.Tween95("synched",0);
	this.instance_308.setTransform(512.25,351.7);
	this.instance_308.alpha = 0;
	this.instance_308._off = true;

	this.instance_309 = new lib.Tween96("synched",0);
	this.instance_309.setTransform(512.25,351.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_308}]},1065).to({state:[{t:this.instance_309}]},10).to({state:[]},70).to({state:[]},468).wait(1951));
	this.timeline.addTween(cjs.Tween.get(this.instance_308).wait(1065).to({_off:false},0).to({_off:true,alpha:1},10).wait(2489));

	// status
	this.instance_310 = new lib.Tween224("synched",0);
	this.instance_310.setTransform(556.65,-92.2);
	this.instance_310.alpha = 0;
	this.instance_310._off = true;

	this.instance_311 = new lib.Tween225("synched",0);
	this.instance_311.setTransform(556.65,128.05);
	this.instance_311._off = true;

	this.instance_312 = new lib.Tween227("synched",0);
	this.instance_312.setTransform(556.65,-58.15);
	this.instance_312.alpha = 0;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_310}]},994).to({state:[{t:this.instance_311}]},10).to({state:[{t:this.instance_311}]},25).to({state:[{t:this.instance_312}]},15).to({state:[]},20).wait(2500));
	this.timeline.addTween(cjs.Tween.get(this.instance_310).wait(994).to({_off:false},0).to({_off:true,y:128.05,alpha:1},10).wait(2560));
	this.timeline.addTween(cjs.Tween.get(this.instance_311).wait(994).to({_off:false},10).wait(25).to({startPosition:0},0).to({_off:true,y:-58.15,alpha:0},15).wait(2520));

	// btn_forward
	this.btn_forward_12 = new lib.btn_forward();
	this.btn_forward_12.name = "btn_forward_12";
	this.btn_forward_12.setTransform(743.45,431.5);
	this.btn_forward_12._off = true;
	new cjs.ButtonHelper(this.btn_forward_12, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.btn_forward_12).wait(994).to({_off:false},0).wait(10).to({_off:true},60).wait(2500));

	// btn_one_stat_copy
	this.instance_313 = new lib.Tween87("synched",0);
	this.instance_313.setTransform(715.1,201.75);
	this.instance_313.alpha = 0;
	this.instance_313._off = true;

	this.instance_314 = new lib.Tween88("synched",0);
	this.instance_314.setTransform(715.1,189.55);
	this.instance_314._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_313).wait(1014).to({_off:false},0).to({_off:true,y:189.55,alpha:1},20).wait(2530));
	this.timeline.addTween(cjs.Tween.get(this.instance_314).wait(1014).to({_off:false},20).to({y:185.85,alpha:0},10).to({_off:true},20).wait(2500));

	// btn_one_result_text_2_copy
	this.instance_315 = new lib.Tween85("synched",0);
	this.instance_315.setTransform(512.35,370);
	this.instance_315.alpha = 0;
	this.instance_315._off = true;

	this.instance_316 = new lib.Tween86("synched",0);
	this.instance_316.setTransform(512.35,370);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_315}]},1004).to({state:[{t:this.instance_316}]},10).to({state:[]},50).to({state:[]},551).wait(1949));
	this.timeline.addTween(cjs.Tween.get(this.instance_315).wait(1004).to({_off:false},0).to({_off:true,alpha:1},10).wait(2550));

	// btn_one_result_text_copy
	this.instance_317 = new lib.Tween81("synched",0);
	this.instance_317.setTransform(512.35,370);
	this.instance_317.alpha = 0;
	this.instance_317._off = true;

	this.instance_318 = new lib.Tween82("synched",0);
	this.instance_318.setTransform(512.35,370);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_317}]},994).to({state:[{t:this.instance_318}]},10).to({state:[]},60).to({state:[]},541).wait(1959));
	this.timeline.addTween(cjs.Tween.get(this.instance_317).wait(994).to({_off:false},0).to({_off:true,alpha:1},10).wait(2560));

	// btn_one_result_copy
	this.instance_319 = new lib.Tween79("synched",0);
	this.instance_319.setTransform(512.25,337.7);
	this.instance_319.alpha = 0;
	this.instance_319._off = true;

	this.instance_320 = new lib.Tween80("synched",0);
	this.instance_320.setTransform(512.25,337.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_319}]},984).to({state:[{t:this.instance_320}]},10).to({state:[]},70).to({state:[]},531).wait(1969));
	this.timeline.addTween(cjs.Tween.get(this.instance_319).wait(984).to({_off:false},0).to({_off:true,alpha:1},10).wait(2570));

	// status
	this.instance_321 = new lib.Tween224("synched",0);
	this.instance_321.setTransform(556.65,-92.2);
	this.instance_321.alpha = 0;
	this.instance_321._off = true;

	this.instance_322 = new lib.Tween225("synched",0);
	this.instance_322.setTransform(556.65,128.05);

	this.instance_323 = new lib.Tween226("synched",0);
	this.instance_323.setTransform(556.65,128.05);
	this.instance_323._off = true;

	this.instance_324 = new lib.Tween227("synched",0);
	this.instance_324.setTransform(556.65,-58.15);
	this.instance_324.alpha = 0;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_321}]},913).to({state:[{t:this.instance_322}]},10).to({state:[{t:this.instance_323}]},26).to({state:[{t:this.instance_324}]},14).to({state:[]},20).wait(2581));
	this.timeline.addTween(cjs.Tween.get(this.instance_321).wait(913).to({_off:false},0).to({_off:true,y:128.05,alpha:1},10).wait(2641));
	this.timeline.addTween(cjs.Tween.get(this.instance_323).wait(949).to({_off:false},0).to({_off:true,y:-58.15,alpha:0},14).wait(2601));

	// btn_forward
	this.btn_forward_11 = new lib.btn_forward();
	this.btn_forward_11.name = "btn_forward_11";
	this.btn_forward_11.setTransform(743.45,431.5);
	this.btn_forward_11.alpha = 0;
	this.btn_forward_11._off = true;
	new cjs.ButtonHelper(this.btn_forward_11, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.btn_forward_11).wait(913).to({_off:false},0).to({alpha:1},10).to({_off:true},60).wait(2581));

	// btn_one_stat
	this.instance_325 = new lib.Tween87("synched",0);
	this.instance_325.setTransform(715.1,201.75);
	this.instance_325.alpha = 0;
	this.instance_325._off = true;

	this.instance_326 = new lib.Tween88("synched",0);
	this.instance_326.setTransform(715.1,189.55);
	this.instance_326._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_325).wait(933).to({_off:false},0).to({_off:true,y:189.55,alpha:1},20).wait(2611));
	this.timeline.addTween(cjs.Tween.get(this.instance_326).wait(933).to({_off:false},20).to({y:185.85,alpha:0},10).to({_off:true},20).wait(2581));

	// btn_one_result_text_2
	this.instance_327 = new lib.Tween85("synched",0);
	this.instance_327.setTransform(512.35,370);
	this.instance_327.alpha = 0;
	this.instance_327._off = true;

	this.instance_328 = new lib.Tween86("synched",0);
	this.instance_328.setTransform(512.35,370);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_327}]},923).to({state:[{t:this.instance_328}]},10).to({state:[]},50).to({state:[]},551).wait(2030));
	this.timeline.addTween(cjs.Tween.get(this.instance_327).wait(923).to({_off:false},0).to({_off:true,alpha:1},10).wait(2631));

	// btn_one_result_text
	this.instance_329 = new lib.Tween81("synched",0);
	this.instance_329.setTransform(512.35,370);
	this.instance_329.alpha = 0;
	this.instance_329._off = true;

	this.instance_330 = new lib.Tween82("synched",0);
	this.instance_330.setTransform(512.35,370);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_329}]},913).to({state:[{t:this.instance_330}]},10).to({state:[]},60).to({state:[]},541).wait(2040));
	this.timeline.addTween(cjs.Tween.get(this.instance_329).wait(913).to({_off:false},0).to({_off:true,alpha:1},10).wait(2641));

	// btn_one_result
	this.instance_331 = new lib.Tween79("synched",0);
	this.instance_331.setTransform(512.25,337.7);
	this.instance_331.alpha = 0;
	this.instance_331._off = true;

	this.instance_332 = new lib.Tween80("synched",0);
	this.instance_332.setTransform(512.25,337.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_331}]},903).to({state:[{t:this.instance_332}]},10).to({state:[]},70).to({state:[]},531).wait(2050));
	this.timeline.addTween(cjs.Tween.get(this.instance_331).wait(903).to({_off:false},0).to({_off:true,alpha:1},10).wait(2651));

	// arrow
	this.instance_333 = new lib.arrow();
	this.instance_333.setTransform(542,503,0.4095,0.5179,0,-90.0017,90);

	this.text_18 = new cjs.Text("It's time for you to make a choice! Select one and see what happens!", "normal 700 12px 'Inter'", "#FFFFFF");
	this.text_18.lineHeight = 21;
	this.text_18.lineWidth = 118;
	this.text_18.parent = this;
	this.text_18.setTransform(629.65,499.35);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_18);
	}

	this.text_19 = new cjs.Text("Tips #2", "normal 700 17px 'Inter'");
	this.text_19.textAlign = "center";
	this.text_19.lineHeight = 29;
	this.text_19.lineWidth = 90;
	this.text_19.parent = this;
	this.text_19.setTransform(687.95,467.2);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_19);
	}

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f().s("#FFFFFF").ss(1,1,1).p("AmpihINTAAQA+AAAsAsQAsAsAAA+IAAAXQAAA+gsAsQgsAsg+AAItTAAQg+AAgsgsQgsgsAAg+IAAgXQAAg+AsgsQAsgsA+AAg");
	this.shape_8.setTransform(687.95,474.425);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFFFF").s().p("AmpCiQg+AAgsgsQgsgsAAg+IAAgXQAAg+AsgsQAsgsA+AAINTAAQA+AAAsAsQAsAsAAA+IAAAXQAAA+gsAsQgsAsg+AAg");
	this.shape_9.setTransform(687.95,474.425);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f().s("#FFFFFF").ss(1,1,1).p("ApSpXISlAAQCWAAAACWIAAODQAACWiWAAIylAAQiWAAAAiWIAAuDQAAiWCWAAg");
	this.shape_10.setTransform(687.975,533.325);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("rgba(102,102,102,0)").s().p("ApSJYQiWAAAAiWIAAuDQAAiWCWAAISlAAQCWAAAACWIAAODQAACWiWAAg");
	this.shape_11.setTransform(687.975,533.325);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.text_19},{t:this.text_18},{t:this.instance_333}]},886).to({state:[]},10).wait(2668));

	// btn_three
	this.instance_334 = new lib.btn_scene_1_3();
	this.instance_334.setTransform(316.6,590.55);
	this.instance_334.alpha = 0;
	this.instance_334._off = true;
	new cjs.ButtonHelper(this.instance_334, 0, 1, 1);

	this.btn_scene_1_3 = new lib.btn_scene_1_3();
	this.btn_scene_1_3.name = "btn_scene_1_3";
	this.btn_scene_1_3.setTransform(316.6,648.6);
	new cjs.ButtonHelper(this.btn_scene_1_3, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_334}]},876).to({state:[{t:this.btn_scene_1_3}]},10).to({state:[{t:this.btn_scene_1_3}]},9).to({state:[]},1).to({state:[]},208).wait(2460));
	this.timeline.addTween(cjs.Tween.get(this.instance_334).wait(876).to({_off:false},0).to({_off:true,y:648.6,alpha:1},10).wait(2678));

	// btn_two
	this.instance_335 = new lib.btn_scene_1_2();
	this.instance_335.setTransform(316.6,533.55);
	this.instance_335.alpha = 0;
	this.instance_335._off = true;
	new cjs.ButtonHelper(this.instance_335, 0, 1, 1);

	this.btn_scene_1_2 = new lib.btn_scene_1_2();
	this.btn_scene_1_2.name = "btn_scene_1_2";
	this.btn_scene_1_2.setTransform(316.6,590.55);
	new cjs.ButtonHelper(this.btn_scene_1_2, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_335}]},866).to({state:[{t:this.btn_scene_1_2}]},10).to({state:[{t:this.btn_scene_1_2}]},19).to({state:[]},1).to({state:[]},208).wait(2460));
	this.timeline.addTween(cjs.Tween.get(this.instance_335).wait(866).to({_off:false},0).to({_off:true,y:590.55,alpha:1},10).wait(2688));

	// btn_one
	this.instance_336 = new lib.btn_scene_1_1();
	this.instance_336.setTransform(316.6,491.55);
	this.instance_336.alpha = 0;
	this.instance_336._off = true;
	new cjs.ButtonHelper(this.instance_336, 0, 1, 1);

	this.btn_scene_1_1 = new lib.btn_scene_1_1();
	this.btn_scene_1_1.name = "btn_scene_1_1";
	this.btn_scene_1_1.setTransform(316.6,533.55);
	new cjs.ButtonHelper(this.btn_scene_1_1, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_336}]},857).to({state:[{t:this.btn_scene_1_1}]},9).to({state:[{t:this.btn_scene_1_1}]},29).to({state:[]},1).to({state:[]},208).wait(2460));
	this.timeline.addTween(cjs.Tween.get(this.instance_336).wait(857).to({_off:false},0).to({_off:true,y:533.55,alpha:1},9).wait(2698));

	// you_dialogue_1
	this.instance_337 = new lib.Tween61("synched",0);
	this.instance_337.setTransform(315.1,493.7);
	this.instance_337.alpha = 0;
	this.instance_337._off = true;

	this.instance_338 = new lib.Tween62("synched",0);
	this.instance_338.setTransform(315.1,493.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_337}]},848).to({state:[{t:this.instance_338}]},9).to({state:[]},39).to({state:[]},208).wait(2460));
	this.timeline.addTween(cjs.Tween.get(this.instance_337).wait(848).to({_off:false},0).to({_off:true,alpha:1},9).wait(2707));

	// you_dialogue
	this.text_20 = new cjs.Text("YOU", "normal 600 28px 'Playfair Display'", "#FFFFFF");
	this.text_20.textAlign = "center";
	this.text_20.lineHeight = 41;
	this.text_20.lineWidth = 153;
	this.text_20.parent = this;
	this.text_20.setTransform(414.5,428.75);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text_20);
	}
	this.text_20._off = true;

	this.timeline.addTween(cjs.Tween.get(this.text_20).wait(848).to({_off:false},0).to({_off:true},48).wait(2668));

	// you_dialogue_box
	this.instance_339 = new lib.CachedBmp_197();
	this.instance_339.setTransform(164.75,422.9,0.5,0.5);

	this.instance_340 = new lib.CachedBmp_182();
	this.instance_340.setTransform(99,416.75,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_340},{t:this.instance_339}]},848).to({state:[]},48).to({state:[]},208).wait(2460));

	// you_female
	this.instance_341 = new lib.Tween42("synched",0);
	this.instance_341.setTransform(201.5,363.7);
	this.instance_341._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_341).wait(848).to({_off:false},0).to({_off:true},48).wait(2668));

	// btn_forward
	this.btn_forward_10 = new lib.btn_forward();
	this.btn_forward_10.name = "btn_forward_10";
	this.btn_forward_10.setTransform(500.05,573.15);
	this.btn_forward_10.alpha = 0;
	this.btn_forward_10._off = true;
	new cjs.ButtonHelper(this.btn_forward_10, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.btn_forward_10).wait(816).to({_off:false},0).to({alpha:1},11).to({_off:true},21).wait(2716));

	// you_dialogue_1
	this.instance_342 = new lib.Tween60("synched",0);
	this.instance_342.setTransform(315.1,527.3);
	this.instance_342.alpha = 0;
	this.instance_342._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_342).wait(827).to({_off:false},0).to({alpha:1},9).to({_off:true},12).wait(2716));

	// you_dialogue
	this.text_21 = new cjs.Text("YOU", "normal 600 28px 'Playfair Display'", "#FFFFFF");
	this.text_21.textAlign = "center";
	this.text_21.lineHeight = 41;
	this.text_21.lineWidth = 153;
	this.text_21.parent = this;
	this.text_21.setTransform(414.5,428.75);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text_21);
	}
	this.text_21._off = true;

	this.timeline.addTween(cjs.Tween.get(this.text_21).wait(816).to({_off:false},0).to({_off:true},32).wait(2716));

	// you_dialogue_box
	this.instance_343 = new lib.CachedBmp_197();
	this.instance_343.setTransform(164.75,422.9,0.5,0.5);

	this.instance_344 = new lib.CachedBmp_184();
	this.instance_344.setTransform(99,416.75,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_344},{t:this.instance_343}]},816).to({state:[]},32).to({state:[]},256).wait(2460));

	// you_female
	this.instance_345 = new lib.Tween42("synched",0);
	this.instance_345.setTransform(-3.5,523.75,0.4891,0.482);
	this.instance_345.alpha = 0;
	this.instance_345._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_345).wait(805).to({_off:false},0).to({scaleX:1,scaleY:1,x:201.5,y:363.7,alpha:1},11).to({_off:true},32).wait(2716));

	// arrow
	this.instance_346 = new lib.arrow();
	this.instance_346.setTransform(542,503,0.4095,0.5179,0,-90.0017,90);

	this.text_22 = new cjs.Text("It's time for you to make a choice! Select one and see what happens!", "normal 700 12px 'Inter'", "#FFFFFF");
	this.text_22.lineHeight = 21;
	this.text_22.lineWidth = 118;
	this.text_22.parent = this;
	this.text_22.setTransform(629.65,499.35);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_22);
	}

	this.text_23 = new cjs.Text("Tips #2", "normal 700 17px 'Inter'");
	this.text_23.textAlign = "center";
	this.text_23.lineHeight = 29;
	this.text_23.lineWidth = 90;
	this.text_23.parent = this;
	this.text_23.setTransform(687.95,467.2);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_23);
	}

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f().s("#FFFFFF").ss(1,1,1).p("AmpihINTAAQA+AAAsAsQAsAsAAA+IAAAXQAAA+gsAsQgsAsg+AAItTAAQg+AAgsgsQgsgsAAg+IAAgXQAAg+AsgsQAsgsA+AAg");
	this.shape_12.setTransform(687.95,474.425);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#FFFFFF").s().p("AmpCiQg+AAgsgsQgsgsAAg+IAAgXQAAg+AsgsQAsgsA+AAINTAAQA+AAAsAsQAsAsAAA+IAAAXQAAA+gsAsQgsAsg+AAg");
	this.shape_13.setTransform(687.95,474.425);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f().s("#FFFFFF").ss(1,1,1).p("ApSpXISlAAQCWAAAACWIAAODQAACWiWAAIylAAQiWAAAAiWIAAuDQAAiWCWAAg");
	this.shape_14.setTransform(687.975,533.325);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("rgba(102,102,102,0)").s().p("ApSJYQiWAAAAiWIAAuDQAAiWCWAAISlAAQCWAAAACWIAAODQAACWiWAAg");
	this.shape_15.setTransform(687.975,533.325);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape_15},{t:this.shape_14},{t:this.shape_13},{t:this.shape_12},{t:this.text_23},{t:this.text_22},{t:this.instance_346}]},788).to({state:[]},10).wait(2766));

	// btn_three
	this.instance_347 = new lib.btn_scene_1_3();
	this.instance_347.setTransform(316.6,590.55);
	this.instance_347.alpha = 0;
	this.instance_347._off = true;
	new cjs.ButtonHelper(this.instance_347, 0, 1, 1);

	this.btn_male_scene_1_3 = new lib.btn_scene_1_3();
	this.btn_male_scene_1_3.name = "btn_male_scene_1_3";
	this.btn_male_scene_1_3.setTransform(316.6,648.6);
	new cjs.ButtonHelper(this.btn_male_scene_1_3, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_347}]},778).to({state:[{t:this.btn_male_scene_1_3}]},10).to({state:[{t:this.btn_male_scene_1_3}]},9).to({state:[]},1).to({state:[]},298).wait(2468));
	this.timeline.addTween(cjs.Tween.get(this.instance_347).wait(778).to({_off:false},0).to({_off:true,y:648.6,alpha:1},10).wait(2776));

	// btn_two
	this.instance_348 = new lib.btn_scene_1_2();
	this.instance_348.setTransform(316.6,533.55);
	this.instance_348.alpha = 0;
	this.instance_348._off = true;
	new cjs.ButtonHelper(this.instance_348, 0, 1, 1);

	this.btn_male_scene_1_2 = new lib.btn_scene_1_2();
	this.btn_male_scene_1_2.name = "btn_male_scene_1_2";
	this.btn_male_scene_1_2.setTransform(316.6,590.55);
	new cjs.ButtonHelper(this.btn_male_scene_1_2, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_348}]},768).to({state:[{t:this.btn_male_scene_1_2}]},10).to({state:[{t:this.btn_male_scene_1_2}]},19).to({state:[]},1).to({state:[]},298).wait(2468));
	this.timeline.addTween(cjs.Tween.get(this.instance_348).wait(768).to({_off:false},0).to({_off:true,y:590.55,alpha:1},10).wait(2786));

	// btn_one
	this.instance_349 = new lib.btn_scene_1_1();
	this.instance_349.setTransform(316.6,491.55);
	this.instance_349.alpha = 0;
	this.instance_349._off = true;
	new cjs.ButtonHelper(this.instance_349, 0, 1, 1);

	this.btn_male_scene_1_1 = new lib.btn_scene_1_1();
	this.btn_male_scene_1_1.name = "btn_male_scene_1_1";
	this.btn_male_scene_1_1.setTransform(316.6,533.55);
	new cjs.ButtonHelper(this.btn_male_scene_1_1, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_349}]},759).to({state:[{t:this.btn_male_scene_1_1}]},9).to({state:[{t:this.btn_male_scene_1_1}]},29).to({state:[]},1).to({state:[]},298).wait(2468));
	this.timeline.addTween(cjs.Tween.get(this.instance_349).wait(759).to({_off:false},0).to({_off:true,y:533.55,alpha:1},9).wait(2796));

	// you_dialogue_1
	this.instance_350 = new lib.Tween61("synched",0);
	this.instance_350.setTransform(315.1,493.7);
	this.instance_350.alpha = 0;
	this.instance_350._off = true;

	this.instance_351 = new lib.Tween62("synched",0);
	this.instance_351.setTransform(315.1,493.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_350}]},750).to({state:[{t:this.instance_351}]},9).to({state:[]},39).to({state:[]},298).wait(2468));
	this.timeline.addTween(cjs.Tween.get(this.instance_350).wait(750).to({_off:false},0).to({_off:true,alpha:1},9).wait(2805));

	// you_dialogue
	this.text_24 = new cjs.Text("YOU", "normal 600 28px 'Playfair Display'", "#FFFFFF");
	this.text_24.textAlign = "center";
	this.text_24.lineHeight = 41;
	this.text_24.lineWidth = 153;
	this.text_24.parent = this;
	this.text_24.setTransform(414.5,428.75);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text_24);
	}
	this.text_24._off = true;

	this.timeline.addTween(cjs.Tween.get(this.text_24).wait(750).to({_off:false},0).to({_off:true},48).wait(2766));

	// you_dialogue_box
	this.instance_352 = new lib.CachedBmp_197();
	this.instance_352.setTransform(164.75,422.9,0.5,0.5);

	this.instance_353 = new lib.CachedBmp_182();
	this.instance_353.setTransform(99,416.75,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_353},{t:this.instance_352}]},750).to({state:[]},48).to({state:[]},298).wait(2468));

	// you_male
	this.instance_354 = new lib.Tween38("synched",0);
	this.instance_354.setTransform(201.5,363.65);
	this.instance_354._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_354).wait(750).to({_off:false},0).to({_off:true},48).wait(2766));

	// btn_forward
	this.btn_forward_9 = new lib.btn_forward();
	this.btn_forward_9.name = "btn_forward_9";
	this.btn_forward_9.setTransform(500.05,573.15);
	this.btn_forward_9._off = true;
	new cjs.ButtonHelper(this.btn_forward_9, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.btn_forward_9).wait(718).to({_off:false},0).wait(11).to({_off:true},21).wait(2814));

	// you_dialogue_1
	this.instance_355 = new lib.Tween59("synched",0);
	this.instance_355.setTransform(315.1,527.3);
	this.instance_355.alpha = 0;
	this.instance_355._off = true;

	this.instance_356 = new lib.Tween60("synched",0);
	this.instance_356.setTransform(315.1,527.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_355}]},729).to({state:[{t:this.instance_356}]},9).to({state:[]},12).to({state:[]},346).wait(2468));
	this.timeline.addTween(cjs.Tween.get(this.instance_355).wait(729).to({_off:false},0).to({_off:true,alpha:1},9).wait(2826));

	// you_dialogue
	this.text_25 = new cjs.Text("YOU", "normal 600 28px 'Playfair Display'", "#FFFFFF");
	this.text_25.textAlign = "center";
	this.text_25.lineHeight = 41;
	this.text_25.lineWidth = 153;
	this.text_25.parent = this;
	this.text_25.setTransform(414.5,428.75);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text_25);
	}
	this.text_25._off = true;

	this.timeline.addTween(cjs.Tween.get(this.text_25).wait(718).to({_off:false},0).to({_off:true},32).wait(2814));

	// you_dialogue_box
	this.instance_357 = new lib.CachedBmp_197();
	this.instance_357.setTransform(164.75,422.9,0.5,0.5);

	this.instance_358 = new lib.CachedBmp_184();
	this.instance_358.setTransform(99,416.75,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_358},{t:this.instance_357}]},718).to({state:[]},32).to({state:[]},346).wait(2468));

	// you_male
	this.instance_359 = new lib.Tween38("synched",0);
	this.instance_359.setTransform(-40.55,503.75,0.5866,0.5508,0,0,0,0,0.1);
	this.instance_359.alpha = 0;
	this.instance_359._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_359).wait(707).to({_off:false},0).to({regY:0,scaleX:1,scaleY:1,x:201.5,y:363.65,alpha:1},11).to({_off:true},32).wait(2814));

	// btn_forward
	this.btn_forward_8 = new lib.btn_forward();
	this.btn_forward_8.name = "btn_forward_8";
	this.btn_forward_8.setTransform(830.35,652.4);
	this.btn_forward_8.alpha = 0;
	this.btn_forward_8._off = true;
	new cjs.ButtonHelper(this.btn_forward_8, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.btn_forward_8).wait(647).to({_off:false},0).to({alpha:1},10).to({_off:true},45).wait(2862));

	// dialogue_2
	this.instance_360 = new lib.Tween200("synched",0);
	this.instance_360.setTransform(647.85,573.2);
	this.instance_360.alpha = 0;
	this.instance_360._off = true;

	this.instance_361 = new lib.Tween201("synched",0);
	this.instance_361.setTransform(647.85,573.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_360}]},677).to({state:[{t:this.instance_361}]},10).to({state:[]},15).to({state:[]},366).wait(2496));
	this.timeline.addTween(cjs.Tween.get(this.instance_360).wait(677).to({_off:false},0).to({_off:true,alpha:1},10).wait(2877));

	// dialogue_1
	this.instance_362 = new lib.Tween202("synched",0);
	this.instance_362.setTransform(647.85,573.2);
	this.instance_362.alpha = 0;
	this.instance_362._off = true;

	this.instance_363 = new lib.Tween203("synched",0);
	this.instance_363.setTransform(647.85,573.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_362}]},667).to({state:[{t:this.instance_363}]},10).to({state:[]},25).to({state:[]},366).wait(2496));
	this.timeline.addTween(cjs.Tween.get(this.instance_362).wait(667).to({_off:false},0).to({_off:true,alpha:1},10).wait(2887));

	// dialogue_copy
	this.text_26 = new cjs.Text("LIGHTMAN", "normal 600 28px 'Playfair Display'", "#FFFFFF");
	this.text_26.lineHeight = 41;
	this.text_26.lineWidth = 153;
	this.text_26.parent = this;
	this.text_26.setTransform(474,428.75);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text_26);
	}
	this.text_26._off = true;

	this.timeline.addTween(cjs.Tween.get(this.text_26).wait(657).to({_off:false},0).to({_off:true},45).wait(2862));

	// first_dialogue_copy
	this.instance_364 = new lib.CachedBmp_197();
	this.instance_364.setTransform(732.9,423.2,0.5,0.5);

	this.instance_365 = new lib.CachedBmp_196();
	this.instance_365.setTransform(434.15,413.75,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_365},{t:this.instance_364}]},647).to({state:[]},55).to({state:[]},386).wait(2476));

	// first_character_copy
	this.instance_366 = new lib.mc_lightman();
	this.instance_366.setTransform(1020.95,486.45,0.2541,0.2412);
	this.instance_366.alpha = 0;
	this.instance_366._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_366).wait(637).to({_off:false},0).to({scaleX:1,scaleY:1,x:775.5,y:363.7,alpha:1},10).to({_off:true},55).wait(2862));

	// btn_forward
	this.btn_forward_7 = new lib.btn_forward();
	this.btn_forward_7.name = "btn_forward_7";
	this.btn_forward_7.setTransform(744.95,473.35);
	this.btn_forward_7.alpha = 0;
	this.btn_forward_7._off = true;
	new cjs.ButtonHelper(this.btn_forward_7, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.btn_forward_7).wait(586).to({_off:false},0).to({alpha:1},10).to({_off:true},36).wait(2932));

	// text_3
	this.instance_367 = new lib.Tween52("synched",0);
	this.instance_367.setTransform(514.15,420.1);
	this.instance_367.alpha = 0;
	this.instance_367._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_367).wait(606).to({_off:false},0).to({alpha:1},10).to({_off:true},16).wait(2932));

	// text_2
	this.instance_368 = new lib.Tween194("synched",0);
	this.instance_368.setTransform(514.15,420.1);
	this.instance_368.alpha = 0;
	this.instance_368._off = true;

	this.instance_369 = new lib.Tween195("synched",0);
	this.instance_369.setTransform(514.15,420.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_368}]},596).to({state:[{t:this.instance_369}]},10).to({state:[]},26).to({state:[]},426).wait(2506));
	this.timeline.addTween(cjs.Tween.get(this.instance_368).wait(596).to({_off:false},0).to({_off:true,alpha:1},10).wait(2958));

	// text
	this.instance_370 = new lib.Tween196("synched",0);
	this.instance_370.setTransform(514.15,420.1);
	this.instance_370.alpha = 0;
	this.instance_370._off = true;

	this.instance_371 = new lib.Tween197("synched",0);
	this.instance_371.setTransform(514.15,420.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_370}]},586).to({state:[{t:this.instance_371}]},10).to({state:[]},36).to({state:[]},426).wait(2506));
	this.timeline.addTween(cjs.Tween.get(this.instance_370).wait(586).to({_off:false},0).to({_off:true,alpha:1},10).wait(2968));

	// dialog_box
	this.instance_372 = new lib.Tween198("synched",0);
	this.instance_372.setTransform(512.15,357.05);
	this.instance_372.alpha = 0;
	this.instance_372._off = true;

	this.instance_373 = new lib.Tween199("synched",0);
	this.instance_373.setTransform(512.15,357.05);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_372}]},576).to({state:[{t:this.instance_373}]},10).to({state:[]},46).to({state:[]},427).wait(2505));
	this.timeline.addTween(cjs.Tween.get(this.instance_372).wait(576).to({_off:false},0).to({_off:true,alpha:1},10).wait(2978));

	// btn_forward
	this.btn_forward_6 = new lib.btn_forward();
	this.btn_forward_6.name = "btn_forward_6";
	this.btn_forward_6.setTransform(830.35,652.4);
	this.btn_forward_6.alpha = 0;
	this.btn_forward_6._off = true;
	new cjs.ButtonHelper(this.btn_forward_6, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.btn_forward_6).wait(517).to({_off:false},0).to({alpha:1},10).to({_off:true},45).wait(2992));

	// dialogue_2
	this.instance_374 = new lib.Tween200("synched",0);
	this.instance_374.setTransform(647.85,573.2);
	this.instance_374.alpha = 0;
	this.instance_374._off = true;

	this.instance_375 = new lib.Tween201("synched",0);
	this.instance_375.setTransform(647.85,573.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_374}]},547).to({state:[{t:this.instance_375}]},10).to({state:[]},15).to({state:[]},496).wait(2496));
	this.timeline.addTween(cjs.Tween.get(this.instance_374).wait(547).to({_off:false},0).to({_off:true,alpha:1},10).wait(3007));

	// dialogue_1
	this.instance_376 = new lib.Tween202("synched",0);
	this.instance_376.setTransform(647.85,573.2);
	this.instance_376.alpha = 0;
	this.instance_376._off = true;

	this.instance_377 = new lib.Tween203("synched",0);
	this.instance_377.setTransform(647.85,573.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_376}]},537).to({state:[{t:this.instance_377}]},10).to({state:[]},25).to({state:[]},496).wait(2496));
	this.timeline.addTween(cjs.Tween.get(this.instance_376).wait(537).to({_off:false},0).to({_off:true,alpha:1},10).wait(3017));

	// dialogue
	this.text_27 = new cjs.Text("LIGHTMAN", "normal 600 28px 'Playfair Display'", "#FFFFFF");
	this.text_27.lineHeight = 41;
	this.text_27.lineWidth = 153;
	this.text_27.parent = this;
	this.text_27.setTransform(474,428.75);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text_27);
	}
	this.text_27._off = true;

	this.timeline.addTween(cjs.Tween.get(this.text_27).wait(527).to({_off:false},0).to({_off:true},45).wait(2992));

	// first_dialogue
	this.instance_378 = new lib.CachedBmp_197();
	this.instance_378.setTransform(732.9,423.2,0.5,0.5);

	this.instance_379 = new lib.CachedBmp_196();
	this.instance_379.setTransform(434.15,413.75,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_379},{t:this.instance_378}]},517).to({state:[]},55).to({state:[]},496).wait(2496));

	// first_character
	this.instance_380 = new lib.mc_lightman();
	this.instance_380.setTransform(1020.95,486.45,0.2541,0.2412);
	this.instance_380.alpha = 0;
	this.instance_380._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_380).wait(507).to({_off:false},0).to({scaleX:1,scaleY:1,x:775.5,y:363.7,alpha:1},10).to({_off:true},55).wait(2992));

	// btn_forward
	this.btn_forward_5 = new lib.btn_forward();
	this.btn_forward_5.name = "btn_forward_5";
	this.btn_forward_5.setTransform(744.95,473.35);
	this.btn_forward_5.alpha = 0;
	this.btn_forward_5._off = true;
	new cjs.ButtonHelper(this.btn_forward_5, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.btn_forward_5).wait(457).to({_off:false},0).to({alpha:1},10).to({_off:true},35).wait(3062));

	// text_3
	this.instance_381 = new lib.Tween52("synched",0);
	this.instance_381.setTransform(514.15,420.1);
	this.instance_381.alpha = 0;
	this.instance_381._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_381).wait(477).to({_off:false},0).to({alpha:1},10).to({_off:true},15).wait(3062));

	// text_2
	this.instance_382 = new lib.Tween194("synched",0);
	this.instance_382.setTransform(514.15,420.1);
	this.instance_382.alpha = 0;
	this.instance_382._off = true;

	this.instance_383 = new lib.Tween195("synched",0);
	this.instance_383.setTransform(514.15,420.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_382}]},467).to({state:[{t:this.instance_383}]},10).to({state:[]},25).to({state:[]},556).wait(2506));
	this.timeline.addTween(cjs.Tween.get(this.instance_382).wait(467).to({_off:false},0).to({_off:true,alpha:1},10).wait(3087));

	// text
	this.instance_384 = new lib.Tween196("synched",0);
	this.instance_384.setTransform(514.15,420.1);
	this.instance_384.alpha = 0;
	this.instance_384._off = true;

	this.instance_385 = new lib.Tween197("synched",0);
	this.instance_385.setTransform(514.15,420.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_384}]},457).to({state:[{t:this.instance_385}]},10).to({state:[]},35).to({state:[]},556).wait(2506));
	this.timeline.addTween(cjs.Tween.get(this.instance_384).wait(457).to({_off:false},0).to({_off:true,alpha:1},10).wait(3097));

	// dialog_box
	this.instance_386 = new lib.Tween198("synched",0);
	this.instance_386.setTransform(512.15,357.05);
	this.instance_386.alpha = 0;
	this.instance_386._off = true;

	this.instance_387 = new lib.Tween199("synched",0);
	this.instance_387.setTransform(512.15,357.05);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_386}]},447).to({state:[{t:this.instance_387}]},10).to({state:[]},45).to({state:[]},556).wait(2506));
	this.timeline.addTween(cjs.Tween.get(this.instance_386).wait(447).to({_off:false},0).to({_off:true,alpha:1},10).wait(3107));

	// btn_forward
	this.btn_forward_4 = new lib.btn_forward();
	this.btn_forward_4.name = "btn_forward_4";
	this.btn_forward_4.setTransform(500.9,505.85);
	this.btn_forward_4.alpha = 0;
	this.btn_forward_4._off = true;
	new cjs.ButtonHelper(this.btn_forward_4, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.btn_forward_4).wait(412).to({_off:false},0).to({alpha:1},9).to({_off:true},18).wait(3125));

	// you_dialogue_1
	this.instance_388 = new lib.Tween40("synched",0);
	this.instance_388.setTransform(314.2,500.7);
	this.instance_388.alpha = 0;
	this.instance_388._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_388).wait(412).to({_off:false},0).to({alpha:1},9).to({_off:true},18).wait(3125));

	// you_dialogue
	this.text_28 = new cjs.Text("YOU", "normal 600 28px 'Playfair Display'", "#FFFFFF");
	this.text_28.textAlign = "center";
	this.text_28.lineHeight = 41;
	this.text_28.lineWidth = 153;
	this.text_28.parent = this;
	this.text_28.setTransform(414.5,428.75);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text_28);
	}
	this.text_28._off = true;

	this.timeline.addTween(cjs.Tween.get(this.text_28).wait(401).to({_off:false},0).to({_off:true},38).wait(3125));

	// you_dialogue_box
	this.instance_389 = new lib.CachedBmp_197();
	this.instance_389.setTransform(164.75,422.9,0.5,0.5);

	this.instance_390 = new lib.CachedBmp_194();
	this.instance_390.setTransform(99,416.75,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_390},{t:this.instance_389}]},401).to({state:[]},38).to({state:[]},609).wait(2516));

	// you_female
	this.instance_391 = new lib.Tween42("synched",0);
	this.instance_391.setTransform(-3.5,523.75,0.4891,0.482);
	this.instance_391.alpha = 0;
	this.instance_391._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_391).wait(390).to({_off:false},0).to({scaleX:1,scaleY:1,x:201.5,y:363.7,alpha:1},11).to({_off:true},38).wait(3125));

	// btn_forward
	this.btn_forward_3 = new lib.btn_forward();
	this.btn_forward_3.name = "btn_forward_3";
	this.btn_forward_3.setTransform(830.25,649.5);
	this.btn_forward_3.alpha = 0;
	this.btn_forward_3._off = true;
	new cjs.ButtonHelper(this.btn_forward_3, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.btn_forward_3).wait(335).to({_off:false},0).to({alpha:1},10).to({_off:true},45).wait(3174));

	// dialogue_4
	this.instance_392 = new lib.Tween113("synched",0);
	this.instance_392.setTransform(650.2,573.2);
	this.instance_392.alpha = 0;
	this.instance_392._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_392).wait(365).to({_off:false},0).to({alpha:1},10).to({_off:true},15).wait(3174));

	// dialogue_3
	this.instance_393 = new lib.Tween188("synched",0);
	this.instance_393.setTransform(650.3,573.2);
	this.instance_393.alpha = 0;
	this.instance_393._off = true;

	this.instance_394 = new lib.Tween189("synched",0);
	this.instance_394.setTransform(650.3,573.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_393}]},355).to({state:[{t:this.instance_394}]},10).to({state:[]},25).to({state:[]},630).wait(2544));
	this.timeline.addTween(cjs.Tween.get(this.instance_393).wait(355).to({_off:false},0).to({_off:true,alpha:1},10).wait(3199));

	// dialogue_2
	this.instance_395 = new lib.Tween190("synched",0);
	this.instance_395.setTransform(650.3,573.2);
	this.instance_395.alpha = 0;
	this.instance_395._off = true;

	this.instance_396 = new lib.Tween191("synched",0);
	this.instance_396.setTransform(650.3,573.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_395}]},345).to({state:[{t:this.instance_396}]},10).to({state:[]},35).to({state:[]},630).wait(2544));
	this.timeline.addTween(cjs.Tween.get(this.instance_395).wait(345).to({_off:false},0).to({_off:true,alpha:1},10).wait(3209));

	// dialogue_1
	this.instance_397 = new lib.Tween192("synched",0);
	this.instance_397.setTransform(650.3,573.2);
	this.instance_397.alpha = 0;
	this.instance_397._off = true;

	this.instance_398 = new lib.Tween193("synched",0);
	this.instance_398.setTransform(650.3,573.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_397}]},335).to({state:[{t:this.instance_398}]},10).to({state:[]},45).to({state:[]},630).wait(2544));
	this.timeline.addTween(cjs.Tween.get(this.instance_397).wait(335).to({_off:false},0).to({_off:true,alpha:1},10).wait(3219));

	// dialogue
	this.text_29 = new cjs.Text("LIGHTMAN", "normal 600 28px 'Playfair Display'", "#FFFFFF");
	this.text_29.lineHeight = 41;
	this.text_29.lineWidth = 153;
	this.text_29.parent = this;
	this.text_29.setTransform(474,428.75);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text_29);
	}
	this.text_29._off = true;

	this.timeline.addTween(cjs.Tween.get(this.text_29).wait(325).to({_off:false},0).to({_off:true},65).wait(3174));

	// first_dialogue
	this.instance_399 = new lib.CachedBmp_197();
	this.instance_399.setTransform(732.9,423.2,0.5,0.5);

	this.instance_400 = new lib.CachedBmp_196();
	this.instance_400.setTransform(434.15,413.75,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_400},{t:this.instance_399}]},315).to({state:[]},75).to({state:[]},649).wait(2525));

	// first_character
	this.instance_401 = new lib.mc_lightman();
	this.instance_401.setTransform(1020.95,486.45,0.2541,0.2412);
	this.instance_401.alpha = 0;
	this.instance_401._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_401).wait(305).to({_off:false},0).to({scaleX:1,scaleY:1,x:775.5,y:363.7,alpha:1},10).to({_off:true},75).wait(3174));

	// btn_forward
	this.btn_forward_2 = new lib.btn_forward();
	this.btn_forward_2.name = "btn_forward_2";
	this.btn_forward_2.setTransform(500.9,505.85);
	this.btn_forward_2.alpha = 0;
	this.btn_forward_2._off = true;
	new cjs.ButtonHelper(this.btn_forward_2, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.btn_forward_2).wait(271).to({_off:false},0).to({alpha:1},9).to({_off:true},19).wait(3265));

	// you_dialogue_1
	this.instance_402 = new lib.Tween40("synched",0);
	this.instance_402.setTransform(314.2,500.7);
	this.instance_402.alpha = 0;
	this.instance_402._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_402).wait(271).to({_off:false},0).to({alpha:1},9).to({_off:true},19).wait(3265));

	// you_dialogue
	this.text_30 = new cjs.Text("YOU", "normal 600 28px 'Playfair Display'", "#FFFFFF");
	this.text_30.textAlign = "center";
	this.text_30.lineHeight = 41;
	this.text_30.lineWidth = 153;
	this.text_30.parent = this;
	this.text_30.setTransform(414.5,428.75);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text_30);
	}
	this.text_30._off = true;

	this.timeline.addTween(cjs.Tween.get(this.text_30).wait(260).to({_off:false},0).to({_off:true},39).wait(3265));

	// you_dialogue_box
	this.instance_403 = new lib.CachedBmp_197();
	this.instance_403.setTransform(164.75,422.9,0.5,0.5);

	this.instance_404 = new lib.CachedBmp_194();
	this.instance_404.setTransform(99,416.75,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_404},{t:this.instance_403}]},260).to({state:[]},39).to({state:[]},730).wait(2535));

	// you_male
	this.instance_405 = new lib.Tween38("synched",0);
	this.instance_405.setTransform(-40.55,503.75,0.5866,0.5508,0,0,0,0,0.1);
	this.instance_405.alpha = 0;
	this.instance_405._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_405).wait(249).to({_off:false},0).to({regY:0,scaleX:1,scaleY:1,x:201.5,y:363.65,alpha:1},11).to({_off:true},39).wait(3265));

	// btn_forward
	this.btn_forward_1 = new lib.btn_forward();
	this.btn_forward_1.name = "btn_forward_1";
	this.btn_forward_1.setTransform(830.25,649.5);
	this.btn_forward_1.alpha = 0;
	this.btn_forward_1._off = true;
	new cjs.ButtonHelper(this.btn_forward_1, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.btn_forward_1).wait(194).to({_off:false},0).to({alpha:1},10).to({_off:true},45).wait(3315));

	// dialogue_4
	this.instance_406 = new lib.Tween113("synched",0);
	this.instance_406.setTransform(650.2,573.2);
	this.instance_406.alpha = 0;
	this.instance_406._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_406).wait(224).to({_off:false},0).to({alpha:1},10).to({_off:true},15).wait(3315));

	// dialogue_3
	this.instance_407 = new lib.Tween188("synched",0);
	this.instance_407.setTransform(650.3,573.2);
	this.instance_407.alpha = 0;
	this.instance_407._off = true;

	this.instance_408 = new lib.Tween189("synched",0);
	this.instance_408.setTransform(650.3,573.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_407}]},214).to({state:[{t:this.instance_408}]},10).to({state:[]},25).to({state:[]},771).wait(2544));
	this.timeline.addTween(cjs.Tween.get(this.instance_407).wait(214).to({_off:false},0).to({_off:true,alpha:1},10).wait(3340));

	// dialogue_2
	this.instance_409 = new lib.Tween190("synched",0);
	this.instance_409.setTransform(650.3,573.2);
	this.instance_409.alpha = 0;
	this.instance_409._off = true;

	this.instance_410 = new lib.Tween191("synched",0);
	this.instance_410.setTransform(650.3,573.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_409}]},204).to({state:[{t:this.instance_410}]},10).to({state:[]},35).to({state:[]},771).wait(2544));
	this.timeline.addTween(cjs.Tween.get(this.instance_409).wait(204).to({_off:false},0).to({_off:true,alpha:1},10).wait(3350));

	// dialogue_1
	this.instance_411 = new lib.Tween192("synched",0);
	this.instance_411.setTransform(650.3,573.2);
	this.instance_411.alpha = 0;
	this.instance_411._off = true;

	this.instance_412 = new lib.Tween193("synched",0);
	this.instance_412.setTransform(650.3,573.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_411}]},194).to({state:[{t:this.instance_412}]},10).to({state:[]},45).to({state:[]},771).wait(2544));
	this.timeline.addTween(cjs.Tween.get(this.instance_411).wait(194).to({_off:false},0).to({_off:true,alpha:1},10).wait(3360));

	// dialogue
	this.text_31 = new cjs.Text("LIGHTMAN", "normal 600 28px 'Playfair Display'", "#FFFFFF");
	this.text_31.lineHeight = 41;
	this.text_31.lineWidth = 153;
	this.text_31.parent = this;
	this.text_31.setTransform(474,428.75);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text_31);
	}
	this.text_31._off = true;

	this.timeline.addTween(cjs.Tween.get(this.text_31).wait(184).to({_off:false},0).to({_off:true},65).wait(3315));

	// first_dialogue
	this.instance_413 = new lib.CachedBmp_197();
	this.instance_413.setTransform(732.9,423.2,0.5,0.5);

	this.instance_414 = new lib.CachedBmp_196();
	this.instance_414.setTransform(434.15,413.75,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_414},{t:this.instance_413}]},174).to({state:[]},75).to({state:[]},771).wait(2544));

	// first_character
	this.instance_415 = new lib.mc_lightman();
	this.instance_415.setTransform(1020.95,486.45,0.2541,0.2412);
	this.instance_415.alpha = 0;
	this.instance_415._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_415).wait(164).to({_off:false},0).to({scaleX:1,scaleY:1,x:775.5,y:363.7,alpha:1},10).to({_off:true},75).wait(3315));

	// gender_text
	this.instance_416 = new lib.gp_gender_text("synched",0);
	this.instance_416.setTransform(512,718.85);
	this.instance_416.alpha = 0;
	this.instance_416._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_416).wait(149).to({_off:false},0).to({alpha:1},10).to({_off:true},1).wait(3404));

	// gender_female
	this.instance_417 = new lib.btn_female();
	this.instance_417.setTransform(622.5,449.2,0.3846,0.3834);
	this.instance_417._off = true;
	new cjs.ButtonHelper(this.instance_417, 0, 1, 2);

	this.btn_female = new lib.btn_female();
	this.btn_female.name = "btn_female";
	this.btn_female.setTransform(622.5,449.2);
	new cjs.ButtonHelper(this.btn_female, 0, 1, 2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_417}]},149).to({state:[{t:this.btn_female}]},10).to({state:[]},1).to({state:[]},850).wait(2554));
	this.timeline.addTween(cjs.Tween.get(this.instance_417).wait(149).to({_off:false},0).to({_off:true,scaleX:1,scaleY:1},10).wait(3405));

	// gender_male
	this.instance_418 = new lib.btn_male();
	this.instance_418.setTransform(362.5,308.9,0.4126,0.4383);
	this.instance_418._off = true;
	new cjs.ButtonHelper(this.instance_418, 0, 1, 1);

	this.btn_male = new lib.btn_male();
	this.btn_male.name = "btn_male";
	this.btn_male.setTransform(362.5,308.9);
	new cjs.ButtonHelper(this.btn_male, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_418}]},149).to({state:[{t:this.btn_male}]},10).to({state:[]},1).to({state:[]},850).wait(2554));
	this.timeline.addTween(cjs.Tween.get(this.instance_418).wait(149).to({_off:false},0).to({_off:true,scaleX:1,scaleY:1},10).wait(3405));

	// arrow
	this.instance_419 = new lib.arrow();
	this.instance_419.setTransform(735,524.5,0.4259,0.4387,-90.002);

	this.text_32 = new cjs.Text("Click this button to skip the dialogue or content", "normal 700 12px 'Inter'", "#FFFFFF");
	this.text_32.lineHeight = 21;
	this.text_32.lineWidth = 86;
	this.text_32.parent = this;
	this.text_32.setTransform(844.8,530.25);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_32);
	}

	this.text_33 = new cjs.Text("Tips #1", "normal 700 17px 'Inter'");
	this.text_33.textAlign = "center";
	this.text_33.lineHeight = 29;
	this.text_33.lineWidth = 90;
	this.text_33.parent = this;
	this.text_33.setTransform(870.55,496.1);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_33);
	}

	this.btn_forward = new lib.btn_forward();
	this.btn_forward.name = "btn_forward";
	this.btn_forward.setTransform(822.3,544.65,0.707,0.7082,0,0,0,1,1.2);
	new cjs.ButtonHelper(this.btn_forward, 0, 1, 1);

	this.instance_420 = new lib.CachedBmp_199();
	this.instance_420.setTransform(806.25,529.2,0.5,0.5);

	this.instance_421 = new lib.CachedBmp_198();
	this.instance_421.setTransform(795.55,486.6,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_421},{t:this.instance_420},{t:this.btn_forward},{t:this.text_33},{t:this.text_32},{t:this.instance_419}]},94).to({state:[]},55).to({state:[]},3414).wait(1));

	// btn_forward
	this.btn_forward_41 = new lib.btn_forward();
	this.btn_forward_41.name = "btn_forward_41";
	this.btn_forward_41.setTransform(744.25,443.8);
	this.btn_forward_41.alpha = 0;
	this.btn_forward_41._off = true;
	new cjs.ButtonHelper(this.btn_forward_41, 0, 1, 1);

	this.btn_forward_0 = new lib.btn_forward();
	this.btn_forward_0.name = "btn_forward_0";
	this.btn_forward_0.setTransform(744.25,443.8);
	new cjs.ButtonHelper(this.btn_forward_0, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.btn_forward_41}]},84).to({state:[{t:this.btn_forward_0}]},10).to({state:[]},55).to({state:[]},3414).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.btn_forward_41).wait(84).to({_off:false},0).to({_off:true,alpha:1},10).wait(3470));

	// text_4
	this.instance_422 = new lib.Tween22("synched",0);
	this.instance_422.setTransform(514.15,420.1);
	this.instance_422.alpha = 0;
	this.instance_422._off = true;

	this.instance_423 = new lib.Tween23("synched",0);
	this.instance_423.setTransform(514.15,420.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_422}]},124).to({state:[{t:this.instance_423}]},10).to({state:[]},15).to({state:[]},861).wait(2554));
	this.timeline.addTween(cjs.Tween.get(this.instance_422).wait(124).to({_off:false},0).to({_off:true,alpha:1},10).wait(3430));

	// text_3
	this.instance_424 = new lib.Tween20("synched",0);
	this.instance_424.setTransform(514.15,420.1);
	this.instance_424.alpha = 0;
	this.instance_424._off = true;

	this.instance_425 = new lib.Tween21("synched",0);
	this.instance_425.setTransform(514.15,420.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_424}]},114).to({state:[{t:this.instance_425}]},10).to({state:[]},25).to({state:[]},861).wait(2554));
	this.timeline.addTween(cjs.Tween.get(this.instance_424).wait(114).to({_off:false},0).to({_off:true,alpha:1},10).wait(3440));

	// text_2
	this.instance_426 = new lib.Tween13("synched",0);
	this.instance_426.setTransform(514.15,420.1);
	this.instance_426.alpha = 0;
	this.instance_426._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_426).wait(104).to({_off:false},0).to({alpha:1},10).to({_off:true},35).wait(3415));

	// text
	this.instance_427 = new lib.Tween8("synched",0);
	this.instance_427.setTransform(514.15,420.1);
	this.instance_427.alpha = 0;
	this.instance_427._off = true;

	this.instance_428 = new lib.Tween10("synched",0);
	this.instance_428.setTransform(514.15,420.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_427}]},94).to({state:[{t:this.instance_428}]},10).to({state:[]},45).to({state:[]},861).wait(2554));
	this.timeline.addTween(cjs.Tween.get(this.instance_427).wait(94).to({_off:false},0).to({_off:true,alpha:1},10).wait(3460));

	// dialog_box
	this.instance_429 = new lib.Tween186("synched",0);
	this.instance_429.setTransform(512.15,344.6);
	this.instance_429.alpha = 0;
	this.instance_429._off = true;

	this.instance_430 = new lib.Tween187("synched",0);
	this.instance_430.setTransform(512.15,344.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_429}]},84).to({state:[{t:this.instance_430}]},10).to({state:[]},55).to({state:[]},861).wait(2554));
	this.timeline.addTween(cjs.Tween.get(this.instance_429).wait(84).to({_off:false},0).to({_off:true,alpha:1},10).wait(3470));

	// blackout
	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#000000").s().p("EhP/A8AMAAAh3/MCf/AAAMAAAB3/g");
	this.shape_16.setTransform(513.15,384.1);
	this.shape_16._off = true;

	this.timeline.addTween(cjs.Tween.get(this.shape_16).wait(61).to({_off:false},0).to({_off:true},15).wait(3488));

	// others
	this.instance_431 = new lib.gp_risk("synched",0);
	this.instance_431.setTransform(521.15,271);
	this.instance_431.alpha = 0;
	this.instance_431._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_431).wait(39).to({_off:false},0).to({alpha:1},10).to({_off:true},12).wait(3503));

	// btn_start
	this.btn_start_trial = new lib.btn_start_trial();
	this.btn_start_trial.name = "btn_start_trial";
	this.btn_start_trial.setTransform(502.55,507.95);
	this.btn_start_trial.alpha = 0;
	this.btn_start_trial._off = true;
	new cjs.ButtonHelper(this.btn_start_trial, 0, 1, 2);

	this.timeline.addTween(cjs.Tween.get(this.btn_start_trial).wait(44).to({_off:false},0).to({alpha:0.9297},14).to({_off:true},3).wait(3503));

	// mask_3 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	var mask_graphics_19 = new cjs.Graphics().p("EgRCAkBIAAxkMBfHAAAIAARkg");

	this.timeline.addTween(cjs.Tween.get(mask).to({graphics:null,x:0,y:0}).wait(19).to({graphics:mask_graphics_19,x:499.7,y:230.525}).wait(42).to({graphics:null,x:0,y:0}).wait(3503));

	// escape_text
	this.instance_432 = new lib.escape_text("synched",0);
	this.instance_432.setTransform(633.1,330.55);
	this.instance_432.alpha = 0.0117;
	this.instance_432._off = true;

	var maskedShapeInstanceList = [this.instance_432];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_432).wait(19).to({_off:false},0).to({y:393.05,alpha:1},20,cjs.Ease.quadIn).to({_off:true},22).wait(3503));

	// mask_1 (mask)
	var mask_1 = new cjs.Shape();
	mask_1._off = true;
	var mask_1_graphics_9 = new cjs.Graphics().p("AwPa4IAAq7MBdhAAAIAAK7g");
	var mask_1_graphics_28 = new cjs.Graphics().p("AwPa4IAAq7MBdhAAAIAAK7g");

	this.timeline.addTween(cjs.Tween.get(mask_1).to({graphics:null,x:0,y:0}).wait(9).to({graphics:mask_1_graphics_9,x:494.6,y:172}).wait(19).to({graphics:mask_1_graphics_28,x:494.6,y:172}).wait(33).to({graphics:null,x:0,y:0}).wait(3503));

	// escape
	this.instance_433 = new lib.gp_text("synched",0);
	this.instance_433.setTransform(601.4,369.45);
	this.instance_433.alpha = 0;
	this.instance_433._off = true;

	var maskedShapeInstanceList = [this.instance_433];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_1;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_433).wait(9).to({_off:false},0).to({y:319.45,alpha:1},19).to({_off:true},33).wait(3503));

	// mask_2 (mask)
	var mask_2 = new cjs.Shape();
	mask_2._off = true;
	var mask_2_graphics_0 = new cjs.Graphics().p("A3SENIAAhcIAAlgIAAhdMAulAAAIAABdIAAFgIAABcg");
	var mask_2_graphics_61 = new cjs.Graphics().p("A3SENIAAhcIAAlgIAAhdMAulAAAIAABdIAAFgIAABcg");

	this.timeline.addTween(cjs.Tween.get(mask_2).to({graphics:mask_2_graphics_0,x:843.825,y:40.75}).wait(61).to({graphics:mask_2_graphics_61,x:843.825,y:40.75}).wait(3503));

	// book_title
	this.instance_434 = new lib.Tween9("synched",0);
	this.instance_434.setTransform(841.85,78.25);

	var maskedShapeInstanceList = [this.instance_434];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_2;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_434).to({y:47.5},19,cjs.Ease.quadIn).wait(42).to({startPosition:0},0).to({_off:true},3439).wait(64));

	// btn_sound
	this.player0 = new lib.AudioPlayer();
	this.player0.name = "player0";
	this.player0.setTransform(965.5,721.4);
	this.player0.alpha = 0;
	this.player0._off = true;

	this.timeline.addTween(cjs.Tween.get(this.player0).wait(10).to({_off:false},0).to({alpha:1},15).to({_off:true},3475).wait(64));

	// btn_logout
	this.instance_435 = new lib.btn_logout();
	this.instance_435.setTransform(56.8,49.65);
	new cjs.ButtonHelper(this.instance_435, 0, 1, 1);

	this.btn_logout = new lib.btn_logout();
	this.btn_logout.name = "btn_logout";
	this.btn_logout.setTransform(56.8,49.65);
	new cjs.ButtonHelper(this.btn_logout, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_435}]},61).to({state:[{t:this.btn_logout}]},15).to({state:[]},3424).wait(64));

	// Background
	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#000000").s().p("EhP/A8AMAAAh3/MCf/AAAMAAAB3/g");
	this.shape_17.setTransform(512,384);

	this.instance_436 = new lib.GlitchBackground();
	this.instance_436.setTransform(0,0,1.7655,1.9845);

	this.instance_437 = new lib.Image_fx4();
	this.instance_437.setTransform(-210,0);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f().s("rgba(204,204,204,0)").ss(1.5,1,1,3,true).p("EhQsg95MChZAAAMAAAB7zMihZAAAg");
	this.shape_18.setTransform(512.0092,384.0001,0.9913,0.9693);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#000000").s().p("EhQsA96MAAAh7zMChZAAAMAAAB7zg");
	this.shape_19.setTransform(512.0092,384.0001,0.9913,0.9693);

	this.instance_438 = new lib.Image_fx8jpgcopy();
	this.instance_438.setTransform(-197,0);

	this.instance_439 = new lib.Image_fx9();
	this.instance_439.setTransform(-193,0);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_17}]}).to({state:[{t:this.shape_17}]},61).to({state:[{t:this.instance_436}]},105).to({state:[{t:this.instance_436}]},145).to({state:[{t:this.instance_436}]},76).to({state:[{t:this.instance_437}]},53).to({state:[{t:this.instance_437}]},730).to({state:[{t:this.shape_19},{t:this.shape_18}]},217).to({state:[{t:this.instance_438}]},16).to({state:[{t:this.shape_19},{t:this.shape_18}]},944).to({state:[{t:this.instance_439}]},19).to({state:[{t:this.shape_19},{t:this.shape_18}]},954).to({state:[]},208).wait(36));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,1215,769);
// library properties:
lib.properties = {
	id: 'E0C958477BDBF84A916436FDF514E15A',
	width: 1024,
	height: 768,
	fps: 30,
	color: "#FFFFFF",
	opacity: 1.00,
	webfonts: {},
	manifest: [
		{src:"images/Interactive Quiz Page_atlas_1.png", id:"Interactive Quiz Page_atlas_1"},
		{src:"images/Interactive Quiz Page_atlas_2.png", id:"Interactive Quiz Page_atlas_2"},
		{src:"images/Interactive Quiz Page_atlas_3.png", id:"Interactive Quiz Page_atlas_3"},
		{src:"sounds/song_0.mp3", id:"song_0"}
	],
	preloads: []
};



// bootstrap callback support:

(lib.Stage = function(canvas) {
	createjs.Stage.call(this, canvas);
}).prototype = p = new createjs.Stage();

p.setAutoPlay = function(autoPlay) {
	this.tickEnabled = autoPlay;
}
p.play = function() { this.tickEnabled = true; this.getChildAt(0).gotoAndPlay(this.getTimelinePosition()) }
p.stop = function(ms) { if(ms) this.seek(ms); this.tickEnabled = false; }
p.seek = function(ms) { this.tickEnabled = true; this.getChildAt(0).gotoAndStop(lib.properties.fps * ms / 1000); }
p.getDuration = function() { return this.getChildAt(0).totalFrames / lib.properties.fps * 1000; }

p.getTimelinePosition = function() { return this.getChildAt(0).currentFrame / lib.properties.fps * 1000; }

an.bootcompsLoaded = an.bootcompsLoaded || [];
if(!an.bootstrapListeners) {
	an.bootstrapListeners=[];
}

an.bootstrapCallback=function(fnCallback) {
	an.bootstrapListeners.push(fnCallback);
	if(an.bootcompsLoaded.length > 0) {
		for(var i=0; i<an.bootcompsLoaded.length; ++i) {
			fnCallback(an.bootcompsLoaded[i]);
		}
	}
};

an.compositions = an.compositions || {};
an.compositions['E0C958477BDBF84A916436FDF514E15A'] = {
	getStage: function() { return exportRoot.stage; },
	getLibrary: function() { return lib; },
	getSpriteSheet: function() { return ss; },
	getImages: function() { return img; }
};

an.compositionLoaded = function(id) {
	an.bootcompsLoaded.push(id);
	for(var j=0; j<an.bootstrapListeners.length; j++) {
		an.bootstrapListeners[j](id);
	}
}

an.getComposition = function(id) {
	return an.compositions[id];
}


an.makeResponsive = function(isResp, respDim, isScale, scaleType, domContainers) {		
	var lastW, lastH, lastS=1;		
	window.addEventListener('resize', resizeCanvas);		
	resizeCanvas();		
	function resizeCanvas() {			
		var w = lib.properties.width, h = lib.properties.height;			
		var iw = window.innerWidth, ih=window.innerHeight;			
		var pRatio = window.devicePixelRatio || 1, xRatio=iw/w, yRatio=ih/h, sRatio=1;			
		if(isResp) {                
			if((respDim=='width'&&lastW==iw) || (respDim=='height'&&lastH==ih)) {                    
				sRatio = lastS;                
			}				
			else if(!isScale) {					
				if(iw<w || ih<h)						
					sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==1) {					
				sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==2) {					
				sRatio = Math.max(xRatio, yRatio);				
			}			
		}
		domContainers[0].width = w * pRatio * sRatio;			
		domContainers[0].height = h * pRatio * sRatio;
		domContainers.forEach(function(container) {				
			container.style.width = w * sRatio + 'px';				
			container.style.height = h * sRatio + 'px';			
		});
		stage.scaleX = pRatio*sRatio;			
		stage.scaleY = pRatio*sRatio;
		lastW = iw; lastH = ih; lastS = sRatio;            
		stage.tickOnUpdate = false;            
		stage.update();            
		stage.tickOnUpdate = true;		
	}
}
an.handleSoundStreamOnTick = function(event) {
	if(!event.paused){
		var stageChild = stage.getChildAt(0);
		if(!stageChild.paused || stageChild.ignorePause){
			stageChild.syncStreamSounds();
		}
	}
}
an.handleFilterCache = function(event) {
	if(!event.paused){
		var target = event.target;
		if(target){
			if(target.filterCacheList){
				for(var index = 0; index < target.filterCacheList.length ; index++){
					var cacheInst = target.filterCacheList[index];
					if((cacheInst.startFrame <= target.currentFrame) && (target.currentFrame <= cacheInst.endFrame)){
						cacheInst.instance.cache(cacheInst.x, cacheInst.y, cacheInst.w, cacheInst.h);
					}
				}
			}
		}
	}
}


})(createjs = createjs||{}, AdobeAn = AdobeAn||{});
var createjs, AdobeAn;