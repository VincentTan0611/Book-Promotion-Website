(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.webFontTxtInst = {}; 
var loadedTypekitCount = 0;
var loadedGoogleCount = 0;
var gFontsUpdateCacheList = [];
var tFontsUpdateCacheList = [];
lib.ssMetadata = [
		{name:"Final_Homepage_atlas_1", frames: [[0,0,1316,232],[0,792,1183,2],[1318,227,450,2],[398,662,467,61],[398,725,294,52],[694,725,71,50],[1178,830,115,115],[0,478,1212,182],[0,800,1103,2],[0,779,432,2],[1318,0,449,171],[0,830,1176,208],[0,804,1054,2],[0,234,1230,242],[0,796,1145,2],[1318,173,398,52],[0,736,382,2],[0,662,396,72],[1232,234,420,594],[867,662,128,128],[997,662,128,128]]}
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



(lib.CachedBmp_24 = function() {
	this.initialize(ss["Final_Homepage_atlas_1"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_23 = function() {
	this.initialize(ss["Final_Homepage_atlas_1"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_22 = function() {
	this.initialize(ss["Final_Homepage_atlas_1"]);
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_21 = function() {
	this.initialize(ss["Final_Homepage_atlas_1"]);
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_20 = function() {
	this.initialize(ss["Final_Homepage_atlas_1"]);
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_19 = function() {
	this.initialize(ss["Final_Homepage_atlas_1"]);
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_18 = function() {
	this.initialize(ss["Final_Homepage_atlas_1"]);
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_13 = function() {
	this.initialize(ss["Final_Homepage_atlas_1"]);
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_12 = function() {
	this.initialize(ss["Final_Homepage_atlas_1"]);
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_11 = function() {
	this.initialize(ss["Final_Homepage_atlas_1"]);
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_10 = function() {
	this.initialize(ss["Final_Homepage_atlas_1"]);
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_9 = function() {
	this.initialize(ss["Final_Homepage_atlas_1"]);
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_8 = function() {
	this.initialize(ss["Final_Homepage_atlas_1"]);
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_7 = function() {
	this.initialize(ss["Final_Homepage_atlas_1"]);
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_6 = function() {
	this.initialize(ss["Final_Homepage_atlas_1"]);
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_5 = function() {
	this.initialize(ss["Final_Homepage_atlas_1"]);
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_4 = function() {
	this.initialize(ss["Final_Homepage_atlas_1"]);
	this.gotoAndStop(16);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_3 = function() {
	this.initialize(ss["Final_Homepage_atlas_1"]);
	this.gotoAndStop(17);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_2 = function() {
	this.initialize(img.CachedBmp_2);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,2069,950);


(lib.CachedBmp_1 = function() {
	this.initialize(img.CachedBmp_1);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,2069,950);


(lib.Book01removebgpreview = function() {
	this.initialize(ss["Final_Homepage_atlas_1"]);
	this.gotoAndStop(18);
}).prototype = p = new cjs.Sprite();



(lib.nav_bar = function() {
	this.initialize(ss["Final_Homepage_atlas_1"]);
	this.gotoAndStop(19);
}).prototype = p = new cjs.Sprite();



(lib.sound = function() {
	this.initialize(ss["Final_Homepage_atlas_1"]);
	this.gotoAndStop(20);
}).prototype = p = new cjs.Sprite();



(lib.wj88w = function() {
	this.initialize(img.wj88w);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,4096,2160);// helper functions:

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


(lib.Tween7 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#FFFFFF").ss(5,0,0,3).p("AgJvsIATAAIAAfZIgTAAg");
	this.shape.setTransform(0,0.0281,1,0.9563);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AgJPtIAA/ZIATAAIAAfZg");
	this.shape_1.setTransform(0,0.0281,1,0.9563);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-3.5,-98.6,7,197.3);


(lib.prev_blurb = function(mode,startPosition,loop,reversed) {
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


(lib.mc_text_3 = function(mode,startPosition,loop,reversed) {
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
	this.text = new cjs.Text("A group of eight teens enter Play-A-Game, a high-tech escape room run by an AI called Lightman. What starts as a fun challenge quickly turns deadly as the rooms become traps. From a maze of neon cubes to electrified wires and lava floors, each area pushes them to their limits. As they struggle to survive, personal secrets—like hidden relationships and drug dealings—begin to surface.", "normal 400 18px 'Inter'", "#FFFFFF");
	this.text.lineHeight = 28;
	this.text.lineWidth = 284;
	this.text.parent = this;
	this.text.setTransform(-142,-181.75);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.mc_text_3, new cjs.Rectangle(-144,-183.7,288.1,367.5), null);


(lib.mc_text_2 = function(mode,startPosition,loop,reversed) {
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
	this.text = new cjs.Text("Tensions explode after one player is found murdered, and suspicion spreads. The true danger isn’t the AI but one of their own, someone long ignored. With trust shattered and choices limited, only a few will survive the night. The game was never about escape—it was about revealing who they truly are.", "normal 400 18px 'Inter'", "#FFFFFF");
	this.text.lineHeight = 28;
	this.text.lineWidth = 280;
	this.text.parent = this;
	this.text.setTransform(-140,-151.6);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.mc_text_2, new cjs.Rectangle(-142,-153.6,284,307.29999999999995), null);


(lib.mc_text_1 = function(mode,startPosition,loop,reversed) {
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
	this.text = new cjs.Text("Secrets unravel, tensions rise, and alliances break as the group confronts more than just puzzles—each other. Will you survive Lightman’s game? Or will your decisions lead you to your doom? Your choices decide who lives... and who dies.", "normal 400 18px 'Inter'", "#FFFFFF");
	this.text.lineHeight = 28;
	this.text.lineWidth = 266;
	this.text.parent = this;
	this.text.setTransform(-132.8,-179.35);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.mc_text_1, new cjs.Rectangle(-134.8,-181.3,269.70000000000005,362.70000000000005), null);


(lib.mc_text = function(mode,startPosition,loop,reversed) {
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
	this.text = new cjs.Text("Eight teenagers. One escape room. No way out. What was meant to be the ultimate game-night experience quickly spirals into chaos when the doors lock, the lights flicker, and a voice crackles through the speakers—Lightman, the AI host, isn’t here to play fair. Trapped inside a twisted maze of themed rooms, each challenge is deadlier than the last.", "normal 400 18px 'Inter'", "#FFFFFF");
	this.text.lineHeight = 28;
	this.text.lineWidth = 296;
	this.text.parent = this;
	this.text.setTransform(-147.75,-169.3);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-149.7,-171.3,299.5,342.70000000000005);


(lib.mc_summary = function(mode,startPosition,loop,reversed) {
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
	this.text = new cjs.Text("Summary of the Story", "normal 700 48px 'Playfair Display'", "#FFFFFF");
	this.text.textAlign = "right";
	this.text.lineHeight = 70;
	this.text.lineWidth = 230;
	this.text.parent = this;
	this.text.setTransform(115.05,-105.6);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.mc_summary, new cjs.Rectangle(-117,-107.6,234.1,215.2), null);


(lib.mc_blurb = function(mode,startPosition,loop,reversed) {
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
	this.text = new cjs.Text("Blurb of the Story", "normal 700 48px 'Playfair Display'", "#FFFFFF");
	this.text.lineHeight = 70;
	this.text.lineWidth = 135;
	this.text.parent = this;
	this.text.setTransform(-67.6,-103.4);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.mc_blurb, new cjs.Rectangle(-69.6,-105.4,139.2,210.8), null);


(lib.line_1 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#FFFFFF").ss(2,0,1).p("EgvigAJMBfFAAT");
	this.shape.setTransform(0.025,0);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-305.3,-2,610.7,4);


(lib.gp_line_1 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#FFFFFF").ss(2,0,1).p("EgvigAJMBfFAAT");
	this.shape.setTransform(0.025,0);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-305.3,-2,610.7,4);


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

	this.instance = new lib.CachedBmp_24();
	this.instance.setTransform(-329.1,-56.85,0.5,0.5);

	this.instance_1 = new lib.CachedBmp_23();
	this.instance_1.setTransform(-293.55,18.55,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape},{t:this.text}]}).to({state:[{t:this.instance_1},{t:this.instance},{t:this.text}]},1).to({state:[{t:this.shape_1},{t:this.shape},{t:this.text}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-329.1,-58.2,658.2,117.4);


(lib.btn_summary = function(mode,startPosition,loop,reversed) {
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
	this.text = new cjs.Text("EXPLORE THE SUMMARY", "normal 400 18px 'Inter'", "#FFFFFF");
	this.text.lineHeight = 28;
	this.text.lineWidth = 226;
	this.text.parent = this;
	this.text.setTransform(-111.35,-14.2);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("rgba(255,255,255,0)").ss(1,2,1).p("AyKiTMAkVAAAIAAEnMgkVAAAg");
	this.shape.setTransform(-0.375,1.425);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("rgba(51,51,51,0.047)").s().p("AyKCUIAAknMAkVAAAIAAEng");
	this.shape_1.setTransform(-0.375,1.425);

	this.instance = new lib.CachedBmp_22();
	this.instance.setTransform(-112.25,12.55,0.5,0.5);

	this.instance_1 = new lib.CachedBmp_21();
	this.instance_1.setTransform(-117.15,-13.85,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape},{t:this.text}]}).to({state:[{t:this.instance_1},{t:this.text},{t:this.instance}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-117.6,-16.2,234.5,33.4);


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


(lib.btn_prev_home = function(mode,startPosition,loop,reversed) {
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
	this.text = new cjs.Text("EXPLORE HOME", "normal 400 18px 'Inter'", "#FFFFFF");
	this.text.lineHeight = 28;
	this.text.lineWidth = 142;
	this.text.parent = this;
	this.text.setTransform(-90.95,-12.85);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("rgba(255,255,255,0)").ss(1,1,1).p("AvWh7IetAAIAAD3I+tAAg");
	this.shape.setTransform(-20.0366,2.475,0.7419,1);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AvVB8IAAj3IesAAIAAD3g");
	this.shape_1.setTransform(-20.0366,2.475,0.7419,1);

	this.instance = new lib.CachedBmp_20();
	this.instance.setTransform(-93.4,-10.45,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape},{t:this.text}]}).to({state:[{t:this.instance},{t:this.text}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-93.9,-14.8,147.8,30.700000000000003);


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
	this.instance = new lib.CachedBmp_19();
	this.instance.setTransform(-16.2,-12.05,0.5,0.5);

	this.instance_1 = new lib.sound();
	this.instance_1.setTransform(-18.1,-17.5,0.2734,0.2734);

	this.instance_2 = new lib.CachedBmp_18();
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

	this.instance = new lib.CachedBmp_13();
	this.instance.setTransform(-303.1,-38.2,0.5,0.5);

	this.instance_1 = new lib.CachedBmp_12();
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

	this.instance = new lib.CachedBmp_9();
	this.instance.setTransform(-309.1,-48.85,0.5,0.5);

	this.instance_1 = new lib.CachedBmp_8();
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

	this.instance = new lib.CachedBmp_7();
	this.instance.setTransform(-307.6,-60.5,0.5,0.5);

	this.instance_1 = new lib.CachedBmp_6();
	this.instance_1.setTransform(-289.05,16.55,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape},{t:this.text}]}).to({state:[{t:this.instance_1},{t:this.instance},{t:this.text}]},1).to({state:[{t:this.shape_1},{t:this.shape},{t:this.text}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-307.6,-60.5,615.2,121);


(lib.btn_blurb_2 = function(mode,startPosition,loop,reversed) {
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
	this.text = new cjs.Text("EXPLORE THE BLURB", "normal 400 18px 'Inter'", "#FFFFFF");
	this.text.lineHeight = 28;
	this.text.lineWidth = 190;
	this.text.parent = this;
	this.text.setTransform(-94.65,-12.85);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("rgba(255,255,255,0)").ss(1,1,1).p("AvWh7IetAAIAAD3I+tAAg");
	this.shape.setTransform(0.876,2.475,1.0062,1);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AvVB8IAAj3IesAAIAAD3g");
	this.shape_1.setTransform(0.876,2.475,1.0062,1);

	this.instance = new lib.CachedBmp_5();
	this.instance.setTransform(-99.1,-10.45,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape},{t:this.text}]}).to({state:[{t:this.instance},{t:this.text}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-99.1,-14.8,199.89999999999998,30.700000000000003);


(lib.btn_blurb = function(mode,startPosition,loop,reversed) {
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
	this.text = new cjs.Text("EXPLORE THE BLURB", "normal 400 18px 'Inter'", "#FFFFFF");
	this.text.lineHeight = 28;
	this.text.lineWidth = 194;
	this.text.parent = this;
	this.text.setTransform(-94.9,-15.45);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("rgba(255,255,255,0)").ss(1,1,1).p("AvXiuIevAAIAAFdI+vAAg");
	this.shape.setTransform(-2.5,0.025);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AvXCvIAAldIevAAIAAFdg");
	this.shape_1.setTransform(-2.5,0.025);

	this.instance = new lib.CachedBmp_4();
	this.instance.setTransform(-97.4,11.8,0.5,0.5);

	this.instance_1 = new lib.CachedBmp_3();
	this.instance_1.setTransform(-101.4,-17.95,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape},{t:this.text}]}).to({state:[{t:this.instance_1},{t:this.text},{t:this.instance}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-101.9,-18.4,202.8,36.9);


(lib.btm_line_1 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#FFFFFF").ss(2,0,1).p("EgvigAJMBfFAAT");
	this.shape.setTransform(0.025,0);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-305.3,-2,610.7,4);


(lib.book = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.Book01removebgpreview();
	this.instance.setTransform(-397,-509,1.8926,1.7827);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-397,-509,794.9,1058.9);


(lib.blur_shadow = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.wj88w();
	this.instance.setTransform(-248.95,-31.85,0.1216,0.0295);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-248.9,-31.8,497.9,63.7);


(lib.title = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.Tween9("synched",0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-147.1,-22.1,294.29999999999995,44.3);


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

	this.instance = new lib.CachedBmp_11();
	this.instance.setTransform(-104.25,24.05,0.5,0.5);

	this.instance_1 = new lib.CachedBmp_10();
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
(lib.Final_Homepage = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {label_homepage_3:192,label_homepage_2:137,label_upper_line:137,label_continue:40};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	this.actionFrames = [34,39,40,120,136,157,187,211,246,247];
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
	this.frame_40 = function() {
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn_blurb.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_homepage_2');
		});
	}
	this.frame_120 = function() {
		var _this = this;
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_continue');
	}
	this.frame_136 = function() {
		var _this = this;
		/*
		Stop a Movie Clip/Video
		Stops the specified movie clip or video.
		*/
		_this.stop();
	}
	this.frame_157 = function() {
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn_prev_home.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay(45);
		});
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn_summary.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_homepage_3');
		});
	}
	this.frame_187 = function() {
		var _this = this;
		
		_this.stop();
	}
	this.frame_211 = function() {
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn_blurb_2.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_homepage_2');
		});
	}
	this.frame_246 = function() {
		var _this = this;
		/*
		Stop a Movie Clip/Video
		Stops the specified movie clip or video.
		*/
		_this.stop();
	}
	this.frame_247 = function() {
		var _this = this;
		/*
		Stop a Movie Clip/Video
		Stops the specified movie clip or video.
		*/
		_this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(34).call(this.frame_34).wait(5).call(this.frame_39).wait(1).call(this.frame_40).wait(80).call(this.frame_120).wait(16).call(this.frame_136).wait(21).call(this.frame_157).wait(30).call(this.frame_187).wait(24).call(this.frame_211).wait(35).call(this.frame_246).wait(1).call(this.frame_247).wait(78));

	// btn_nav_1
	this.mc_nav = new lib.mc_nav();
	this.mc_nav.name = "mc_nav";
	this.mc_nav.setTransform(56,53);
	this.mc_nav.alpha = 0;
	this.mc_nav._off = true;

	this.timeline.addTween(cjs.Tween.get(this.mc_nav).wait(24).to({_off:false},0).to({alpha:1},15).to({_off:true},213).wait(73));

	// btn_previous
	this.btn_blurb_2 = new lib.btn_blurb_2();
	this.btn_blurb_2.name = "btn_blurb_2";
	this.btn_blurb_2.setTransform(470.1,57.1,1,1,0,0,0,0.1,0.2);
	this.btn_blurb_2.alpha = 0;
	this.btn_blurb_2._off = true;
	new cjs.ButtonHelper(this.btn_blurb_2, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.btn_blurb_2).wait(201).to({_off:false},0).to({alpha:1},10).to({_off:true},36).wait(78));

	// previous
	this.prev_blurb = new lib.prev_blurb("synched",0);
	this.prev_blurb.name = "prev_blurb";
	this.prev_blurb.setTransform(407.4,34.3);
	this.prev_blurb.alpha = 0;
	this.prev_blurb._off = true;

	this.timeline.addTween(cjs.Tween.get(this.prev_blurb).wait(201).to({_off:false},0).to({alpha:1},10).to({_off:true},36).wait(78));

	// mask_2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	var mask_graphics_201 = new cjs.Graphics().p("A13asMAAAg1XMArvAAAMAAAA1Xg");

	this.timeline.addTween(cjs.Tween.get(mask).to({graphics:null,x:0,y:0}).wait(201).to({graphics:mask_graphics_201,x:492.2,y:373.425}).wait(124));

	// text_2
	this.instance = new lib.mc_text_2();
	this.instance.setTransform(494.2,44.25);
	this.instance._off = true;

	var maskedShapeInstanceList = [this.instance];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(226).to({_off:false},0).to({x:504.2,y:356.25},10).to({_off:true},11).wait(78));

	// mask_1 (mask)
	var mask_1 = new cjs.Shape();
	mask_1._off = true;
	var mask_1_graphics_216 = new cjs.Graphics().p("A2fcuMAAAg5bMAs/AAAMAAAA5bg");

	this.timeline.addTween(cjs.Tween.get(mask_1).to({graphics:null,x:0,y:0}).wait(216).to({graphics:mask_1_graphics_216,x:176.075,y:388.425}).wait(109));

	// text_1
	this.instance_1 = new lib.mc_text_3();
	this.instance_1.setTransform(176.05,-37.6);
	this.instance_1._off = true;

	var maskedShapeInstanceList = [this.instance_1];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_1;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(216).to({_off:false},0).to({x:186.05,y:388.4},10).to({_off:true},21).wait(78));

	// mask_3 (mask)
	var mask_2 = new cjs.Shape();
	mask_2._off = true;
	var mask_2_graphics_211 = new cjs.Graphics().p("Az1RYMAAAgivMAnrAAAMAAAAivg");

	this.timeline.addTween(cjs.Tween.get(mask_2).to({graphics:null,x:0,y:0}).wait(211).to({graphics:mask_2_graphics_211,x:785.2,y:294.925}).wait(114));

	// summary
	this.instance_2 = new lib.mc_summary();
	this.instance_2.setTransform(1051.2,291.3);
	this.instance_2._off = true;

	var maskedShapeInstanceList = [this.instance_2];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_2;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(211).to({_off:false},0).to({x:775.2},5).to({_off:true},31).wait(78));

	// upper_line
	this.instance_3 = new lib.line_1("synched",0);
	this.instance_3.setTransform(-329,150.05);
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(192).to({_off:false},0).to({x:281},9).to({_off:true},46).wait(78));

	// side_line
	this.instance_4 = new lib.Tween7("synched",0);
	this.instance_4.setTransform(937,298.75);
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(201).to({_off:false},0).to({_off:true},46).wait(78));

	// btm_line
	this.instance_5 = new lib.btm_line_1("synched",0);
	this.instance_5.setTransform(1355,621.15);
	this.instance_5._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(192).to({_off:false},0).to({x:745.3},9).to({_off:true},46).wait(78));

	// previous
	this.instance_6 = new lib.prev("synched",0);
	this.instance_6.setTransform(407.4,34.3);
	this.instance_6.alpha = 0;
	this.instance_6._off = true;

	this.text = new cjs.Text("PREVIOUS", "normal 400 12px 'Inter'", "#FFFFFF");
	this.text.lineHeight = 19;
	this.text.lineWidth = 61;
	this.text.parent = this;
	this.text.setTransform(376.7,25.75);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_6}]},147).to({state:[{t:this.instance_6}]},10).to({state:[{t:this.text}]},30).to({state:[]},5).to({state:[]},1).wait(132));
	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(147).to({_off:false},0).to({alpha:1},10).to({_off:true},30).wait(138));

	// next
	this.instance_7 = new lib.next("synched",0);
	this.instance_7.setTransform(394.6,704.95);
	this.instance_7.alpha = 0;
	this.instance_7._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(147).to({_off:false},0).to({alpha:1},10).wait(30).to({startPosition:0},0).to({_off:true},5).wait(133));

	// btn_previous
	this.instance_8 = new lib.btn_prev_home();
	this.instance_8.setTransform(467.05,57.05,1,1,0,0,0,0,0.2);
	this.instance_8.alpha = 0;
	this.instance_8._off = true;
	new cjs.ButtonHelper(this.instance_8, 0, 1, 1);

	this.btn_prev_home = new lib.btn_prev_home();
	this.btn_prev_home.name = "btn_prev_home";
	this.btn_prev_home.setTransform(467.05,57.05,1,1,0,0,0,0,0.2);
	new cjs.ButtonHelper(this.btn_prev_home, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_8}]},147).to({state:[{t:this.btn_prev_home}]},10).to({state:[{t:this.btn_prev_home}]},30).to({state:[]},5).to({state:[]},1).wait(132));
	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(147).to({_off:false},0).to({_off:true,alpha:1},10).wait(168));

	// btn_next
	this.btn_next_1 = new lib.btn_summary();
	this.btn_next_1.name = "btn_next_1";
	this.btn_next_1.setTransform(488.05,729.85,1,1,0,0,0,-0.3,0.3);
	this.btn_next_1.alpha = 0;
	this.btn_next_1._off = true;
	new cjs.ButtonHelper(this.btn_next_1, 0, 1, 1);

	this.btn_summary = new lib.btn_summary();
	this.btn_summary.name = "btn_summary";
	this.btn_summary.setTransform(488.05,729.85,1,1,0,0,0,-0.3,0.3);
	new cjs.ButtonHelper(this.btn_summary, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.btn_next_1}]},147).to({state:[{t:this.btn_summary}]},10).to({state:[{t:this.btn_summary}]},30).to({state:[]},5).to({state:[]},1).wait(132));
	this.timeline.addTween(cjs.Tween.get(this.btn_next_1).wait(147).to({_off:false},0).to({_off:true,alpha:1},10).wait(168));

	// masking (mask)
	var mask_3 = new cjs.Shape();
	mask_3._off = true;
	var mask_3_graphics_162 = new cjs.Graphics().p("EAGcAu+MAAAg/YMAtzAAAMAAAA/Yg");
	var mask_3_graphics_187 = new cjs.Graphics().p("EAGcAu+MAAAg/YMAtzAAAMAAAA/Yg");

	this.timeline.addTween(cjs.Tween.get(mask_3).to({graphics:null,x:0,y:0}).wait(162).to({graphics:mask_3_graphics_162,x:334.2943,y:300.5785}).wait(25).to({graphics:mask_3_graphics_187,x:334.2943,y:300.5785}).wait(5).to({graphics:null,x:0,y:0}).wait(133));

	// text
	this.instance_9 = new lib.mc_text();
	this.instance_9.setTransform(524.45,22.8);
	this.instance_9.alpha = 0;
	this.instance_9._off = true;

	var maskedShapeInstanceList = [this.instance_9];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_3;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(162).to({_off:false},0).to({y:366.8,alpha:1},10).to({_off:true},20).wait(133));

	// masking (mask)
	var mask_4 = new cjs.Shape();
	mask_4._off = true;
	var mask_4_graphics_172 = new cjs.Graphics().p("A1FVGMAAAgqLMAqLAAAMAAAAqLg");

	this.timeline.addTween(cjs.Tween.get(mask_4).to({graphics:null,x:0,y:0}).wait(172).to({graphics:mask_4_graphics_172,x:833.675,y:330.475}).wait(20).to({graphics:null,x:0,y:0}).wait(133));

	// text_1
	this.instance_10 = new lib.mc_text_1();
	this.instance_10.setTransform(833.5,57);
	this.instance_10.alpha = 0;
	this.instance_10._off = true;

	var maskedShapeInstanceList = [this.instance_10];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_4;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(172).to({_off:false},0).to({y:376.85,alpha:1},10).to({_off:true},10).wait(133));

	// upper_line
	this.instance_11 = new lib.line_1("synched",0);
	this.instance_11.setTransform(1330.45,150.05);
	this.instance_11._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(137).to({_off:false},0).to({x:746.45},10).to({_off:true},45).wait(133));

	// side_line
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#FFFFFF").ss(5,0,0,3).p("AgJvsIATAAIAAfZIgTAAg");
	this.shape.setTransform(85.05,298.7781,1,0.9563);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AgJPtIAA/ZIATAAIAAfZg");
	this.shape_1.setTransform(85.05,298.7781,1,0.9563);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape_1},{t:this.shape}]},147).to({state:[]},45).to({state:[]},1).wait(132));

	// btm_line
	this.instance_12 = new lib.gp_line_1("synched",0);
	this.instance_12.setTransform(-322,621.15);
	this.instance_12._off = true;

	this.instance_13 = new lib.CachedBmp_1();
	this.instance_13.setTransform(-8.5,148.05,0.5,0.5);

	this.instance_14 = new lib.CachedBmp_2();
	this.instance_14.setTransform(-8.5,148.05,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_12}]},137).to({state:[{t:this.instance_12}]},10).to({state:[{t:this.instance_13}]},10).to({state:[{t:this.instance_14}]},30).to({state:[]},5).to({state:[]},1).wait(132));
	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(137).to({_off:false},0).to({x:280.8},10).to({_off:true},10).wait(168));

	// masking (mask)
	var mask_5 = new cjs.Shape();
	mask_5._off = true;
	var mask_5_graphics_147 = new cjs.Graphics().p("AuiSdMAAAgk5IdFAAMAAAAk5g");

	this.timeline.addTween(cjs.Tween.get(mask_5).to({graphics:null,x:0,y:0}).wait(147).to({graphics:mask_5_graphics_147,x:210.325,y:307.475}).wait(45).to({graphics:null,x:0,y:0}).wait(133));

	// blurb
	this.instance_15 = new lib.mc_blurb();
	this.instance_15.setTransform(-56,294.75);
	this.instance_15._off = true;

	var maskedShapeInstanceList = [this.instance_15];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_5;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(147).to({_off:false},0).to({x:186.8},10).to({_off:true},35).wait(133));

	// btn_next
	this.instance_16 = new lib.btn_blurb();
	this.instance_16.setTransform(471.2,732,1,1,0,0,0,-0.2,0);
	this.instance_16.alpha = 0;
	this.instance_16._off = true;
	new cjs.ButtonHelper(this.instance_16, 0, 1, 1);

	this.btn_blurb = new lib.btn_blurb();
	this.btn_blurb.name = "btn_blurb";
	this.btn_blurb.setTransform(471.2,732,1,1,0,0,0,-0.2,0);
	new cjs.ButtonHelper(this.btn_blurb, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_16}]},35).to({state:[{t:this.btn_blurb}]},5).to({state:[{t:this.btn_blurb}]},17).to({state:[]},80).to({state:[]},42).wait(146));
	this.timeline.addTween(cjs.Tween.get(this.instance_16).wait(35).to({_off:false},0).to({_off:true,alpha:1},5).wait(285));

	// next
	this.instance_17 = new lib.next("synched",0);
	this.instance_17.setTransform(394.6,704.95);
	this.instance_17.alpha = 0;
	this.instance_17._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_17).wait(35).to({_off:false},0).to({alpha:1},5).to({_off:true},97).wait(188));

	// shadow
	this.instance_18 = new lib.blur_shadow("synched",0);
	this.instance_18.setTransform(504.7,622.3,0.8603,0.913);
	this.instance_18.alpha = 0;
	this.instance_18._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_18).wait(19).to({_off:false},0).to({alpha:1},21).to({scaleX:0.796},19).to({regX:0.1,regY:0.1,scaleX:0.9085,x:504.8,y:622.4},20).to({regX:0,regY:0,scaleX:0.7879,x:504.7,y:622.3},20).to({regX:0.1,regY:0.1,scaleX:0.8679,x:504.8,y:622.4},21).to({_off:true},17).wait(188));

	// book
	this.instance_19 = new lib.book("synched",0);
	this.instance_19.setTransform(503.5,322.05,0.8605,0.9128,0,2.4623,2.0212,0.1,0.1);
	this.instance_19.alpha = 0;
	this.instance_19._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_19).wait(19).to({_off:false},0).to({regX:0,regY:0,skewX:-3.5039,skewY:-3.945,x:500.9,y:376.1,alpha:1},21).to({y:370.1},19).to({y:376.1},20).to({y:370.1},20).to({y:376.1},21).to({_off:true},17).wait(188));

	// mask_1 (mask)
	var mask_6 = new cjs.Shape();
	mask_6._off = true;
	var mask_6_graphics_0 = new cjs.Graphics().p("A2/DeIAAm7MAt+AAAIAAG7g");
	var mask_6_graphics_137 = new cjs.Graphics().p("A2/DeIAAm7MAt+AAAIAAG7g");
	var mask_6_graphics_177 = new cjs.Graphics().p("A2/DeIAAm7MAt+AAAIAAG7g");
	var mask_6_graphics_192 = new cjs.Graphics().p("A2/DeIAAm7MAt+AAAIAAG7g");

	this.timeline.addTween(cjs.Tween.get(mask_6).to({graphics:mask_6_graphics_0,x:845.85,y:57.075}).wait(137).to({graphics:mask_6_graphics_137,x:845.85,y:57.075}).wait(40).to({graphics:mask_6_graphics_177,x:845.85,y:57.075}).wait(15).to({graphics:mask_6_graphics_192,x:845.85,y:57.075}).wait(133));

	// others
	this.instance_20 = new lib.title("synched",0);
	this.instance_20.setTransform(845.85,106.15);

	this.instance_21 = new lib.Tween9("synched",0);
	this.instance_21.setTransform(845.85,57.05);
	this.instance_21._off = true;

	var maskedShapeInstanceList = [this.instance_20,this.instance_21];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_6;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_20).to({_off:true,y:57.05},19).wait(306));
	this.timeline.addTween(cjs.Tween.get(this.instance_21).to({_off:false},19).wait(118).to({y:104.05},0).to({y:57.05},15).wait(40).to({y:102.05},0).to({y:57.05},15).to({_off:true},113).wait(5));

	// btn_sound
	this.player0 = new lib.AudioPlayer();
	this.player0.name = "player0";
	this.player0.setTransform(965.5,721.4);
	this.player0._off = true;

	this.timeline.addTween(cjs.Tween.get(this.player0).wait(19).to({_off:false},0).wait(15).to({_off:true},286).wait(5));

	// Background
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("rgba(255,255,255,0)").ss(1,1,1).p("EhQpg8uMChTAAAIAAAZEBQqA7qIAABFMihTAAAIAAhF");
	this.shape_2.setTransform(508.65,386.2);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#000000").s().p("EhP/A8AMAAAh3/MCf/AAAMAAAB3/g");
	this.shape_3.setTransform(512.05,384);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2}]}).to({state:[]},320).wait(5));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(-122.3,0,1782.7,900.6);
// library properties:
lib.properties = {
	id: 'F761920CD8E41D4B8BA887E47BC9446B',
	width: 1024,
	height: 768,
	fps: 30,
	color: "#FFFFFF",
	opacity: 1.00,
	webfonts: {},
	manifest: [
		{src:"images/CachedBmp_2.png", id:"CachedBmp_2"},
		{src:"images/CachedBmp_1.png", id:"CachedBmp_1"},
		{src:"images/wj88w.png", id:"wj88w"},
		{src:"images/Final_Homepage_atlas_1.png", id:"Final_Homepage_atlas_1"},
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
an.compositions['F761920CD8E41D4B8BA887E47BC9446B'] = {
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