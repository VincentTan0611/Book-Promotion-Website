(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.webFontTxtInst = {}; 
var loadedTypekitCount = 0;
var loadedGoogleCount = 0;
var gFontsUpdateCacheList = [];
var tFontsUpdateCacheList = [];
lib.ssMetadata = [
		{name:"Characters Page_atlas_1", frames: [[564,966,1183,2],[564,922,576,2],[564,926,576,2],[259,856,597,64],[1296,801,71,50],[1862,710,115,115],[564,930,536,2],[564,934,536,2],[0,922,562,55],[0,454,1212,182],[564,974,1103,2],[858,882,432,2],[1178,272,449,171],[0,244,1176,208],[564,978,1054,2],[0,0,1230,242],[564,970,1145,2],[1232,0,528,270],[1296,879,435,85],[1762,0,274,237],[1629,272,128,128],[259,638,257,216],[1037,671,257,209],[1214,445,257,224],[1732,489,257,219],[777,638,258,215],[1473,445,257,220],[1473,667,257,210],[1762,239,257,248],[1296,671,128,128],[0,638,257,218],[518,638,257,216],[1732,710,128,128]]},
		{name:"Characters Page_atlas_2", frames: [[0,1640,1316,232],[0,0,612,818],[0,820,612,818],[614,0,612,818],[1228,0,612,818],[614,820,612,818]]},
		{name:"Characters Page_atlas_3", frames: [[0,876,616,819],[1277,0,612,818],[1277,820,612,818],[618,876,616,819],[659,0,616,819],[0,0,657,874]]}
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



(lib.CachedBmp_151 = function() {
	this.initialize(ss["Characters Page_atlas_2"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_150 = function() {
	this.initialize(ss["Characters Page_atlas_1"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_149 = function() {
	this.initialize(ss["Characters Page_atlas_1"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_147 = function() {
	this.initialize(ss["Characters Page_atlas_1"]);
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_148 = function() {
	this.initialize(ss["Characters Page_atlas_1"]);
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_145 = function() {
	this.initialize(ss["Characters Page_atlas_1"]);
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_144 = function() {
	this.initialize(ss["Characters Page_atlas_1"]);
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_139 = function() {
	this.initialize(ss["Characters Page_atlas_1"]);
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_137 = function() {
	this.initialize(ss["Characters Page_atlas_1"]);
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_138 = function() {
	this.initialize(ss["Characters Page_atlas_1"]);
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_135 = function() {
	this.initialize(ss["Characters Page_atlas_1"]);
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_134 = function() {
	this.initialize(ss["Characters Page_atlas_1"]);
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_133 = function() {
	this.initialize(ss["Characters Page_atlas_1"]);
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_132 = function() {
	this.initialize(ss["Characters Page_atlas_1"]);
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_131 = function() {
	this.initialize(ss["Characters Page_atlas_1"]);
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_130 = function() {
	this.initialize(ss["Characters Page_atlas_1"]);
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_129 = function() {
	this.initialize(ss["Characters Page_atlas_1"]);
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_128 = function() {
	this.initialize(ss["Characters Page_atlas_1"]);
	this.gotoAndStop(16);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_231 = function() {
	this.initialize(ss["Characters Page_atlas_3"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_230 = function() {
	this.initialize(ss["Characters Page_atlas_3"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_229 = function() {
	this.initialize(ss["Characters Page_atlas_3"]);
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_228 = function() {
	this.initialize(ss["Characters Page_atlas_3"]);
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_125 = function() {
	this.initialize(ss["Characters Page_atlas_1"]);
	this.gotoAndStop(17);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_227 = function() {
	this.initialize(ss["Characters Page_atlas_2"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_226 = function() {
	this.initialize(ss["Characters Page_atlas_2"]);
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_225 = function() {
	this.initialize(ss["Characters Page_atlas_3"]);
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_224 = function() {
	this.initialize(ss["Characters Page_atlas_2"]);
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_223 = function() {
	this.initialize(ss["Characters Page_atlas_2"]);
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_222 = function() {
	this.initialize(ss["Characters Page_atlas_3"]);
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_221 = function() {
	this.initialize(ss["Characters Page_atlas_1"]);
	this.gotoAndStop(18);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_126 = function() {
	this.initialize(ss["Characters Page_atlas_2"]);
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.Aidan = function() {
	this.initialize(ss["Characters Page_atlas_1"]);
	this.gotoAndStop(19);
}).prototype = p = new cjs.Sprite();



(lib.arrow = function() {
	this.initialize(ss["Characters Page_atlas_1"]);
	this.gotoAndStop(20);
}).prototype = p = new cjs.Sprite();



(lib.Atlas = function() {
	this.initialize(ss["Characters Page_atlas_1"]);
	this.gotoAndStop(21);
}).prototype = p = new cjs.Sprite();



(lib.Geoffrey = function() {
	this.initialize(ss["Characters Page_atlas_1"]);
	this.gotoAndStop(22);
}).prototype = p = new cjs.Sprite();



(lib.Georgia = function() {
	this.initialize(ss["Characters Page_atlas_1"]);
	this.gotoAndStop(23);
}).prototype = p = new cjs.Sprite();



(lib.Helix = function() {
	this.initialize(ss["Characters Page_atlas_1"]);
	this.gotoAndStop(24);
}).prototype = p = new cjs.Sprite();



(lib.Henry = function() {
	this.initialize(ss["Characters Page_atlas_1"]);
	this.gotoAndStop(25);
}).prototype = p = new cjs.Sprite();



(lib.Joey = function() {
	this.initialize(ss["Characters Page_atlas_1"]);
	this.gotoAndStop(26);
}).prototype = p = new cjs.Sprite();



(lib.Lightman = function() {
	this.initialize(ss["Characters Page_atlas_1"]);
	this.gotoAndStop(27);
}).prototype = p = new cjs.Sprite();



(lib.Millie = function() {
	this.initialize(ss["Characters Page_atlas_1"]);
	this.gotoAndStop(28);
}).prototype = p = new cjs.Sprite();



(lib.nav_bar = function() {
	this.initialize(ss["Characters Page_atlas_1"]);
	this.gotoAndStop(29);
}).prototype = p = new cjs.Sprite();



(lib.Olympia = function() {
	this.initialize(ss["Characters Page_atlas_1"]);
	this.gotoAndStop(30);
}).prototype = p = new cjs.Sprite();



(lib.Saffron = function() {
	this.initialize(ss["Characters Page_atlas_1"]);
	this.gotoAndStop(31);
}).prototype = p = new cjs.Sprite();



(lib.sound = function() {
	this.initialize(ss["Characters Page_atlas_1"]);
	this.gotoAndStop(32);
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


(lib.prev = function(mode,startPosition,loop,reversed) {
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
	this.text = new cjs.Text("PREVIOUS", "normal 400 12px 'Inter'", "#FFFFFF");
	this.text.lineHeight = 19;
	this.text.lineWidth = 61;
	this.text.parent = this;
	this.text.setTransform(-30.7,-8.55);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-32.7,-10.5,65.4,21.1);


(lib.next = function(mode,startPosition,loop,reversed) {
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
	this.text = new cjs.Text("NEXT", "normal 400 12px 'Inter'", "#FFFFFF");
	this.text.lineHeight = 19;
	this.text.lineWidth = 61;
	this.text.parent = this;
	this.text.setTransform(-17.9,-9.3);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-19.9,-11.3,65,40.3);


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

	this.instance = new lib.CachedBmp_151();
	this.instance.setTransform(-329.1,-56.85,0.5,0.5);

	this.instance_1 = new lib.CachedBmp_150();
	this.instance_1.setTransform(-293.55,18.55,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape},{t:this.text}]}).to({state:[{t:this.instance_1},{t:this.instance},{t:this.text}]},1).to({state:[{t:this.shape_1},{t:this.shape},{t:this.text}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-329.1,-58.2,658.2,117.4);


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


(lib.btn_prev_less_1 = function(mode,startPosition,loop,reversed) {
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
	this.text = new cjs.Text("EXPLORE EARLIER CHARACTERS", "normal 400 18px 'Inter'", "#FFFFFF");
	this.text.lineHeight = 28;
	this.text.lineWidth = 286;
	this.text.parent = this;
	this.text.setTransform(-143.75,-14.45);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("rgba(255,255,255,0)").ss(1,1,0,3).p("A3OiZMAucAAAIAAEzMgucAAAg");
	this.shape.setTransform(0,1.025);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("A3OCaIAAkzMAucAAAIAAEzg");
	this.shape_1.setTransform(0,1.025);

	this.instance = new lib.CachedBmp_147();
	this.instance.setTransform(-143.6,9.75,0.5,0.5);

	this.instance_1 = new lib.CachedBmp_148();
	this.instance_1.setTransform(-149.15,-14.9,0.5,0.5);

	this.instance_2 = new lib.CachedBmp_149();
	this.instance_2.setTransform(-143.6,9.75,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape},{t:this.text}]}).to({state:[{t:this.instance_1},{t:this.text},{t:this.instance}]},1).to({state:[{t:this.instance_1},{t:this.text},{t:this.instance_2}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-149.6,-16.4,299.29999999999995,33.9);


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
	this.instance = new lib.CachedBmp_145();
	this.instance.setTransform(-16.2,-12.05,0.5,0.5);

	this.instance_1 = new lib.sound();
	this.instance_1.setTransform(-18.1,-17.5,0.2734,0.2734);

	this.instance_2 = new lib.CachedBmp_144();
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


(lib.btn_next_more_1 = function(mode,startPosition,loop,reversed) {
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
	this.text = new cjs.Text("EXPLORE MORE CHARACTERS", "normal 400 18px 'Inter'", "#FFFFFF");
	this.text.lineHeight = 28;
	this.text.lineWidth = 269;
	this.text.parent = this;
	this.text.setTransform(-134.85,-13.65);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("rgba(255,255,255,0)").ss(1,1,0,3).p("A13iEMArvAAAIAAEJMgrvAAAg");
	this.shape.setTransform(0,2.325);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("A13CFIAAkJMArvAAAIAAEJg");
	this.shape_1.setTransform(0,2.325);

	this.instance = new lib.CachedBmp_137();
	this.instance.setTransform(-135.95,12.2,0.5,0.5);

	this.instance_1 = new lib.CachedBmp_138();
	this.instance_1.setTransform(-140.5,-11.5,0.5,0.5);

	this.instance_2 = new lib.CachedBmp_139();
	this.instance_2.setTransform(-135.95,12.2,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape},{t:this.text}]}).to({state:[{t:this.instance_1},{t:this.text},{t:this.instance}]},1).to({state:[{t:this.instance_1},{t:this.text},{t:this.instance_2}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-141,-15.6,282,32.3);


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

	this.instance = new lib.CachedBmp_135();
	this.instance.setTransform(-303.1,-38.2,0.5,0.5);

	this.instance_1 = new lib.CachedBmp_134();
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

	this.instance = new lib.CachedBmp_131();
	this.instance.setTransform(-309.1,-48.85,0.5,0.5);

	this.instance_1 = new lib.CachedBmp_130();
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

	this.instance = new lib.CachedBmp_129();
	this.instance.setTransform(-307.6,-60.5,0.5,0.5);

	this.instance_1 = new lib.CachedBmp_128();
	this.instance_1.setTransform(-289.05,16.55,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape},{t:this.text}]}).to({state:[{t:this.instance_1},{t:this.instance},{t:this.text}]},1).to({state:[{t:this.shape_1},{t:this.shape},{t:this.text}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-307.6,-60.5,615.2,121);


(lib.btn_card_flip_9 = function(mode,startPosition,loop,reversed) {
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
	this.text = new cjs.Text("The Weirdo, Helix is a mysterious guy who is eccentric and unpredictable, He saw clues in the chaos and his odd behavior do sometimes saved lives, though few understood him. He seemed to have a unique connection to the game that no one could ever explain.", "normal 400 17px 'Inter'");
	this.text.lineHeight = 29;
	this.text.lineWidth = 236;
	this.text.parent = this;
	this.text.setTransform(-117,-109.45);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.text_1 = new cjs.Text("The Weirdo", "normal 800 28px 'Playfair Display'");
	this.text_1.textAlign = "center";
	this.text_1.lineHeight = 42;
	this.text_1.lineWidth = 210;
	this.text_1.parent = this;
	this.text_1.setTransform(-0.1,-170.2);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text_1);
	}

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("rgba(255,255,255,0)").ss(1,1,0,3).p("A2G/3MAsNAAAQBuAAAABwMAAAA8PQAABwhuAAMgsNAAAQhuAAAAhwMAAAg8PQAAhwBuAAg");
	this.shape.setTransform(0,0.025);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E0E0E0").s().p("A2Gf4QhuAAAAhwMAAAg8PQAAhwBuAAMAsNAAAQBuAAAABwMAAAA8PQAABwhuAAg");
	this.shape_1.setTransform(0,0.025);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape},{t:this.text_1},{t:this.text}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-153.5,-204.9,307,409.9);


(lib.btn_card_flip_3 = function(mode,startPosition,loop,reversed) {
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
	this.text = new cjs.Text("The Geek, Henry who was one of the top student in the class is the best quiz player. He is able to analyzed the game’s systems and found patterns that others  had missed, helping the group avoid some of the worst tricks that  Lightman had on its sleeve.", "normal 400 17px 'Inter'");
	this.text.lineHeight = 29;
	this.text.lineWidth = 236;
	this.text.parent = this;
	this.text.setTransform(-117,-109.45);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.text_1 = new cjs.Text("The Geek", "normal 800 28px 'Playfair Display'");
	this.text_1.textAlign = "center";
	this.text_1.lineHeight = 42;
	this.text_1.lineWidth = 210;
	this.text_1.parent = this;
	this.text_1.setTransform(-0.1,-170.2);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text_1);
	}

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("rgba(255,255,255,0)").ss(1,1,0,3).p("A0H8aMAoPAAAQBkAAAABkMAAAA1tQAABkhkAAMgoPAAAQhkAAAAhkMAAAg1tQAAhkBkAAg");
	this.shape.setTransform(-0.0061,0.0238,1.0985,1.1214);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E0E0E0").s().p("A0HcbQhkAAAAhkMAAAg1tQAAhkBkAAMAoPAAAQBkAAAABkMAAAA1tQAABkhkAAg");
	this.shape_1.setTransform(-0.0061,0.0238,1.0985,1.1214);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape},{t:this.text_1},{t:this.text}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-153.5,-204.9,307,409.9);


(lib.btn_card_11_flip = function(mode,startPosition,loop,reversed) {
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
	this.text = new cjs.Text("The Watcher, Lightman is the sentient AI running the escape room, programmed to test morality, fear, and survival instincts. With a calm, eerie voice and childlike curiosity, it balances logic with cruelty, interprets rules and watches players squirm beneath its gaze.", "normal 400 17px 'Inter'");
	this.text.lineHeight = 29;
	this.text.lineWidth = 236;
	this.text.parent = this;
	this.text.setTransform(-117,-109.45);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.text_1 = new cjs.Text("The Watcher", "normal 800 28px 'Playfair Display'");
	this.text_1.textAlign = "center";
	this.text_1.lineHeight = 42;
	this.text_1.lineWidth = 210;
	this.text_1.parent = this;
	this.text_1.setTransform(-0.1,-170.2);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text_1);
	}

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("rgba(255,255,255,0)").ss(1,1,0,3).p("A0H8aMAoPAAAQBkAAAABkMAAAA1tQAABkhkAAMgoPAAAQhkAAAAhkMAAAg1tQAAhkBkAAg");
	this.shape.setTransform(-0.9561,0.3295,1.0985,1.1213);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E0E0E0").s().p("A0HcbQhkAAAAhkMAAAg1tQAAhkBkAAMAoPAAAQBkAAAABkMAAAA1tQAABkhkAAg");
	this.shape_1.setTransform(-0.9561,0.3295,1.0985,1.1213);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("rgba(255,255,255,0)").ss(1,1,0,3).p("A0H8aMAoPAAAQBkAAAABkMAAAA1tQAABkhkAAMgoPAAAQhkAAAAhkMAAAg1tQAAhkBkAAg");
	this.shape_2.setTransform(0.9939,-0.2762,1.0985,1.1214);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#E0E0E0").s().p("A0HcbQhkAAAAhkMAAAg1tQAAhkBkAAMAoPAAAQBkAAAABkMAAAA1tQAABkhkAAg");
	this.shape_3.setTransform(0.9939,-0.2762,1.0985,1.1214);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape},{t:this.text_1},{t:this.text}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-154.4,-205.2,308.9,410.5);


(lib.btn_card_11 = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.Lightman();
	this.instance.setTransform(-103.5,-145.3,0.8172,0.8429);

	this.text = new cjs.Text("Calculative", "normal 500 12px 'Inter'");
	this.text.lineHeight = 21;
	this.text.lineWidth = 81;
	this.text.parent = this;
	this.text.setTransform(-11.05,164.6);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.text_1 = new cjs.Text("Blue eyes & Steel skin", "normal 500 12px 'Inter'");
	this.text_1.lineHeight = 21;
	this.text_1.lineWidth = 148;
	this.text_1.parent = this;
	this.text_1.setTransform(-11.2,139.35);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_1);
	}

	this.text_2 = new cjs.Text("N/A", "normal 500 12px 'Inter'");
	this.text_2.lineHeight = 21;
	this.text_2.lineWidth = 120;
	this.text_2.parent = this;
	this.text_2.setTransform(-11.15,114.85);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_2);
	}

	this.text_3 = new cjs.Text("N/A", "normal 500 12px 'Inter'");
	this.text_3.lineHeight = 21;
	this.text_3.lineWidth = 47;
	this.text_3.parent = this;
	this.text_3.setTransform(-11.1,92.1);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_3);
	}

	this.text_4 = new cjs.Text("N/A", "normal 500 12px 'Inter'");
	this.text_4.lineHeight = 21;
	this.text_4.lineWidth = 25;
	this.text_4.parent = this;
	this.text_4.setTransform(-11.15,66.95);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_4);
	}

	this.text_5 = new cjs.Text("Lightman", "normal 500 12px 'Inter'");
	this.text_5.lineHeight = 21;
	this.text_5.lineWidth = 64;
	this.text_5.parent = this;
	this.text_5.setTransform(-11.15,43.5);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_5);
	}

	this.text_6 = new cjs.Text("Name:\nAge:\nGender:\nFamily:\nLook:\nPersonality:", "normal 700 14px 'Inter'");
	this.text_6.textAlign = "right";
	this.text_6.lineHeight = 24;
	this.text_6.lineWidth = 108;
	this.text_6.parent = this;
	this.text_6.setTransform(-26.15,41.35);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_6);
	}

	this.text_7 = new cjs.Text("The Watcher", "normal 800 28px 'Playfair Display'");
	this.text_7.textAlign = "center";
	this.text_7.lineHeight = 42;
	this.text_7.lineWidth = 210;
	this.text_7.parent = this;
	this.text_7.setTransform(-0.1,-177.2);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text_7);
	}

	this.instance_1 = new lib.CachedBmp_231();
	this.instance_1.setTransform(-153.95,-204.75,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.text_7},{t:this.text_6},{t:this.text_5},{t:this.text_4},{t:this.text_3},{t:this.text_2},{t:this.text_1},{t:this.text},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-153.9,-204.7,308,409.5);


(lib.btn_card_10_flip = function(mode,startPosition,loop,reversed) {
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
	this.text = new cjs.Text("The Creator, Atlas is the mastermind who designed Play-A-Game. Fascinated by human behavior under pressure, he views people as variables in his twisted social experiment. He may look charming but his true nature lies in the control he exerts through persuasion .", "normal 400 17px 'Inter'");
	this.text.lineHeight = 29;
	this.text.lineWidth = 236;
	this.text.parent = this;
	this.text.setTransform(-117,-109.45);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.text_1 = new cjs.Text("The Creator", "normal 800 28px 'Playfair Display'");
	this.text_1.textAlign = "center";
	this.text_1.lineHeight = 42;
	this.text_1.lineWidth = 210;
	this.text_1.parent = this;
	this.text_1.setTransform(-0.1,-170.2);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text_1);
	}

	this.instance = new lib.CachedBmp_126();
	this.instance.setTransform(-153,-204.45,0.5,0.5);

	this.instance_1 = new lib.CachedBmp_125();
	this.instance_1.setTransform(-138.5,39.5,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance},{t:this.text_1},{t:this.text}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-153,-204.4,306,409);


(lib.btn_card_10 = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.Atlas();
	this.instance.setTransform(-108.15,-150,0.8323,0.8463);

	this.text = new cjs.Text("Visonary", "normal 500 12px 'Inter'");
	this.text.lineHeight = 21;
	this.text.lineWidth = 73;
	this.text.parent = this;
	this.text.setTransform(-14.5,163.2);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.text_1 = new cjs.Text("Wear top hat & jacket", "normal 500 12px 'Inter'");
	this.text_1.lineHeight = 21;
	this.text_1.lineWidth = 141;
	this.text_1.parent = this;
	this.text_1.setTransform(-14.5,138.7);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_1);
	}

	this.text_2 = new cjs.Text("N/A", "normal 500 12px 'Inter'");
	this.text_2.lineHeight = 21;
	this.text_2.lineWidth = 113;
	this.text_2.parent = this;
	this.text_2.setTransform(-15.2,114.9);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_2);
	}

	this.text_3 = new cjs.Text("Male", "normal 500 12px 'Inter'");
	this.text_3.lineHeight = 21;
	this.text_3.lineWidth = 52;
	this.text_3.parent = this;
	this.text_3.setTransform(-14.5,91.1);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_3);
	}

	this.text_4 = new cjs.Text("N/A", "normal 500 12px 'Inter'");
	this.text_4.lineHeight = 21;
	this.text_4.lineWidth = 52;
	this.text_4.parent = this;
	this.text_4.setTransform(-14.5,66.25);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_4);
	}

	this.text_5 = new cjs.Text("Atlas", "normal 500 12px 'Inter'");
	this.text_5.lineHeight = 21;
	this.text_5.lineWidth = 52;
	this.text_5.parent = this;
	this.text_5.setTransform(-14.5,42.1);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_5);
	}

	this.text_6 = new cjs.Text("Name:\nAge:\nGender:\nFamily:\nLook:\nPersonality:", "normal 700 14px 'Inter'");
	this.text_6.textAlign = "right";
	this.text_6.lineHeight = 24;
	this.text_6.lineWidth = 108;
	this.text_6.parent = this;
	this.text_6.setTransform(-28.3,41.4);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_6);
	}

	this.text_7 = new cjs.Text("The Creator", "normal 800 28px 'Playfair Display'");
	this.text_7.textAlign = "center";
	this.text_7.lineHeight = 42;
	this.text_7.lineWidth = 233;
	this.text_7.parent = this;
	this.text_7.setTransform(-0.95,-176.9);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text_7);
	}

	this.instance_1 = new lib.CachedBmp_230();
	this.instance_1.setTransform(-153,-204.45,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.text_7},{t:this.text_6},{t:this.text_5},{t:this.text_4},{t:this.text_3},{t:this.text_2},{t:this.text_1},{t:this.text},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-153,-204.4,306,409);


(lib.btn_card_9 = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.Helix();
	this.instance.setTransform(-101.85,-153,0.8163,0.8228);

	this.text = new cjs.Text("Helix", "normal 500 12px 'Inter'");
	this.text.lineHeight = 21;
	this.text.lineWidth = 141;
	this.text.parent = this;
	this.text.setTransform(-13.9,43.6);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.text_1 = new cjs.Text("16", "normal 500 12px 'Inter'");
	this.text_1.lineHeight = 21;
	this.text_1.lineWidth = 141;
	this.text_1.parent = this;
	this.text_1.setTransform(-13.9,68.1);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_1);
	}

	this.text_2 = new cjs.Text("Male", "normal 500 12px 'Inter'");
	this.text_2.lineHeight = 21;
	this.text_2.lineWidth = 141;
	this.text_2.parent = this;
	this.text_2.setTransform(-13.9,92.4);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_2);
	}

	this.text_3 = new cjs.Text("Mysterious", "normal 500 12px 'Inter'");
	this.text_3.lineHeight = 21;
	this.text_3.lineWidth = 65;
	this.text_3.parent = this;
	this.text_3.setTransform(-13.2,164.4);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_3);
	}

	this.text_4 = new cjs.Text("Dark hair & Fair skin", "normal 500 12px 'Inter'");
	this.text_4.lineHeight = 21;
	this.text_4.lineWidth = 157;
	this.text_4.parent = this;
	this.text_4.setTransform(-13.2,139.4);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_4);
	}

	this.text_5 = new cjs.Text("No siblings", "normal 500 12px 'Inter'");
	this.text_5.lineHeight = 21;
	this.text_5.lineWidth = 103;
	this.text_5.parent = this;
	this.text_5.setTransform(-13.2,116.55);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_5);
	}

	this.text_6 = new cjs.Text("Name:\nAge:\nGender:\nFamily:\nLook:\nPersonality:", "normal 700 14px 'Inter'");
	this.text_6.textAlign = "right";
	this.text_6.lineHeight = 24;
	this.text_6.lineWidth = 108;
	this.text_6.parent = this;
	this.text_6.setTransform(-28.35,41.4);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_6);
	}

	this.text_7 = new cjs.Text("The Weirdo", "normal 800 28px 'Playfair Display'");
	this.text_7.textAlign = "center";
	this.text_7.lineHeight = 44;
	this.text_7.lineWidth = 210;
	this.text_7.parent = this;
	this.text_7.setTransform(0.35,-176.55);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text_7);
	}

	this.instance_1 = new lib.CachedBmp_229();
	this.instance_1.setTransform(-153,-204.45,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.text_7},{t:this.text_6},{t:this.text_5},{t:this.text_4},{t:this.text_3},{t:this.text_2},{t:this.text_1},{t:this.text},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-153,-204.4,306,409);


(lib.btn_card_8_text = function(mode,startPosition,loop,reversed) {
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
	this.text = new cjs.Text("The Criminal, Aidan had a troubled past with his parents. Aidan distrusted the system. He played by his own rules, often acting recklessly but sometimes making the tough calls no one else would. Deep down, he was haunted by past mistakes he couldn’t undo.", "normal 400 17px 'Inter'");
	this.text.lineHeight = 29;
	this.text.lineWidth = 236;
	this.text.parent = this;
	this.text.setTransform(-117,-109.45);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.text_1 = new cjs.Text("The Criminal", "normal 800 28px 'Playfair Display'");
	this.text_1.textAlign = "center";
	this.text_1.lineHeight = 42;
	this.text_1.lineWidth = 210;
	this.text_1.parent = this;
	this.text_1.setTransform(-0.1,-170.2);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text_1);
	}

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("rgba(255,255,255,0)").ss(1,1,0,3).p("A0H8aMAoPAAAQBkAAAABkMAAAA1tQAABkhkAAMgoPAAAQhkAAAAhkMAAAg1tQAAhkBkAAg");
	this.shape.setTransform(-0.9561,0.3295,1.0985,1.1213);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E0E0E0").s().p("A0HcbQhkAAAAhkMAAAg1tQAAhkBkAAMAoPAAAQBkAAAABkMAAAA1tQAABkhkAAg");
	this.shape_1.setTransform(-0.9561,0.3295,1.0985,1.1213);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("rgba(255,255,255,0)").ss(1,1,0,3).p("A0H8aMAoPAAAQBkAAAABkMAAAA1tQAABkhkAAMgoPAAAQhkAAAAhkMAAAg1tQAAhkBkAAg");
	this.shape_2.setTransform(0.9939,-0.2762,1.0985,1.1214);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#E0E0E0").s().p("A0HcbQhkAAAAhkMAAAg1tQAAhkBkAAMAoPAAAQBkAAAABkMAAAA1tQAABkhkAAg");
	this.shape_3.setTransform(0.9939,-0.2762,1.0985,1.1214);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape},{t:this.text_1},{t:this.text}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-154.4,-205.2,308.9,410.5);


(lib.btn_card_8 = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.Aidan();
	this.instance.setTransform(-113.5,-165.3,0.8134,0.8185);

	this.text = new cjs.Text("Opportunistic", "normal 500 12px 'Inter'");
	this.text.lineHeight = 21;
	this.text.lineWidth = 81;
	this.text.parent = this;
	this.text.setTransform(-11.05,164.6);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.text_1 = new cjs.Text("Dyed hair & Dark skin", "normal 500 12px 'Inter'");
	this.text_1.lineHeight = 21;
	this.text_1.lineWidth = 148;
	this.text_1.parent = this;
	this.text_1.setTransform(-11.2,139.35);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_1);
	}

	this.text_2 = new cjs.Text("One younger sister", "normal 500 12px 'Inter'");
	this.text_2.lineHeight = 21;
	this.text_2.lineWidth = 120;
	this.text_2.parent = this;
	this.text_2.setTransform(-11.15,114.85);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_2);
	}

	this.text_3 = new cjs.Text("Male", "normal 500 12px 'Inter'");
	this.text_3.lineHeight = 21;
	this.text_3.lineWidth = 47;
	this.text_3.parent = this;
	this.text_3.setTransform(-11.1,92.1);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_3);
	}

	this.text_4 = new cjs.Text("16", "normal 500 12px 'Inter'");
	this.text_4.lineHeight = 21;
	this.text_4.lineWidth = 15;
	this.text_4.parent = this;
	this.text_4.setTransform(-11.15,66.95);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_4);
	}

	this.text_5 = new cjs.Text("Aidan", "normal 500 12px 'Inter'");
	this.text_5.lineHeight = 21;
	this.text_5.lineWidth = 45;
	this.text_5.parent = this;
	this.text_5.setTransform(-11.15,43.5);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_5);
	}

	this.text_6 = new cjs.Text("Name:\nAge:\nGender:\nFamily:\nLook:\nPersonality:", "normal 700 14px 'Inter'");
	this.text_6.textAlign = "right";
	this.text_6.lineHeight = 24;
	this.text_6.lineWidth = 108;
	this.text_6.parent = this;
	this.text_6.setTransform(-26.15,41.35);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_6);
	}

	this.text_7 = new cjs.Text("The Criminal", "normal 800 28px 'Playfair Display'");
	this.text_7.textAlign = "center";
	this.text_7.lineHeight = 42;
	this.text_7.lineWidth = 210;
	this.text_7.parent = this;
	this.text_7.setTransform(-0.1,-177.2);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text_7);
	}

	this.instance_1 = new lib.CachedBmp_228();
	this.instance_1.setTransform(-153.95,-204.75,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.text_7},{t:this.text_6},{t:this.text_5},{t:this.text_4},{t:this.text_3},{t:this.text_2},{t:this.text_1},{t:this.text},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-153.9,-204.7,308,409.5);


(lib.btn_card_7_text = function(mode,startPosition,loop,reversed) {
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
	this.text = new cjs.Text("The Artist, Geoffrey has a sensitive personality. He documented the experience and emotionally supported the group, though he struggled with fear and self-doubt. He had the ability to foreseen the future and tried to help the group but no one listen to him.", "normal 400 17px 'Inter'");
	this.text.lineHeight = 29;
	this.text.lineWidth = 236;
	this.text.parent = this;
	this.text.setTransform(-117,-109.45);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.text_1 = new cjs.Text("The Artist", "normal 800 28px 'Playfair Display'");
	this.text_1.textAlign = "center";
	this.text_1.lineHeight = 42;
	this.text_1.lineWidth = 210;
	this.text_1.parent = this;
	this.text_1.setTransform(-0.1,-170.2);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text_1);
	}

	this.instance = new lib.CachedBmp_126();
	this.instance.setTransform(-153,-204.45,0.5,0.5);

	this.instance_1 = new lib.CachedBmp_125();
	this.instance_1.setTransform(-138.5,39.5,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance},{t:this.text_1},{t:this.text}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-153,-204.4,306,409);


(lib.btn_card_7 = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.Geoffrey();
	this.instance.setTransform(-109.15,-139,0.8422,0.8133);

	this.text = new cjs.Text("Sensitive", "normal 500 12px 'Inter'");
	this.text.lineHeight = 21;
	this.text.lineWidth = 73;
	this.text.parent = this;
	this.text.setTransform(-14.5,163.2);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.text_1 = new cjs.Text("Black hair & Tan skin", "normal 500 12px 'Inter'");
	this.text_1.lineHeight = 21;
	this.text_1.lineWidth = 141;
	this.text_1.parent = this;
	this.text_1.setTransform(-14.5,138.7);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_1);
	}

	this.text_2 = new cjs.Text("Two older brothers", "normal 500 12px 'Inter'");
	this.text_2.lineHeight = 21;
	this.text_2.lineWidth = 113;
	this.text_2.parent = this;
	this.text_2.setTransform(-15.2,114.9);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_2);
	}

	this.text_3 = new cjs.Text("Male", "normal 500 12px 'Inter'");
	this.text_3.lineHeight = 21;
	this.text_3.lineWidth = 52;
	this.text_3.parent = this;
	this.text_3.setTransform(-14.5,91.1);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_3);
	}

	this.text_4 = new cjs.Text("15", "normal 500 12px 'Inter'");
	this.text_4.lineHeight = 21;
	this.text_4.lineWidth = 52;
	this.text_4.parent = this;
	this.text_4.setTransform(-14.5,66.25);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_4);
	}

	this.text_5 = new cjs.Text("Geofrrey", "normal 500 12px 'Inter'");
	this.text_5.lineHeight = 21;
	this.text_5.lineWidth = 52;
	this.text_5.parent = this;
	this.text_5.setTransform(-14.5,42.1);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_5);
	}

	this.text_6 = new cjs.Text("Name:\nAge:\nGender:\nFamily:\nLook:\nPersonality:", "normal 700 14px 'Inter'");
	this.text_6.textAlign = "right";
	this.text_6.lineHeight = 24;
	this.text_6.lineWidth = 108;
	this.text_6.parent = this;
	this.text_6.setTransform(-28.3,41.4);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_6);
	}

	this.text_7 = new cjs.Text("The Artist", "normal 800 28px 'Playfair Display'");
	this.text_7.textAlign = "center";
	this.text_7.lineHeight = 42;
	this.text_7.lineWidth = 233;
	this.text_7.parent = this;
	this.text_7.setTransform(-0.95,-176.9);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text_7);
	}

	this.instance_1 = new lib.CachedBmp_227();
	this.instance_1.setTransform(-153,-204.45,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.text_7},{t:this.text_6},{t:this.text_5},{t:this.text_4},{t:this.text_3},{t:this.text_2},{t:this.text_1},{t:this.text},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-153,-204.4,306,409);


(lib.btn_card_6_flip = function(mode,startPosition,loop,reversed) {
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
	this.text = new cjs.Text("The Star, Olympia is used to being admired. However, she struggled when the spotlight turned deadly. Her charm faltered, and she was ultimately left behind in the chaos of the maze. Beneath the glamor, she hid deep insecurities about being forgotten.", "normal 400 17px 'Inter'");
	this.text.lineHeight = 29;
	this.text.lineWidth = 236;
	this.text.parent = this;
	this.text.setTransform(-117,-109.45);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.text_1 = new cjs.Text("The Star", "normal 800 28px 'Playfair Display'");
	this.text_1.textAlign = "center";
	this.text_1.lineHeight = 42;
	this.text_1.lineWidth = 210;
	this.text_1.parent = this;
	this.text_1.setTransform(-0.1,-170.2);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text_1);
	}

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("rgba(255,255,255,0)").ss(1,1,0,3).p("A0H8aMAoPAAAQBkAAAABkMAAAA1tQAABkhkAAMgoPAAAQhkAAAAhkMAAAg1tQAAhkBkAAg");
	this.shape.setTransform(-0.0061,0.0238,1.0985,1.1214);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E0E0E0").s().p("A0HcbQhkAAAAhkMAAAg1tQAAhkBkAAMAoPAAAQBkAAAABkMAAAA1tQAABkhkAAg");
	this.shape_1.setTransform(-0.0061,0.0238,1.0985,1.1214);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape},{t:this.text_1},{t:this.text}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-153.5,-204.9,307,409.9);


(lib.btn_card_6 = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.Olympia();
	this.instance.setTransform(-101.85,-153,0.8167,0.8156);

	this.text = new cjs.Text("Olympia", "normal 500 12px 'Inter'");
	this.text.lineHeight = 21;
	this.text.lineWidth = 141;
	this.text.parent = this;
	this.text.setTransform(-13.9,43.6);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.text_1 = new cjs.Text("17", "normal 500 12px 'Inter'");
	this.text_1.lineHeight = 21;
	this.text_1.lineWidth = 141;
	this.text_1.parent = this;
	this.text_1.setTransform(-13.9,68.1);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_1);
	}

	this.text_2 = new cjs.Text("Female", "normal 500 12px 'Inter'");
	this.text_2.lineHeight = 21;
	this.text_2.lineWidth = 141;
	this.text_2.parent = this;
	this.text_2.setTransform(-13.9,92.4);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_2);
	}

	this.text_3 = new cjs.Text("Ambitious", "normal 500 12px 'Inter'");
	this.text_3.lineHeight = 21;
	this.text_3.lineWidth = 65;
	this.text_3.parent = this;
	this.text_3.setTransform(-13.2,164.4);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_3);
	}

	this.text_4 = new cjs.Text("Curly hair & Dark skin", "normal 500 12px 'Inter'");
	this.text_4.lineHeight = 21;
	this.text_4.lineWidth = 157;
	this.text_4.parent = this;
	this.text_4.setTransform(-13.2,139.4);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_4);
	}

	this.text_5 = new cjs.Text("No siblings", "normal 500 12px 'Inter'");
	this.text_5.lineHeight = 21;
	this.text_5.lineWidth = 103;
	this.text_5.parent = this;
	this.text_5.setTransform(-13.2,116.55);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_5);
	}

	this.text_6 = new cjs.Text("Name:\nAge:\nGender:\nFamily:\nLook:\nPersonality:", "normal 700 14px 'Inter'");
	this.text_6.textAlign = "right";
	this.text_6.lineHeight = 24;
	this.text_6.lineWidth = 108;
	this.text_6.parent = this;
	this.text_6.setTransform(-28.35,41.4);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_6);
	}

	this.text_7 = new cjs.Text("The Star", "normal 800 28px 'Playfair Display'");
	this.text_7.textAlign = "center";
	this.text_7.lineHeight = 44;
	this.text_7.lineWidth = 210;
	this.text_7.parent = this;
	this.text_7.setTransform(0.35,-176.55);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text_7);
	}

	this.instance_1 = new lib.CachedBmp_226();
	this.instance_1.setTransform(-153,-204.45,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.text_7},{t:this.text_6},{t:this.text_5},{t:this.text_4},{t:this.text_3},{t:this.text_2},{t:this.text_1},{t:this.text},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-153,-204.4,306,409);


(lib.btn_card_5_flip = function(mode,startPosition,loop,reversed) {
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
	this.text = new cjs.Text("The Jock, Joey used his strength to protect his teammates and break through obstacles. But his impulsiveness often put him and others at risk. Although he had this impulsive personality, he was fiercely oyal and always the first to jump into danger .", "normal 400 17px 'Inter'");
	this.text.lineHeight = 29;
	this.text.lineWidth = 236;
	this.text.parent = this;
	this.text.setTransform(-117,-109.45);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.text_1 = new cjs.Text("The Jock", "normal 800 28px 'Playfair Display'");
	this.text_1.textAlign = "center";
	this.text_1.lineHeight = 42;
	this.text_1.lineWidth = 210;
	this.text_1.parent = this;
	this.text_1.setTransform(-0.1,-170.2);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text_1);
	}

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("rgba(255,255,255,0)").ss(1,1,0,3).p("A0H8aMAoPAAAQBkAAAABkMAAAA1tQAABkhkAAMgoPAAAQhkAAAAhkMAAAg1tQAAhkBkAAg");
	this.shape.setTransform(-0.9561,0.3295,1.0985,1.1213);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E0E0E0").s().p("A0HcbQhkAAAAhkMAAAg1tQAAhkBkAAMAoPAAAQBkAAAABkMAAAA1tQAABkhkAAg");
	this.shape_1.setTransform(-0.9561,0.3295,1.0985,1.1213);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("rgba(255,255,255,0)").ss(1,1,0,3).p("A0H8aMAoPAAAQBkAAAABkMAAAA1tQAABkhkAAMgoPAAAQhkAAAAhkMAAAg1tQAAhkBkAAg");
	this.shape_2.setTransform(0.9939,-0.2762,1.0985,1.1214);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#E0E0E0").s().p("A0HcbQhkAAAAhkMAAAg1tQAAhkBkAAMAoPAAAQBkAAAABkMAAAA1tQAABkhkAAg");
	this.shape_3.setTransform(0.9939,-0.2762,1.0985,1.1214);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape},{t:this.text_1},{t:this.text}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-154.4,-205.2,308.9,410.5);


(lib.btn_card_5 = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.Joey();
	this.instance.setTransform(-105.5,-148.3,0.8058,0.7859);

	this.text = new cjs.Text("Impulsive", "normal 500 12px 'Inter'");
	this.text.lineHeight = 21;
	this.text.lineWidth = 56;
	this.text.parent = this;
	this.text.setTransform(-11.05,164.6);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.text_1 = new cjs.Text("Black hair & Tan skin", "normal 500 12px 'Inter'");
	this.text_1.lineHeight = 21;
	this.text_1.lineWidth = 148;
	this.text_1.parent = this;
	this.text_1.setTransform(-11.2,139.35);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_1);
	}

	this.text_2 = new cjs.Text("One older brother", "normal 500 12px 'Inter'");
	this.text_2.lineHeight = 21;
	this.text_2.lineWidth = 120;
	this.text_2.parent = this;
	this.text_2.setTransform(-11.15,114.85);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_2);
	}

	this.text_3 = new cjs.Text("Male", "normal 500 12px 'Inter'");
	this.text_3.lineHeight = 21;
	this.text_3.lineWidth = 47;
	this.text_3.parent = this;
	this.text_3.setTransform(-11.1,92.1);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_3);
	}

	this.text_4 = new cjs.Text("17", "normal 500 12px 'Inter'");
	this.text_4.lineHeight = 21;
	this.text_4.lineWidth = 15;
	this.text_4.parent = this;
	this.text_4.setTransform(-11.15,66.95);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_4);
	}

	this.text_5 = new cjs.Text("Joey", "normal 500 12px 'Inter'");
	this.text_5.lineHeight = 21;
	this.text_5.lineWidth = 45;
	this.text_5.parent = this;
	this.text_5.setTransform(-11.15,43.5);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_5);
	}

	this.text_6 = new cjs.Text("Name:\nAge:\nGender:\nFamily:\nLook:\nPersonality:", "normal 700 14px 'Inter'");
	this.text_6.textAlign = "right";
	this.text_6.lineHeight = 24;
	this.text_6.lineWidth = 108;
	this.text_6.parent = this;
	this.text_6.setTransform(-26.15,41.35);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_6);
	}

	this.text_7 = new cjs.Text("The Jock", "normal 800 28px 'Playfair Display'");
	this.text_7.textAlign = "center";
	this.text_7.lineHeight = 42;
	this.text_7.lineWidth = 210;
	this.text_7.parent = this;
	this.text_7.setTransform(-0.1,-177.2);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text_7);
	}

	this.instance_1 = new lib.CachedBmp_225();
	this.instance_1.setTransform(-153.95,-204.75,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.text_7},{t:this.text_6},{t:this.text_5},{t:this.text_4},{t:this.text_3},{t:this.text_2},{t:this.text_1},{t:this.text},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-153.9,-204.7,308,409.5);


(lib.btn_card_4_flip = function(mode,startPosition,loop,reversed) {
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
	this.text = new cjs.Text("The Princess, Millie always look delicate on the outside but cruel on the inside. Millie surprised everyone by stepping up as a team leader, making hard choices when things turned violent. Her boyfriend, Joey is her lifesaver when she is in danger or getting hurt.", "normal 400 17px 'Inter'");
	this.text.lineHeight = 29;
	this.text.lineWidth = 236;
	this.text.parent = this;
	this.text.setTransform(-117,-109.45);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.text_1 = new cjs.Text("The Princess", "normal 800 28px 'Playfair Display'");
	this.text_1.textAlign = "center";
	this.text_1.lineHeight = 42;
	this.text_1.lineWidth = 210;
	this.text_1.parent = this;
	this.text_1.setTransform(-0.1,-170.2);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text_1);
	}

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("rgba(255,255,255,0)").ss(1,1,0,3).p("A0H8aMAoPAAAQBkAAAABkMAAAA1tQAABkhkAAMgoPAAAQhkAAAAhkMAAAg1tQAAhkBkAAg");
	this.shape.setTransform(-0.0061,0.0295,1.0985,1.1213);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E0E0E0").s().p("A0HcbQhkAAAAhkMAAAg1tQAAhkBkAAMAoPAAAQBkAAAABkMAAAA1tQAABkhkAAg");
	this.shape_1.setTransform(-0.0061,0.0295,1.0985,1.1213);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape},{t:this.text_1},{t:this.text}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-153.5,-204.9,307,409.9);


(lib.btn_card_4 = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.Millie();
	this.instance.setTransform(-108.15,-170,0.8405,0.7988);

	this.text = new cjs.Text("Manipulative", "normal 500 12px 'Inter'");
	this.text.lineHeight = 21;
	this.text.lineWidth = 73;
	this.text.parent = this;
	this.text.setTransform(-14.5,163.2);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.text_1 = new cjs.Text("Blonde hair & Grey eyes", "normal 500 12px 'Inter'");
	this.text_1.lineHeight = 21;
	this.text_1.lineWidth = 141;
	this.text_1.parent = this;
	this.text_1.setTransform(-14.5,138.7);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_1);
	}

	this.text_2 = new cjs.Text("One younger sister", "normal 500 12px 'Inter'");
	this.text_2.lineHeight = 21;
	this.text_2.lineWidth = 113;
	this.text_2.parent = this;
	this.text_2.setTransform(-15.2,114.9);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_2);
	}

	this.text_3 = new cjs.Text("Female", "normal 500 12px 'Inter'");
	this.text_3.lineHeight = 21;
	this.text_3.lineWidth = 52;
	this.text_3.parent = this;
	this.text_3.setTransform(-14.5,91.1);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_3);
	}

	this.text_4 = new cjs.Text("16", "normal 500 12px 'Inter'");
	this.text_4.lineHeight = 21;
	this.text_4.lineWidth = 52;
	this.text_4.parent = this;
	this.text_4.setTransform(-14.5,66.25);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_4);
	}

	this.text_5 = new cjs.Text("Millie", "normal 500 12px 'Inter'");
	this.text_5.lineHeight = 21;
	this.text_5.lineWidth = 52;
	this.text_5.parent = this;
	this.text_5.setTransform(-14.5,42.1);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_5);
	}

	this.text_6 = new cjs.Text("Name:\nAge:\nGender:\nFamily:\nLook:\nPersonality:", "normal 700 14px 'Inter'");
	this.text_6.textAlign = "right";
	this.text_6.lineHeight = 24;
	this.text_6.lineWidth = 108;
	this.text_6.parent = this;
	this.text_6.setTransform(-28.3,41.4);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_6);
	}

	this.text_7 = new cjs.Text("The Princess", "normal 800 28px 'Playfair Display'");
	this.text_7.textAlign = "center";
	this.text_7.lineHeight = 42;
	this.text_7.lineWidth = 233;
	this.text_7.parent = this;
	this.text_7.setTransform(-0.95,-176.9);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text_7);
	}

	this.instance_1 = new lib.CachedBmp_224();
	this.instance_1.setTransform(-153,-204.45,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.text_7},{t:this.text_6},{t:this.text_5},{t:this.text_4},{t:this.text_3},{t:this.text_2},{t:this.text_1},{t:this.text},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-153,-204.4,306,409);


(lib.btn_card_3 = function(mode,startPosition,loop,reversed) {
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
	this.text = new cjs.Text("Henry", "normal 500 12px 'Inter'");
	this.text.lineHeight = 21;
	this.text.lineWidth = 141;
	this.text.parent = this;
	this.text.setTransform(-13.9,43.6);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.text_1 = new cjs.Text("16", "normal 500 12px 'Inter'");
	this.text_1.lineHeight = 21;
	this.text_1.lineWidth = 141;
	this.text_1.parent = this;
	this.text_1.setTransform(-13.9,68.1);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_1);
	}

	this.text_2 = new cjs.Text("Male", "normal 500 12px 'Inter'");
	this.text_2.lineHeight = 21;
	this.text_2.lineWidth = 141;
	this.text_2.parent = this;
	this.text_2.setTransform(-13.9,92.4);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_2);
	}

	this.text_3 = new cjs.Text("Intelligent", "normal 500 12px 'Inter'");
	this.text_3.lineHeight = 21;
	this.text_3.lineWidth = 57;
	this.text_3.parent = this;
	this.text_3.setTransform(-13.2,164.4);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_3);
	}

	this.text_4 = new cjs.Text("Blonde hair & Wear glasses", "normal 500 12px 'Inter'");
	this.text_4.lineHeight = 21;
	this.text_4.lineWidth = 157;
	this.text_4.parent = this;
	this.text_4.setTransform(-13.2,139.4);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_4);
	}

	this.text_5 = new cjs.Text("One older brother", "normal 500 12px 'Inter'");
	this.text_5.lineHeight = 21;
	this.text_5.lineWidth = 103;
	this.text_5.parent = this;
	this.text_5.setTransform(-13.2,116.55);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_5);
	}

	this.text_6 = new cjs.Text("Name:\nAge:\nGender:\nFamily:\nLook:\nPersonality:", "normal 700 14px 'Inter'");
	this.text_6.textAlign = "right";
	this.text_6.lineHeight = 24;
	this.text_6.lineWidth = 108;
	this.text_6.parent = this;
	this.text_6.setTransform(-28.35,41.4);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_6);
	}

	this.instance = new lib.Henry();
	this.instance.setTransform(-101.85,-151,0.8101,0.8232);

	this.text_7 = new cjs.Text("The Geek", "normal 800 28px 'Playfair Display'");
	this.text_7.textAlign = "center";
	this.text_7.lineHeight = 44;
	this.text_7.lineWidth = 210;
	this.text_7.parent = this;
	this.text_7.setTransform(0.35,-176.55);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text_7);
	}

	this.instance_1 = new lib.CachedBmp_223();
	this.instance_1.setTransform(-153,-204.45,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.text_7},{t:this.instance},{t:this.text_6},{t:this.text_5},{t:this.text_4},{t:this.text_3},{t:this.text_2},{t:this.text_1},{t:this.text}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-153,-204.4,306,409);


(lib.btn_card_2_flip = function(mode,startPosition,loop,reversed) {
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
	this.text = new cjs.Text("The Know-It-All, Georgia utilized her sharp intellect to lead her group through puzzles and deadly traps, always keeping calm under pressure while trying to uncover who was behind the twisted game. With her personality, she determined to escape with the group.", "normal 400 17px 'Inter'");
	this.text.lineHeight = 29;
	this.text.lineWidth = 236;
	this.text.parent = this;
	this.text.setTransform(-117,-109.45);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.text_1 = new cjs.Text("The Know-It-All", "normal 800 28px 'Playfair Display'");
	this.text_1.textAlign = "center";
	this.text_1.lineHeight = 42;
	this.text_1.lineWidth = 217;
	this.text_1.parent = this;
	this.text_1.setTransform(0,-170.2);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text_1);
	}

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("rgba(255,255,255,0)").ss(1,1,0,3).p("A0H8aMAoPAAAQBkAAAABkMAAAA1tQAABkhkAAMgoPAAAQhkAAAAhkMAAAg1tQAAhkBkAAg");
	this.shape.setTransform(-0.0061,0.3295,1.0985,1.1213);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E0E0E0").s().p("A0HcbQhkAAAAhkMAAAg1tQAAhkBkAAMAoPAAAQBkAAAABkMAAAA1tQAABkhkAAg");
	this.shape_1.setTransform(-0.0061,0.3295,1.0985,1.1213);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("rgba(255,255,255,0)").ss(1,1,0,3).p("A0H8aMAoPAAAQBkAAAABkMAAAA1tQAABkhkAAMgoPAAAQhkAAAAhkMAAAg1tQAAhkBkAAg");
	this.shape_2.setTransform(0.9939,-0.2762,1.0985,1.1214);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#E0E0E0").s().p("A0HcbQhkAAAAhkMAAAg1tQAAhkBkAAMAoPAAAQBkAAAABkMAAAA1tQAABkhkAAg");
	this.shape_3.setTransform(0.9939,-0.2762,1.0985,1.1214);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape},{t:this.text_1},{t:this.text}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-153.5,-205.2,308,410.5);


(lib.btn_card_2 = function(mode,startPosition,loop,reversed) {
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
	this.text = new cjs.Text("Assertive", "normal 500 12px 'Inter'");
	this.text.lineHeight = 21;
	this.text.lineWidth = 56;
	this.text.parent = this;
	this.text.setTransform(-11,164.55);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.text_1 = new cjs.Text("Blonde hair & Black eyes", "normal 500 12px 'Inter'");
	this.text_1.lineHeight = 21;
	this.text_1.lineWidth = 141;
	this.text_1.parent = this;
	this.text_1.setTransform(-11.15,139.3);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_1);
	}

	this.text_2 = new cjs.Text("One older sister", "normal 500 12px 'Inter'");
	this.text_2.lineHeight = 21;
	this.text_2.lineWidth = 91;
	this.text_2.parent = this;
	this.text_2.setTransform(-11.1,114.8);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_2);
	}

	this.text_3 = new cjs.Text("Female", "normal 500 12px 'Inter'");
	this.text_3.lineHeight = 21;
	this.text_3.lineWidth = 47;
	this.text_3.parent = this;
	this.text_3.setTransform(-11.05,92.05);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_3);
	}

	this.text_4 = new cjs.Text("14", "normal 500 12px 'Inter'");
	this.text_4.lineHeight = 21;
	this.text_4.lineWidth = 15;
	this.text_4.parent = this;
	this.text_4.setTransform(-11.1,66.9);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_4);
	}

	this.text_5 = new cjs.Text("Georgia", "normal 500 12px 'Inter'");
	this.text_5.lineHeight = 21;
	this.text_5.lineWidth = 45;
	this.text_5.parent = this;
	this.text_5.setTransform(-11.1,43.45);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_5);
	}

	this.text_6 = new cjs.Text("Name:\nAge:\nGender:\nFamily:\nLook:\nPersonality:", "normal 700 14px 'Inter'");
	this.text_6.textAlign = "right";
	this.text_6.lineHeight = 24;
	this.text_6.lineWidth = 108;
	this.text_6.parent = this;
	this.text_6.setTransform(-26.1037,41.3);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_6);
	}

	this.instance = new lib.Georgia();
	this.instance.setTransform(-103.45,-151.25,0.8131,0.7901);

	this.text_7 = new cjs.Text("The Know It All", "normal 800 28px 'Playfair Display'");
	this.text_7.textAlign = "center";
	this.text_7.lineHeight = 42;
	this.text_7.lineWidth = 210;
	this.text_7.parent = this;
	this.text_7.setTransform(-0.05,-177.15);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text_7);
	}

	this.instance_1 = new lib.CachedBmp_222();
	this.instance_1.setTransform(-153.9,-204.7,0.4686,0.4686);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.text_7},{t:this.instance},{t:this.text_6},{t:this.text_5},{t:this.text_4},{t:this.text_3},{t:this.text_2},{t:this.text_1},{t:this.text}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-153.9,-204.7,307.9,409.6);


(lib.btn_card_1_flip = function(mode,startPosition,loop,reversed) {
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
	this.text = new cjs.Text("The Rebel, Saffron, worked behind the scenes, secretly sabotaging the game to protect her sister, Georgia. She hacked the systems, rerouted power, and left hidden clues—defying the rules in quiet rebellion to help the players survive and escape this nightmare.", "normal 400 17px 'Inter'");
	this.text.lineHeight = 29;
	this.text.lineWidth = 236;
	this.text.parent = this;
	this.text.setTransform(-117,-109.45);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.text_1 = new cjs.Text("The Rebel", "normal 800 28px 'Playfair Display'");
	this.text_1.textAlign = "center";
	this.text_1.lineHeight = 42;
	this.text_1.lineWidth = 217;
	this.text_1.parent = this;
	this.text_1.setTransform(0,-170.2);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text_1);
	}

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("rgba(255,255,255,0)").ss(1,1,0,3).p("A0H8aMAoPAAAQBkAAAABkMAAAA1tQAABkhkAAMgoPAAAQhkAAAAhkMAAAg1tQAAhkBkAAg");
	this.shape.setTransform(0.0061,0.0295,1.0985,1.1213,0,0,180);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#E0E0E0").s().p("A0HcbQhkAAAAhkMAAAg1tQAAhkBkAAMAoPAAAQBkAAAABkMAAAA1tQAABkhkAAg");
	this.shape_1.setTransform(0.0061,0.0295,1.0985,1.1213,0,0,180);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape},{t:this.text_1},{t:this.text}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-153.5,-204.9,307,409.9);


(lib.btn_card_1 = function(mode,startPosition,loop,reversed) {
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
	this.text = new cjs.Text("Rebellious", "normal 500 12px 'Inter'");
	this.text.lineHeight = 21;
	this.text.lineWidth = 60;
	this.text.parent = this;
	this.text.setTransform(-14.5,163.2);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.text_1 = new cjs.Text("Blonde hair & Black eyes", "normal 500 12px 'Inter'");
	this.text_1.lineHeight = 21;
	this.text_1.lineWidth = 141;
	this.text_1.parent = this;
	this.text_1.setTransform(-14.5,138.7);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_1);
	}

	this.text_2 = new cjs.Text("One younger sister", "normal 500 12px 'Inter'");
	this.text_2.lineHeight = 21;
	this.text_2.lineWidth = 113;
	this.text_2.parent = this;
	this.text_2.setTransform(-15.2,114.9);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_2);
	}

	this.text_3 = new cjs.Text("Female", "normal 500 12px 'Inter'");
	this.text_3.lineHeight = 21;
	this.text_3.lineWidth = 52;
	this.text_3.parent = this;
	this.text_3.setTransform(-14.5,91.1);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_3);
	}

	this.text_4 = new cjs.Text("16", "normal 500 12px 'Inter'");
	this.text_4.lineHeight = 21;
	this.text_4.lineWidth = 52;
	this.text_4.parent = this;
	this.text_4.setTransform(-14.5,66.25);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_4);
	}

	this.text_5 = new cjs.Text("Saffron", "normal 500 12px 'Inter'");
	this.text_5.lineHeight = 21;
	this.text_5.lineWidth = 52;
	this.text_5.parent = this;
	this.text_5.setTransform(-14.5,42.1);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_5);
	}

	this.text_6 = new cjs.Text("Name:\nAge:\nGender:\nFamily:\nLook:\nPersonality:", "normal 700 14px 'Inter'");
	this.text_6.textAlign = "right";
	this.text_6.lineHeight = 24;
	this.text_6.lineWidth = 108;
	this.text_6.parent = this;
	this.text_6.setTransform(-28.3,41.4);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_6);
	}

	this.text_7 = new cjs.Text("The Rebel", "normal 800 28px 'Playfair Display'");
	this.text_7.textAlign = "center";
	this.text_7.lineHeight = 42;
	this.text_7.lineWidth = 233;
	this.text_7.parent = this;
	this.text_7.setTransform(-0.95,-176.9);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text_7);
	}

	this.instance = new lib.CachedBmp_221();
	this.instance.setTransform(-109.6,-189.1,0.5,0.5);

	this.instance_1 = new lib.Saffron();
	this.instance_1.setTransform(-104.15,-147,0.8132,0.8102);

	this.instance_2 = new lib.CachedBmp_126();
	this.instance_2.setTransform(-153,-204.45,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1},{t:this.instance},{t:this.text_7},{t:this.text_6},{t:this.text_5},{t:this.text_4},{t:this.text_3},{t:this.text_2},{t:this.text_1},{t:this.text}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-153,-204.4,306,409);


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


(lib.mc_card_11 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {label_card_12:0,flip_start_12:59,flip_end_12:73};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_58 = function() {
		var _this = this;
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_card_12');
	}
	this.frame_72 = function() {
		var _parent = this.parent;
		_parent.mc_card_11.isFlipped_11 = true;
		_parent.mc_card_11.isFlipping_11 = false;
		this.gotoAndStop("label_card_back");
	}
	this.frame_83 = function() {
		var _parent = this.parent;
		_parent.mc_card_11.isFlipped_11 = false;
		_parent.mc_card_11.isFlipping_11 = false;
		this.gotoAndPlay("label_card_12"); // Flip to front side and continue animation
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(58).call(this.frame_58).wait(14).call(this.frame_72).wait(11).call(this.frame_83).wait(1));

	// Layer_1
	this.btn_card_11 = new lib.btn_card_11();
	this.btn_card_11.name = "btn_card_11";
	new cjs.ButtonHelper(this.btn_card_11, 0, 1, 1);

	this.instance = new lib.btn_card_11_flip();
	this.instance.setTransform(0,0,0.0883,1,0,0,68.3548);
	this.instance._off = true;
	new cjs.ButtonHelper(this.instance, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.btn_card_11).to({y:-3},14).to({y:0},15).to({y:3},15).to({y:0},14).wait(1).to({scaleX:0.0907,skewY:68.959},5).to({_off:true},1).wait(14).to({_off:false},0).to({scaleX:1,skewY:0},4).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance).wait(65).to({_off:false},0).to({scaleX:1,skewY:0},4).wait(4).to({scaleX:0.0883,skewY:68.3548},5).to({_off:true},1).wait(5));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-154.4,-252.2,308.9,504.6);


(lib.mc_card_10 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {label_card_11:0,flip_start_11:59,flip_end_11:73};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_58 = function() {
		var _this = this;
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_card_11');
	}
	this.frame_72 = function() {
		var _parent = this.parent;
		_parent.mc_card_10.isFlipped_10 = true;
		_parent.mc_card_10.isFlipping_10 = false;
		this.gotoAndStop("label_card_back");
	}
	this.frame_83 = function() {
		var _parent = this.parent;
		_parent.mc_card_10.isFlipped_10 = false;
		_parent.mc_card_10.isFlipping_10 = false;
		this.gotoAndPlay("label_card_11"); // Flip to front side and continue animation
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(58).call(this.frame_58).wait(14).call(this.frame_72).wait(11).call(this.frame_83).wait(1));

	// Layer_1
	this.btn_card_10 = new lib.btn_card_10();
	this.btn_card_10.name = "btn_card_10";
	new cjs.ButtonHelper(this.btn_card_10, 0, 1, 1);

	this.btn_card_10_flip = new lib.btn_card_10_flip();
	this.btn_card_10_flip.name = "btn_card_10_flip";
	this.btn_card_10_flip.setTransform(0,0,0.0889,1,0,0,68.3502);
	this.btn_card_10_flip._off = true;
	new cjs.ButtonHelper(this.btn_card_10_flip, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.btn_card_10).to({y:3},14).to({y:0},15).to({y:-3},15).to({y:0},14).wait(1).to({scaleX:0.0913,skewY:68.9611},5).to({_off:true},1).wait(14).to({_off:false},0).to({scaleX:1,skewY:0},4).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.btn_card_10_flip).wait(65).to({_off:false},0).to({scaleX:1,skewY:0},4).wait(4).to({scaleX:0.0889,skewY:68.3502},5).to({_off:true},1).wait(5));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-153,-251.7,306,503.5);


(lib.mc_card_9 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {label_card_9:0,flip_start_9:59,flip_end_9:73};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_58 = function() {
		var _this = this;
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_card_9');
		
		
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn_card_9.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('flip_start_9');
		});
	}
	this.frame_72 = function() {
		var _parent = this.parent;
		_parent.mc_card_9.isFlipped_9 = true;
		_parent.mc_card_9.isFlipping_9 = false;
		this.gotoAndStop("label_card_back");
	}
	this.frame_83 = function() {
		var _parent = this.parent;
		_parent.mc_card_9.isFlipped_9 = false;
		_parent.mc_card_9.isFlipping_9 = false;
		this.gotoAndPlay("label_card_9"); // Flip to front side and continue animation
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(58).call(this.frame_58).wait(14).call(this.frame_72).wait(11).call(this.frame_83).wait(1));

	// Layer_1
	this.btn_card_9 = new lib.btn_card_9();
	this.btn_card_9.name = "btn_card_9";
	new cjs.ButtonHelper(this.btn_card_9, 0, 1, 1);

	this.btn_card_flip_9 = new lib.btn_card_flip_9();
	this.btn_card_flip_9.name = "btn_card_flip_9";
	this.btn_card_flip_9.setTransform(0,0,0.0828,1,0,0,66.6795);
	this.btn_card_flip_9._off = true;
	new cjs.ButtonHelper(this.btn_card_flip_9, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.btn_card_9).to({y:3},14).to({y:0},15).to({y:-3},15).to({y:0},14).wait(1).to({scaleX:0.0852,skewY:67.3778},5).to({_off:true},1).wait(14).to({_off:false},0).to({scaleX:1,skewY:0},4).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.btn_card_flip_9).wait(65).to({_off:false},0).to({scaleX:1,skewY:0},4).wait(4).to({scaleX:0.0828,skewY:66.6795},5).to({_off:true},1).wait(5));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-153.5,-250.4,307,501.1);


(lib.mc_card_8 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {label_card_8:0,flip_start_8:59,flip_end_8:73};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_58 = function() {
		var _this = this;
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_card_8');
		
		
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn_card_8.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('flip_start_8');
		});
	}
	this.frame_72 = function() {
		var _parent = this.parent;
		_parent.mc_card_8.isFlipped_8 = true;
		_parent.mc_card_8.isFlipping_8 = false;
		this.gotoAndStop("label_card_back");
	}
	this.frame_83 = function() {
		var _parent = this.parent;
		_parent.mc_card_8.isFlipped_8 = false;
		_parent.mc_card_8.isFlipping_8 = false;
		this.gotoAndPlay("label_card_8"); // Flip to front side and continue animation
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(58).call(this.frame_58).wait(14).call(this.frame_72).wait(11).call(this.frame_83).wait(1));

	// Layer_1
	this.btn_card_8 = new lib.btn_card_8();
	this.btn_card_8.name = "btn_card_8";
	new cjs.ButtonHelper(this.btn_card_8, 0, 1, 1);

	this.btn_card_8_text = new lib.btn_card_8_text();
	this.btn_card_8_text.name = "btn_card_8_text";
	this.btn_card_8_text.setTransform(0,0,0.0823,1,0,0,66.6815);
	this.btn_card_8_text._off = true;
	new cjs.ButtonHelper(this.btn_card_8_text, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.btn_card_8).to({y:-3},14).to({y:0},15).to({y:3},15).to({y:0},14).wait(1).to({scaleX:0.0847,skewY:67.3762},5).to({_off:true},1).wait(14).to({_off:false},0).to({scaleX:1,skewY:0},4).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.btn_card_8_text).wait(65).to({_off:false},0).to({scaleX:1,skewY:0},4).wait(4).to({scaleX:0.0823,skewY:66.6815},5).to({_off:true},1).wait(5));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-154.4,-251,308.9,502.1);


(lib.mc_card_7 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {label_card_7:0,flip_start_7:59,flip_end_7:73};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_58 = function() {
		var _this = this;
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_card_7');
		
		
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn_card_7.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('nowz');
		});
	}
	this.frame_72 = function() {
		var _parent = this.parent;
		_parent.mc_card_7.isFlipped_7 = true;
		_parent.mc_card_7.isFlipping_7 = false;
		this.gotoAndStop("label_card_back");
	}
	this.frame_83 = function() {
		var _parent = this.parent;
		_parent.mc_card_7.isFlipped_7 = false;
		_parent.mc_card_7.isFlipping_7 = false;
		this.gotoAndPlay("label_card_7"); // Flip to front side and continue animation
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(58).call(this.frame_58).wait(14).call(this.frame_72).wait(11).call(this.frame_83).wait(1));

	// Layer_1
	this.btn_card_7 = new lib.btn_card_7();
	this.btn_card_7.name = "btn_card_7";
	new cjs.ButtonHelper(this.btn_card_7, 0, 1, 1);

	this.instance = new lib.btn_card_7_text();
	this.instance.setTransform(0,0,0.084,1,0,0,67.0336);
	this.instance._off = true;
	new cjs.ButtonHelper(this.instance, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.btn_card_7).to({y:6},14).to({y:0},15).to({y:-6},15).to({y:0},14).wait(1).to({scaleX:0.0852,skewY:67.3793},5).to({_off:true},1).wait(14).to({_off:false},0).to({scaleX:1,skewY:0},4).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance).wait(65).to({_off:false},0).to({scaleX:1,skewY:0},4).wait(4).to({scaleX:0.084,skewY:67.0336},5).to({_off:true},1).wait(5));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-153,-250.4,306,501.1);


(lib.mc_card_6 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {label_card_6:0,flip_start_6:59,flip_end_6:73};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_58 = function() {
		var _this = this;
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_card_6');
	}
	this.frame_72 = function() {
		var _parent = this.parent;
		
		if (_parent && _parent.mc_card_6) {
		    _parent.mc_card_6.isFlipped_6 = true;
		    _parent.mc_card_6.isFlipping_6 = false;
		}
		
		// Stop on the back side
		this.gotoAndStop("label_card_back");
	}
	this.frame_83 = function() {
		var _parent = this.parent;
		
		if (_parent && _parent.mc_card_6) {
		    _parent.mc_card_6.isFlipped_6 = true;
		    _parent.mc_card_6.isFlipping_6 = false;
		}
		
		// Stop on the back side
		this.gotoAndPlay("label_card_6");
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(58).call(this.frame_58).wait(14).call(this.frame_72).wait(11).call(this.frame_83).wait(1));

	// Layer_1
	this.btn_card_6 = new lib.btn_card_6();
	this.btn_card_6.name = "btn_card_6";
	new cjs.ButtonHelper(this.btn_card_6, 0, 1, 1);

	this.btn_card_flip_6 = new lib.btn_card_6_flip();
	this.btn_card_flip_6.name = "btn_card_flip_6";
	this.btn_card_flip_6.setTransform(0,0,0.0865,1,0,0,67.7123);
	this.btn_card_flip_6._off = true;
	new cjs.ButtonHelper(this.btn_card_flip_6, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.btn_card_6).to({y:3},14).to({y:0},15).to({y:-3},15).to({y:0},14).wait(1).to({scaleX:0.0852,skewY:67.3778},5).to({_off:true},1).wait(14).to({_off:false},0).to({scaleX:1,skewY:0},4).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.btn_card_flip_6).wait(65).to({_off:false},0).to({scaleX:1,skewY:0},4).wait(4).to({scaleX:0.0865,skewY:67.7123},5).to({_off:true},1).wait(5));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-153.5,-250.4,307,501.1);


(lib.mc_card_5 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {label_card_5:0,flip_start_55:59,flip_end_55:73};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_58 = function() {
		var _this = this;
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_card_5');
	}
	this.frame_72 = function() {
		var _parent = this.parent;
		_parent.mc_card_5.isFlipped_5 = true;
		_parent.mc_card_5.isFlipping_5 = false;
		this.stop();
	}
	this.frame_83 = function() {
		var _parent = this.parent;
		_parent.mc_card_5.isFlipped_5 = false;
		_parent.mc_card_5.isFlipping_5 = false;
		this.gotoAndPlay("label_card_5"); // Flip to front side and continue animation
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(58).call(this.frame_58).wait(14).call(this.frame_72).wait(11).call(this.frame_83).wait(1));

	// Layer_1
	this.btn_card_5 = new lib.btn_card_5();
	this.btn_card_5.name = "btn_card_5";
	new cjs.ButtonHelper(this.btn_card_5, 0, 1, 1);

	this.btn_card_5_flip = new lib.btn_card_5_flip();
	this.btn_card_5_flip.name = "btn_card_5_flip";
	this.btn_card_5_flip.setTransform(0,0,0.0922,1,0,0,69.3197);
	this.btn_card_5_flip._off = true;
	new cjs.ButtonHelper(this.btn_card_5_flip, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.btn_card_5).to({y:-3},14).to({y:0},15).to({y:3},15).to({y:0},14).wait(1).to({scaleX:0.0907,skewY:68.959},5).to({_off:true},1).wait(14).to({_off:false},0).to({scaleX:1,skewY:0},4).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.btn_card_5_flip).wait(65).to({_off:false},0).to({scaleX:1,skewY:0},4).wait(4).to({scaleX:0.0922,skewY:69.3197},5).to({_off:true},1).wait(5));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-154.4,-252.2,308.9,504.6);


(lib.mc_card_4 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {label_card_4:0,flip_start_4:59,flip_end_4:73};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_58 = function() {
		var _this = this;
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_card_4');
	}
	this.frame_72 = function() {
		var _parent = this.parent;
		_parent.mc_card_4.isFlipped_4 = true;
		_parent.mc_card_4.isFlipping_4 = false;
		this.stop();
	}
	this.frame_83 = function() {
		var _parent = this.parent;
		_parent.mc_card_4.isFlipped_4 = false;
		_parent.mc_card_4.isFlipping_4 = false;
		this.gotoAndPlay("label_card_4"); // Flip to front side and continue animation
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(58).call(this.frame_58).wait(14).call(this.frame_72).wait(11).call(this.frame_83).wait(1));

	// Layer_1
	this.btn_card_4 = new lib.btn_card_4();
	this.btn_card_4.name = "btn_card_4";
	new cjs.ButtonHelper(this.btn_card_4, 0, 1, 1);

	this.btn_card_4_flip = new lib.btn_card_4_flip();
	this.btn_card_4_flip.name = "btn_card_4_flip";
	this.btn_card_4_flip.setTransform(0,0,0.104,1,0,0,71.6209);
	this.btn_card_4_flip._off = true;
	new cjs.ButtonHelper(this.btn_card_4_flip, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.btn_card_4).to({y:3},14).to({y:0},15).to({y:-3},15).to({y:0},14).wait(1).to({scaleX:0.0975,skewY:70.3426},5).to({_off:true},1).wait(14).to({_off:false},0).to({scaleX:1,skewY:0},4).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.btn_card_4_flip).wait(65).to({_off:false},0).to({scaleX:1,skewY:0},4).wait(4).to({scaleX:0.104,skewY:71.6209},5).to({_off:true},1).wait(5));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-153.5,-252.8,307,505.70000000000005);


(lib.mc_card_3 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {label_card_3:0,flip_start_3:59,flip_end_3:74};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_58 = function() {
		var _this = this;
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_card_3');
	}
	this.frame_73 = function() {
		var _parent = this.parent;
		_parent.mc_card_3.isFlipped_3 = true;
		_parent.mc_card_3.isFlipping_3 = false;
		this.gotoAndStop("label_card_back");
	}
	this.frame_84 = function() {
		var _parent = this.parent;
		_parent.mc_card_3.isFlipped_3 = false;
		_parent.mc_card_3.isFlipping_3 = false;
		this.gotoAndPlay("label_card_3"); // Flip to front side and continue animation
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(58).call(this.frame_58).wait(15).call(this.frame_73).wait(11).call(this.frame_84).wait(1));

	// Layer_1
	this.instance = new lib.btn_card_3();
	new cjs.ButtonHelper(this.instance, 0, 1, 1);

	this.btn_card_flip_3 = new lib.btn_card_3();
	this.btn_card_flip_3.name = "btn_card_flip_3";
	this.btn_card_flip_3._off = true;
	new cjs.ButtonHelper(this.btn_card_flip_3, 0, 1, 1);

	this.btn_card_flip_3_1 = new lib.btn_card_flip_3();
	this.btn_card_flip_3_1.name = "btn_card_flip_3_1";
	this.btn_card_flip_3_1.setTransform(0,0,0.0932,1,0,0,69.3956);
	this.btn_card_flip_3_1._off = true;
	new cjs.ButtonHelper(this.btn_card_flip_3_1, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({y:3},14).to({y:0},15).to({y:-3},15).to({y:0},14).to({_off:true},1).wait(26));
	this.timeline.addTween(cjs.Tween.get(this.btn_card_flip_3).wait(59).to({_off:false},0).to({scaleX:0.0913,skewY:68.9611},5).to({_off:true},1).wait(15).to({_off:false},0).to({scaleX:1,skewY:0},4).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.btn_card_flip_3_1).wait(65).to({_off:false},0).to({scaleX:1,skewY:0},4).wait(5).to({scaleX:0.0932,skewY:69.3956},5).to({_off:true},1).wait(5));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-153.5,-251.7,307,503.5);


(lib.mc_card_2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {label_card_2:0,flip_start_2:59,flip_end_2:74,flip_end_done_2:84};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_58 = function() {
		var _this = this;
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_card_2');
	}
	this.frame_73 = function() {
		var _parent = this.parent;
		_parent.mc_card_2.isFlipped_2 = true;
		_parent.mc_card_2.isFlipping_2 = false;
		this.gotoAndStop("label_card_back");
	}
	this.frame_84 = function() {
		var _parent = this.parent;
		_parent.mc_card_2.isFlipped_2 = false;
		_parent.mc_card_2.isFlipping_2 = false;
		this.gotoAndPlay("label_card_2"); // Flip to front side and continue animation
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(58).call(this.frame_58).wait(15).call(this.frame_73).wait(11).call(this.frame_84).wait(1));

	// Layer_1
	this.instance = new lib.btn_card_2();
	new cjs.ButtonHelper(this.instance, 0, 1, 1);

	this.btn_card_2 = new lib.btn_card_2();
	this.btn_card_2.name = "btn_card_2";
	this.btn_card_2.setTransform(0,14,0.097,1.0671,0,0,70.3825);
	this.btn_card_2._off = true;
	new cjs.ButtonHelper(this.btn_card_2, 0, 1, 1);

	this.btn_card_2_flip = new lib.btn_card_2_flip();
	this.btn_card_2_flip.name = "btn_card_2_flip";
	this.btn_card_2_flip.setTransform(0,0,0.0962,1,0,0,70.1536);
	this.btn_card_2_flip._off = true;
	new cjs.ButtonHelper(this.btn_card_2_flip, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({y:-3},14).to({y:0},15).to({y:3},15).to({y:0},14).wait(1).to({_off:true,scaleX:0.097,scaleY:1.0671,skewY:70.3825,y:14},5).wait(21));
	this.timeline.addTween(cjs.Tween.get(this.btn_card_2).wait(59).to({_off:false},5).to({_off:true},1).wait(15).to({_off:false},0).to({scaleX:1,scaleY:1,skewY:0,y:0},4).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.btn_card_2_flip).wait(65).to({_off:false},0).to({scaleX:1,skewY:0},4).wait(5).to({scaleX:0.0962,skewY:70.1536},5).to({_off:true},1).wait(5));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-153.9,-253.1,308.4,522.1);


(lib.mc_card_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {label_card_1:0,flip_start:59,flip_end:73,flip_end_done:83};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_58 = function() {
		var _this = this;
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_card_1');
	}
	this.frame_69 = function() {
		var _parent = this.parent;
		_parent.mc_card_1.isFlipped = true;
		_parent.mc_card_1.isFlipping = false;
		this.gotoAndStop("label_card_back");
	}
	this.frame_83 = function() {
		var _parent = this.parent;
		_parent.mc_card_1.isFlipped = false;
		_parent.mc_card_1.isFlipping = false;
		this.gotoAndPlay("label_card_1"); // Flip to front side and continue animation
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(58).call(this.frame_58).wait(11).call(this.frame_69).wait(14).call(this.frame_83).wait(1));

	// Layer_1
	this.btn_card_1 = new lib.btn_card_1();
	this.btn_card_1.name = "btn_card_1";
	new cjs.ButtonHelper(this.btn_card_1, 0, 1, 1);

	this.btn_card_1_flip = new lib.btn_card_1_flip();
	this.btn_card_1_flip.name = "btn_card_1_flip";
	this.btn_card_1_flip.setTransform(0,0,0.0953,1,0,0,69.8789);
	this.btn_card_1_flip._off = true;
	new cjs.ButtonHelper(this.btn_card_1_flip, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.btn_card_1).to({y:3},14).to({y:0},15).to({y:-3},15).to({y:0},14).wait(1).to({scaleX:0.0974,skewY:70.345},5).to({_off:true},1).wait(14).to({_off:false},0).to({scaleX:1,skewY:0},4).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.btn_card_1_flip).wait(65).to({_off:false},0).to({scaleX:1,skewY:0},4).wait(4).to({scaleX:0.0953,skewY:69.8789},5).to({_off:true},1).wait(5));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-153.5,-252.8,307,505.70000000000005);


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

	this.instance = new lib.CachedBmp_133();
	this.instance.setTransform(-104.25,24.05,0.5,0.5);

	this.instance_1 = new lib.CachedBmp_132();
	this.instance_1.setTransform(-108.5,-38,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape},{t:this.btn_home}]}).to({state:[{t:this.instance_1},{t:this.instance},{t:this.btn_home}]},1).to({state:[{t:this.shape_1},{t:this.shape},{t:this.btn_home}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-133.4,-51.7,266.9,104.4);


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
(lib.CharactersPage = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {label_4_card:284,label_next_3:274,label_3_card:210,label_next_2:199,label_2_card:130,label_next:119,label_card:55,label_start:44};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	this.actionFrames = [34,39,54,55,100,129,130,131,170,182,210,211,212,249,257,284,285,324,329,334];
	// timeline functions:
	this.frame_34 = function() {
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
		        soundLinkage: "song_1",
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
	this.frame_54 = function() {
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn_next_more.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_next');
		});
	}
	this.frame_55 = function() {
		var _this = this;
		
		// Initialize flip state
		_this.mc_card_3.isFlipped_3 = false;
		_this.mc_card_3.isFlipping_3 = false;
		
		// On click: handle flip
		_this.mc_card_3.on("click", function () {
		    if (_this.mc_card_3.isFlipping_3) return; // Prevent flipping mid-animation
		
		    _this.mc_card_3.isFlipping_3 = true; // Lock until animation finishes
		
		    if (!_this.mc_card_3.isFlipped_3) {
		        _this.mc_card_3.gotoAndPlay("flip_start_3");
		    } else {
		        _this.mc_card_3.gotoAndPlay("flip_end_3");
		    }
		});
		var _this = this;
		
		// Initialize flip state
		_this.mc_card_2.isFlipped_2 = false;
		_this.mc_card_2.isFlipping_2 = false;
		
		// On click: handle flip
		_this.mc_card_2.on("click", function () {
		    if (_this.mc_card_2.isFlipping_2) return; // Prevent flipping mid-animation
		
		    _this.mc_card_2.isFlipping_2 = true; // Lock until animation finishes
		
		    if (!_this.mc_card_2.isFlipped_2) {
		        _this.mc_card_2.gotoAndPlay("flip_start_2");
		    } else {
		        _this.mc_card_2.gotoAndPlay("flip_end_2");
		    }
		});
		var _this = this;
		
		// Initialize flip state
		_this.mc_card_1.isFlipped = false;
		_this.mc_card_1.isFlipping = false;
		
		// On click: handle flip
		_this.mc_card_1.on("click", function () {
		    if (_this.mc_card_1.isFlipping) return; // Prevent flipping mid-animation
		
		    _this.mc_card_1.isFlipping = true; // Lock until animation finishes
		
		    if (!_this.mc_card_1.isFlipped) {
		        _this.mc_card_1.gotoAndPlay("flip_start");
		    } else {
		        _this.mc_card_1.gotoAndPlay("flip_end");
		    }
		});
	}
	this.frame_100 = function() {
		var _this = this;
		/*
		Stop a Movie Clip/Video
		Stops the specified movie clip or video.
		*/
		_this.stop();
	}
	this.frame_129 = function() {
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn_next_more_1.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_next_2');
		});
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn_prev_less_1.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_start');
		});
	}
	this.frame_130 = function() {
		var _this = this;
		
		// Initialize flip state
		_this.mc_card_6.isFlipped_6 = false;
		_this.mc_card_6.isFlipping_6 = false;
		
		// Handle flip on click
		_this.mc_card_6.on("click", function () {
		    if (_this.mc_card_6.isFlipping_6) return; // prevent multiple clicks mid-flip
		
		    _this.mc_card_6.isFlipping_6 = true;
		
		    if (!_this.mc_card_6.isFlipped_6) {
		        _this.mc_card_6.gotoAndPlay("flip_start_6"); // front → back
		    } else {
		        _this.mc_card_6.gotoAndPlay("flip_end_6"); // back → front
		    }
		});
		var _this = this;
		
		// Initialize flip state
		_this.mc_card_4.isFlipped_4 = false;
		_this.mc_card_4.isFlipping_4 = false;
		
		// Handle flip on click
		_this.mc_card_4.on("click", function () {
		    if (_this.mc_card_4.isFlipping_4) return; // prevent multiple clicks mid-flip
		
		    _this.mc_card_4.isFlipping_4 = true;
		
		    if (!_this.mc_card_4.isFlipped_4) {
		        _this.mc_card_4.gotoAndPlay("flip_start_4"); // front → back
		    } else {
		        _this.mc_card_4.gotoAndPlay("flip_end_4"); // back → front
		    }
		});
	}
	this.frame_131 = function() {
		var _this = this;
		
		// Initialize flip state
		_this.mc_card_5.isFlipped_5 = false;
		_this.mc_card_5.isFlipping_5 = false;
		
		// On click: handle flip
		_this.mc_card_5.on("click", function () {
		    if (_this.mc_card_5.isFlipping_5) return; // Prevent flipping mid-animation
		
		    _this.mc_card_5.isFlipping_5 = true; // Lock until animation finishes
		
		    if (!_this.mc_card_5.isFlipped_5) {
		        _this.mc_card_5.gotoAndPlay("flip_start_55");
		    } else {
		        _this.mc_card_5.gotoAndPlay("flip_end_55");
		    }
		});
	}
	this.frame_170 = function() {
		var _this = this;
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_2_card');
	}
	this.frame_182 = function() {
		var _this = this;
		/*
		Stop a Movie Clip/Video
		Stops the specified movie clip or video.
		*/
		_this.stop();
	}
	this.frame_210 = function() {
		var _this = this;
		
		// Initialize flip state
		_this.mc_card_7.isFlipped_7 = false;
		_this.mc_card_7.isFlipping_7 = false;
		
		// On click: handle flip
		_this.mc_card_7.on("click", function () {
		    if (_this.mc_card_7.isFlipping_7) return; // Prevent flipping mid-animation
		
		    _this.mc_card_7.isFlipping_7 = true; // Lock until animation finishes
		
		    if (!_this.mc_card_7.isFlipped_7) {
		        _this.mc_card_7.gotoAndPlay("flip_start_7");
		    } else {
		        _this.mc_card_7.gotoAndPlay("flip_end_7");
		    }
		});
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn_next_more_2.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_next_3');
		});
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn_prev_less_2.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_next');
		});
	}
	this.frame_211 = function() {
		var _this = this;
		
		// Initialize flip state
		_this.mc_card_8.isFlipped_8 = false;
		_this.mc_card_8.isFlipping_8 = false;
		
		// On click: handle flip
		_this.mc_card_8.on("click", function () {
		    if (_this.mc_card_8.isFlipping_8) return; // Prevent flipping mid-animation
		
		    _this.mc_card_8.isFlipping_8 = true; // Lock until animation finishes
		
		    if (!_this.mc_card_8.isFlipped_8) {
		        _this.mc_card_8.gotoAndPlay("flip_start_8");
		    } else {
		        _this.mc_card_8.gotoAndPlay("flip_end_8");
		    }
		});
	}
	this.frame_212 = function() {
		var _this = this;
		
		// Initialize flip state
		_this.mc_card_9.isFlipped_9 = false;
		_this.mc_card_9.isFlipping_9 = false;
		
		// On click: handle flip
		_this.mc_card_9.on("click", function () {
		    if (_this.mc_card_9.isFlipping_9) return; // Prevent flipping mid-animation
		
		    _this.mc_card_9.isFlipping_9 = true; // Lock until animation finishes
		
		    if (!_this.mc_card_9.isFlipped_9) {
		        _this.mc_card_9.gotoAndPlay("flip_start_9");
		    } else {
		        _this.mc_card_9.gotoAndPlay("flip_end_9");
		    }
		});
	}
	this.frame_249 = function() {
		var _this = this;
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_3_card');
	}
	this.frame_257 = function() {
		var _this = this;
		/*
		Stop a Movie Clip/Video
		Stops the specified movie clip or video.
		*/
		_this.stop();
	}
	this.frame_284 = function() {
		var _this = this;
		
		// Initialize flip state
		_this.mc_card_10.isFlipped_10 = false;
		_this.mc_card_10.isFlipping_10 = false;
		
		// On click: handle flip
		_this.mc_card_10.on("click", function () {
		    if (_this.mc_card_10.isFlipping_10) return; // Prevent flipping mid-animation
		
		    _this.mc_card_10.isFlipping_10 = true; // Lock until animation finishes
		
		    if (!_this.mc_card_10.isFlipped_10) {
		        _this.mc_card_10.gotoAndPlay("flip_start_11");
		    } else {
		        _this.mc_card_10.gotoAndPlay("flip_end_11");
		    }
		});
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn_prev_less_3.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_next_2');
		});
	}
	this.frame_285 = function() {
		var _this = this;
		
		// Initialize flip state
		_this.mc_card_11.isFlipped_11 = false;
		_this.mc_card_11.isFlipping_11 = false;
		
		// On click: handle flip
		_this.mc_card_11.on("click", function () {
		    if (_this.mc_card_11.isFlipping_11) return; // Prevent flipping mid-animation
		
		    _this.mc_card_11.isFlipping_11 = true; // Lock until animation finishes
		
		    if (!_this.mc_card_11.isFlipped_11) {
		        _this.mc_card_11.gotoAndPlay("flip_start_12");
		    } else {
		        _this.mc_card_11.gotoAndPlay("flip_end_12");
		    }
		});
	}
	this.frame_324 = function() {
		var _this = this;
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_4_card');
	}
	this.frame_329 = function() {
		var _this = this;
		/*
		Stop a Movie Clip/Video
		Stops the specified movie clip or video.
		*/
		_this.stop();
	}
	this.frame_334 = function() {
		var _this = this;
		/*
		Stop a Movie Clip/Video
		Stops the specified movie clip or video.
		*/
		_this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(34).call(this.frame_34).wait(5).call(this.frame_39).wait(15).call(this.frame_54).wait(1).call(this.frame_55).wait(45).call(this.frame_100).wait(29).call(this.frame_129).wait(1).call(this.frame_130).wait(1).call(this.frame_131).wait(39).call(this.frame_170).wait(12).call(this.frame_182).wait(28).call(this.frame_210).wait(1).call(this.frame_211).wait(1).call(this.frame_212).wait(37).call(this.frame_249).wait(8).call(this.frame_257).wait(27).call(this.frame_284).wait(1).call(this.frame_285).wait(39).call(this.frame_324).wait(5).call(this.frame_329).wait(5).call(this.frame_334).wait(214));

	// btn_nav_1
	this.mc_nav = new lib.mc_nav();
	this.mc_nav.name = "mc_nav";
	this.mc_nav.setTransform(56,53);
	this.mc_nav.alpha = 0;
	this.mc_nav._off = true;

	this.timeline.addTween(cjs.Tween.get(this.mc_nav).wait(24).to({_off:false},0).to({alpha:1},15).to({_off:true},295).wait(214));

	// btn_card_11
	this.mc_card_11 = new lib.mc_card_11();
	this.mc_card_11.name = "mc_card_11";
	this.mc_card_11.setTransform(511.5,384.3);
	this.mc_card_11._off = true;

	this.timeline.addTween(cjs.Tween.get(this.mc_card_11).wait(284).to({_off:false},0).wait(1).to({_off:true},44).wait(219));

	// btn_card_10
	this.mc_card_10 = new lib.mc_card_10();
	this.mc_card_10.name = "mc_card_10";
	this.mc_card_10.setTransform(183.15,384);
	this.mc_card_10._off = true;

	this.timeline.addTween(cjs.Tween.get(this.mc_card_10).wait(284).to({_off:false},0).to({_off:true},45).wait(219));

	// prev
	this.instance = new lib.prev("synched",0);
	this.instance.setTransform(407.4,34.3);
	this.instance.alpha = 0;
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(274).to({_off:false},0).to({alpha:1},10).to({_off:true},45).wait(219));

	// btn_prev
	this.btn_prev_less_3 = new lib.btn_prev_less_1();
	this.btn_prev_less_3.name = "btn_prev_less_3";
	this.btn_prev_less_3.setTransform(519.35,60,1,1,0,0,0,0,0.2);
	this.btn_prev_less_3.alpha = 0;
	this.btn_prev_less_3._off = true;
	new cjs.ButtonHelper(this.btn_prev_less_3, 0, 1, 2);

	this.timeline.addTween(cjs.Tween.get(this.btn_prev_less_3).wait(274).to({_off:false},0).to({alpha:1},10).to({_off:true},45).wait(219));

	// btn_card_9
	this.mc_card_9 = new lib.mc_card_9();
	this.mc_card_9.name = "mc_card_9";
	this.mc_card_9.setTransform(841.85,384);
	this.mc_card_9._off = true;

	this.timeline.addTween(cjs.Tween.get(this.mc_card_9).wait(210).to({_off:false},0).wait(2).to({_off:true},42).wait(294));

	// btn_card_8
	this.mc_card_8 = new lib.mc_card_8();
	this.mc_card_8.name = "mc_card_8";
	this.mc_card_8.setTransform(511.5,384.3);
	this.mc_card_8._off = true;

	this.timeline.addTween(cjs.Tween.get(this.mc_card_8).wait(210).to({_off:false},0).wait(1).to({_off:true},43).wait(294));

	// btn_card_7
	this.mc_card_7 = new lib.mc_card_7();
	this.mc_card_7.name = "mc_card_7";
	this.mc_card_7.setTransform(183.15,384);
	this.mc_card_7._off = true;

	this.timeline.addTween(cjs.Tween.get(this.mc_card_7).wait(210).to({_off:false},0).to({_off:true},44).wait(294));

	// btn_next
	this.btn_next_more_2 = new lib.btn_next_more_1();
	this.btn_next_more_2.name = "btn_next_more_2";
	this.btn_next_more_2.setTransform(510.7,729.2,1,1,0,0,0,0,0.2);
	this.btn_next_more_2.alpha = 0;
	this.btn_next_more_2._off = true;
	new cjs.ButtonHelper(this.btn_next_more_2, 0, 1, 2);

	this.timeline.addTween(cjs.Tween.get(this.btn_next_more_2).wait(199).to({_off:false},0).to({alpha:1},11).to({_off:true},44).wait(294));

	// next
	this.instance_1 = new lib.next("synched",0);
	this.instance_1.setTransform(394.6,704.95);
	this.instance_1.alpha = 0;
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(199).to({_off:false},0).to({alpha:1},11).to({_off:true},44).wait(294));

	// prev
	this.instance_2 = new lib.prev("synched",0);
	this.instance_2.setTransform(407.4,34.3);
	this.instance_2.alpha = 0;
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(199).to({_off:false},0).to({alpha:1},11).to({_off:true},44).wait(294));

	// btn_prev
	this.btn_prev_less_2 = new lib.btn_prev_less_1();
	this.btn_prev_less_2.name = "btn_prev_less_2";
	this.btn_prev_less_2.setTransform(519.35,60,1,1,0,0,0,0,0.2);
	this.btn_prev_less_2.alpha = 0;
	this.btn_prev_less_2._off = true;
	new cjs.ButtonHelper(this.btn_prev_less_2, 0, 1, 2);

	this.timeline.addTween(cjs.Tween.get(this.btn_prev_less_2).wait(199).to({_off:false},0).to({alpha:1},11).to({_off:true},44).wait(294));

	// btn_card_6
	this.mc_card_6 = new lib.mc_card_6();
	this.mc_card_6.name = "mc_card_6";
	this.mc_card_6.setTransform(841.85,384);
	this.mc_card_6._off = true;

	this.timeline.addTween(cjs.Tween.get(this.mc_card_6).wait(130).to({_off:false},0).wait(2).to({_off:true},47).wait(369));

	// btn_card_5
	this.mc_card_5 = new lib.mc_card_5();
	this.mc_card_5.name = "mc_card_5";
	this.mc_card_5.setTransform(511.5,384.3);
	this.mc_card_5._off = true;

	this.timeline.addTween(cjs.Tween.get(this.mc_card_5).wait(130).to({_off:false},0).wait(1).to({_off:true},48).wait(369));

	// btn_card_4
	this.mc_card_4 = new lib.mc_card_4();
	this.mc_card_4.name = "mc_card_4";
	this.mc_card_4.setTransform(183.15,384);
	this.mc_card_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.mc_card_4).wait(130).to({_off:false},0).to({_off:true},49).wait(369));

	// btn_next
	this.btn_next_more_1 = new lib.btn_next_more_1();
	this.btn_next_more_1.name = "btn_next_more_1";
	this.btn_next_more_1.setTransform(510.7,729.2,1,1,0,0,0,0,0.2);
	this.btn_next_more_1.alpha = 0;
	this.btn_next_more_1._off = true;
	new cjs.ButtonHelper(this.btn_next_more_1, 0, 1, 2);

	this.timeline.addTween(cjs.Tween.get(this.btn_next_more_1).wait(119).to({_off:false},0).to({alpha:1},10).to({_off:true},50).wait(369));

	// next
	this.instance_3 = new lib.next("synched",0);
	this.instance_3.setTransform(394.6,704.95);
	this.instance_3.alpha = 0;
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(119).to({_off:false},0).to({alpha:1},10).to({_off:true},50).wait(369));

	// prev
	this.instance_4 = new lib.prev("synched",0);
	this.instance_4.setTransform(407.4,34.3);
	this.instance_4.alpha = 0;
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(119).to({_off:false},0).to({alpha:1},10).to({_off:true},50).wait(369));

	// btn_prev
	this.btn_prev_less_1 = new lib.btn_prev_less_1();
	this.btn_prev_less_1.name = "btn_prev_less_1";
	this.btn_prev_less_1.setTransform(519.35,60,1,1,0,0,0,0,0.2);
	this.btn_prev_less_1.alpha = 0;
	this.btn_prev_less_1._off = true;
	new cjs.ButtonHelper(this.btn_prev_less_1, 0, 1, 2);

	this.timeline.addTween(cjs.Tween.get(this.btn_prev_less_1).wait(119).to({_off:false},0).to({alpha:1},10).to({_off:true},50).wait(369));

	// btn_card_3
	this.mc_card_3 = new lib.mc_card_3();
	this.mc_card_3.name = "mc_card_3";
	this.mc_card_3.setTransform(841.85,384);
	this.mc_card_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.mc_card_3).wait(55).to({_off:false},0).to({_off:true},49).wait(444));

	// btn_card_2
	this.mc_card_2 = new lib.mc_card_2();
	this.mc_card_2.name = "mc_card_2";
	this.mc_card_2.setTransform(511.5,384);
	this.mc_card_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.mc_card_2).wait(55).to({_off:false},0).to({_off:true},49).wait(444));

	// btn_card_1
	this.mc_card_1 = new lib.mc_card_1();
	this.mc_card_1.name = "mc_card_1";
	this.mc_card_1.setTransform(183.15,384);
	this.mc_card_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.mc_card_1).wait(55).to({_off:false},0).to({_off:true},49).wait(444));

	// next
	this.instance_5 = new lib.next("synched",0);
	this.instance_5.setTransform(394.6,704.95);
	this.instance_5.alpha = 0;
	this.instance_5._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(44).to({_off:false},0).to({alpha:1},10).to({_off:true},50).wait(444));

	// btn_next
	this.btn_next_more = new lib.btn_next_more_1();
	this.btn_next_more.name = "btn_next_more";
	this.btn_next_more.setTransform(510.7,729.2,1,1,0,0,0,0,0.2);
	this.btn_next_more.alpha = 0;
	this.btn_next_more._off = true;
	new cjs.ButtonHelper(this.btn_next_more, 0, 1, 2);

	this.timeline.addTween(cjs.Tween.get(this.btn_next_more).wait(44).to({_off:false},0).to({alpha:1},10).to({_off:true},50).wait(444));

	// arrow
	this.text = new cjs.Text("Click a card to see what happens!", "normal 700 12px 'Inter'", "#FFFFFF");
	this.text.lineHeight = 21;
	this.text.lineWidth = 72;
	this.text.parent = this;
	this.text.setTransform(72.45,649.3);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.text_1 = new cjs.Text("Tips", "normal 700 12px 'Inter'");
	this.text_1.textAlign = "center";
	this.text_1.lineHeight = 21;
	this.text_1.lineWidth = 38;
	this.text_1.parent = this;
	this.text_1.setTransform(104.85,621.65);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_1);
	}

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#FFFFFF").ss(1,1,1).p("AmpihINTAAQA+AAAsAsQAsAsAAA+IAAAXQAAA+gsAsQgsAsg+AAItTAAQg+AAgsgsQgsgsAAg+IAAgXQAAg+AsgsQAsgsA+AAg");
	this.shape.setTransform(105.825,627.91,0.475,0.6634);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AmpCiQg+AAgsgsQgsgsAAg+IAAgXQAAg+AsgsQAsgsA+AAINTAAQA+AAAsAsQAsAsAAA+IAAAXQAAA+gsAsQgsAsg+AAg");
	this.shape_1.setTransform(105.825,627.91,0.475,0.6634);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#FFFFFF").ss(1,1,1).p("Alin4ILFAAQCWAAAACWIAALFQAACWiWAAIrFAAQiWAAAAiWIAArFQAAiWCWAAg");
	this.shape_2.setTransform(106.55,676.65);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("rgba(153,153,153,0)").s().p("AliH5QiWAAAAiWIAArFQAAiWCWAAILFAAQCWAAAACWIAALFQAACWiWAAg");
	this.shape_3.setTransform(106.55,676.65);

	this.instance_6 = new lib.arrow();
	this.instance_6.setTransform(239.2,659.3,0.4319,0.5095,0,90,-90);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_6},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape},{t:this.text_1},{t:this.text}]},55).to({state:[]},49).wait(444));

	// mask_1 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	var mask_graphics_0 = new cjs.Graphics().p("A2/DeIAAm7MAt+AAAIAAG7g");
	var mask_graphics_44 = new cjs.Graphics().p("A2/DeIAAm7MAt+AAAIAAG7g");
	var mask_graphics_149 = new cjs.Graphics().p("A2/DeIAAm7MAt+AAAIAAG7g");
	var mask_graphics_189 = new cjs.Graphics().p("A2/DeIAAm7MAt+AAAIAAG7g");
	var mask_graphics_204 = new cjs.Graphics().p("A2/DeIAAm7MAt+AAAIAAG7g");

	this.timeline.addTween(cjs.Tween.get(mask).to({graphics:mask_graphics_0,x:845.85,y:57.075}).wait(44).to({graphics:mask_graphics_44,x:845.85,y:57.075}).wait(105).to({graphics:mask_graphics_149,x:845.85,y:57.075}).wait(40).to({graphics:mask_graphics_189,x:845.85,y:57.075}).wait(15).to({graphics:mask_graphics_204,x:845.85,y:57.075}).wait(195).to({graphics:null,x:0,y:0}).wait(149));

	// others
	this.instance_7 = new lib.Tween9("synched",0);
	this.instance_7.setTransform(845.85,96.05);

	var maskedShapeInstanceList = [this.instance_7];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_7).to({y:57.05},19).wait(82).to({y:96.05},0).to({y:57.05},15).wait(67).to({y:96.05},0).to({y:57.05},15).wait(60).to({y:96.05},0).to({y:57.05},15).to({_off:true},126).wait(149));

	// btn_sound
	this.player0 = new lib.AudioPlayer();
	this.player0.name = "player0";
	this.player0.setTransform(965.5,721.4);
	this.player0._off = true;

	this.timeline.addTween(cjs.Tween.get(this.player0).wait(19).to({_off:false},0).wait(15).to({_off:true},365).wait(149));

	// Background
	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f().s("rgba(255,255,255,0)").ss(1,1,1).p("EBPag8uIBQAAIAAAZEBQqA7qIAABFMihTAAAIAAhFEhQpg8uIADAA");
	this.shape_4.setTransform(515.9,388.65);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#000000").s().p("EhP/A8AMAAAh38IAAgDMCf/AAAIAAADMAAAB38g");
	this.shape_5.setTransform(512.05,383.65);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_5},{t:this.shape_4}]}).to({state:[]},399).to({state:[]},2).wait(147));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,1033.1,778.3);
// library properties:
lib.properties = {
	id: 'A5CE56DA1BEEC0458700A10E651C830C',
	width: 1024,
	height: 768,
	fps: 30,
	color: "#FFFFFF",
	opacity: 1.00,
	webfonts: {},
	manifest: [
		{src:"images/Characters Page_atlas_1.png", id:"Characters Page_atlas_1"},
		{src:"images/Characters Page_atlas_2.png", id:"Characters Page_atlas_2"},
		{src:"images/Characters Page_atlas_3.png", id:"Characters Page_atlas_3"},
		{src:"sounds/song_1.mp3", id:"song_1"}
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
an.compositions['A5CE56DA1BEEC0458700A10E651C830C'] = {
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