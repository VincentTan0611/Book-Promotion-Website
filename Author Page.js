(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.webFontTxtInst = {}; 
var loadedTypekitCount = 0;
var loadedGoogleCount = 0;
var gFontsUpdateCacheList = [];
var tFontsUpdateCacheList = [];
lib.ssMetadata = [
		{name:"Author Page_atlas_1", frames: [[0,0,1316,232],[451,1003,1183,2],[1392,960,443,2],[1392,964,443,2],[1392,944,486,2],[451,944,510,57],[1392,948,486,2],[1392,980,407,2],[1392,984,407,2],[963,944,427,55],[1924,117,71,50],[1924,0,115,115],[646,541,496,2],[646,545,496,2],[1392,972,427,2],[1392,976,427,2],[1392,952,451,2],[1392,956,451,2],[646,478,510,61],[646,760,1212,182],[451,1011,1103,2],[1794,0,128,128],[1794,130,128,128],[1794,260,128,128],[1392,968,432,2],[0,882,449,171],[646,550,1176,208],[451,1015,1054,2],[0,234,1230,242],[451,1007,1145,2],[1794,390,128,128],[1318,0,474,548],[1824,520,128,128],[0,478,644,402],[1860,650,128,128]]}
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



(lib.CachedBmp_111 = function() {
	this.initialize(ss["Author Page_atlas_1"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_110 = function() {
	this.initialize(ss["Author Page_atlas_1"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_109 = function() {
	this.initialize(ss["Author Page_atlas_1"]);
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_107 = function() {
	this.initialize(ss["Author Page_atlas_1"]);
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_104 = function() {
	this.initialize(ss["Author Page_atlas_1"]);
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_105 = function() {
	this.initialize(ss["Author Page_atlas_1"]);
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_102 = function() {
	this.initialize(ss["Author Page_atlas_1"]);
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_101 = function() {
	this.initialize(ss["Author Page_atlas_1"]);
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_99 = function() {
	this.initialize(ss["Author Page_atlas_1"]);
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_108 = function() {
	this.initialize(ss["Author Page_atlas_1"]);
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_97 = function() {
	this.initialize(ss["Author Page_atlas_1"]);
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_96 = function() {
	this.initialize(ss["Author Page_atlas_1"]);
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_91 = function() {
	this.initialize(ss["Author Page_atlas_1"]);
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_89 = function() {
	this.initialize(ss["Author Page_atlas_1"]);
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_87 = function() {
	this.initialize(ss["Author Page_atlas_1"]);
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_85 = function() {
	this.initialize(ss["Author Page_atlas_1"]);
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_83 = function() {
	this.initialize(ss["Author Page_atlas_1"]);
	this.gotoAndStop(16);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_81 = function() {
	this.initialize(ss["Author Page_atlas_1"]);
	this.gotoAndStop(17);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_90 = function() {
	this.initialize(ss["Author Page_atlas_1"]);
	this.gotoAndStop(18);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_79 = function() {
	this.initialize(ss["Author Page_atlas_1"]);
	this.gotoAndStop(19);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_78 = function() {
	this.initialize(ss["Author Page_atlas_1"]);
	this.gotoAndStop(20);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_77 = function() {
	this.initialize(ss["Author Page_atlas_1"]);
	this.gotoAndStop(21);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_76 = function() {
	this.initialize(ss["Author Page_atlas_1"]);
	this.gotoAndStop(22);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_75 = function() {
	this.initialize(ss["Author Page_atlas_1"]);
	this.gotoAndStop(23);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_74 = function() {
	this.initialize(ss["Author Page_atlas_1"]);
	this.gotoAndStop(24);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_73 = function() {
	this.initialize(ss["Author Page_atlas_1"]);
	this.gotoAndStop(25);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_72 = function() {
	this.initialize(ss["Author Page_atlas_1"]);
	this.gotoAndStop(26);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_71 = function() {
	this.initialize(ss["Author Page_atlas_1"]);
	this.gotoAndStop(27);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_70 = function() {
	this.initialize(ss["Author Page_atlas_1"]);
	this.gotoAndStop(28);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_69 = function() {
	this.initialize(ss["Author Page_atlas_1"]);
	this.gotoAndStop(29);
}).prototype = p = new cjs.Sprite();



(lib.arrow = function() {
	this.initialize(ss["Author Page_atlas_1"]);
	this.gotoAndStop(30);
}).prototype = p = new cjs.Sprite();



(lib.author = function() {
	this.initialize(ss["Author Page_atlas_1"]);
	this.gotoAndStop(31);
}).prototype = p = new cjs.Sprite();



(lib.nav_bar = function() {
	this.initialize(ss["Author Page_atlas_1"]);
	this.gotoAndStop(32);
}).prototype = p = new cjs.Sprite();



(lib.podcast = function() {
	this.initialize(ss["Author Page_atlas_1"]);
	this.gotoAndStop(33);
}).prototype = p = new cjs.Sprite();



(lib.sound = function() {
	this.initialize(ss["Author Page_atlas_1"]);
	this.gotoAndStop(34);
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


(lib.Tween33 = function(mode,startPosition,loop,reversed) {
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
	this.text = new cjs.Text("Listen\nTo\nPodcast", "normal 700 48px 'Playfair Display'", "#FFFFFF");
	this.text.lineHeight = 70;
	this.text.lineWidth = 182;
	this.text.parent = this;
	this.text.setTransform(-90.95,-103.4);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-92.9,-105.4,185.9,210.8);


(lib.Tween32 = function(mode,startPosition,loop,reversed) {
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
	this.text = new cjs.Text("Listen\nTo\nPodcast", "normal 700 48px 'Playfair Display'", "#FFFFFF");
	this.text.lineHeight = 70;
	this.text.lineWidth = 182;
	this.text.parent = this;
	this.text.setTransform(-90.95,-103.4);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-92.9,-105.4,185.9,210.8);


(lib.Tween31 = function(mode,startPosition,loop,reversed) {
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
	this.text = new cjs.Text("She also modernized the classic whodunit formula by introducing an AI-controlled escape room and a mysterious game creator. This setup allowed her to explore deeper themes of control, manipulation, and performative online personas, turning the escape room into a twisted stage where the line between game and reality fades, and survival depends on confronting the truth.", "normal 400 18px 'Inter'", "#FFFFFF");
	this.text.lineHeight = 28;
	this.text.lineWidth = 280;
	this.text.parent = this;
	this.text.setTransform(-140,-179.35);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-142,-181.3,284,362.70000000000005);


(lib.Tween29 = function(mode,startPosition,loop,reversed) {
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
	this.text = new cjs.Text("Kathryn Foxfield drew her inspiration from escape rooms, true crime media, and influencer culture to craft a dark, thrilling mystery. She imagined a group of teens trapped in a life-threatening game where puzzles and hidden secrets collide, blending suspense with sharp social commentary on guilt, fame, and the dangers of digital life.", "normal 400 18px 'Inter'", "#FFFFFF");
	this.text.lineHeight = 28;
	this.text.lineWidth = 284;
	this.text.parent = this;
	this.text.setTransform(-142,-165.5);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-144,-167.5,288.1,335);


(lib.Tween28 = function(mode,startPosition,loop,reversed) {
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
	this.text = new cjs.Text("Kathryn Foxfield drew her inspiration from escape rooms, true crime media, and influencer culture to craft a dark, thrilling mystery. She imagined a group of teens trapped in a life-threatening game where puzzles and hidden secrets collide, blending suspense with sharp social commentary on guilt, fame, and the dangers of digital life.", "normal 400 18px 'Inter'", "#FFFFFF");
	this.text.lineHeight = 28;
	this.text.lineWidth = 284;
	this.text.parent = this;
	this.text.setTransform(-142,-165.5);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-144,-167.5,288.1,335);


(lib.Tween24 = function(mode,startPosition,loop,reversed) {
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
	this.text = new cjs.Text("Idea\nOf  \nStory", "normal 700 48px 'Playfair Display'", "#FFFFFF");
	this.text.textAlign = "right";
	this.text.lineHeight = 70;
	this.text.lineWidth = 132;
	this.text.parent = this;
	this.text.setTransform(65.85,-103.4);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-67.8,-105.4,135.7,210.8);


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
	this.text = new cjs.Text("Idea\nOf  \nStory", "normal 700 48px 'Playfair Display'", "#FFFFFF");
	this.text.textAlign = "right";
	this.text.lineHeight = 70;
	this.text.lineWidth = 132;
	this.text.parent = this;
	this.text.setTransform(65.85,-103.4);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-67.8,-105.4,135.7,210.8);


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
	this.text = new cjs.Text("Her debut novel Good Girls Die First was praised for its chilling atmosphere and sharp storytelling, while her follow-up, The Rules, cemented her reputation for crafting twisted, suspenseful plots. Drawing inspiration from urban legends, escape rooms, and modern-day fears, Foxfield continues to captivate readers by transforming seemingly ordinary scenarios into unforgettable nightmares.", "normal 400 18px 'Inter'", "#FFFFFF");
	this.text.lineHeight = 28;
	this.text.lineWidth = 266;
	this.text.parent = this;
	this.text.setTransform(-132.8,-193.25);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-134.8,-195.2,269.70000000000005,390.5);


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
	this.text = new cjs.Text("Her debut novel Good Girls Die First was praised for its chilling atmosphere and sharp storytelling, while her follow-up, The Rules, cemented her reputation for crafting twisted, suspenseful plots. Drawing inspiration from urban legends, escape rooms, and modern-day fears, Foxfield continues to captivate readers by transforming seemingly ordinary scenarios into unforgettable nightmares.", "normal 400 18px 'Inter'", "#FFFFFF");
	this.text.lineHeight = 28;
	this.text.lineWidth = 266;
	this.text.parent = this;
	this.text.setTransform(-132.8,-193.25);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-134.8,-195.2,269.70000000000005,390.5);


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
	this.text = new cjs.Text("Kathryn Foxfield is a British author known for her gripping and darkly thrilling young adult novels. With a background in journalism and a fascination with true crime, she crafts stories that blends with psychological tension, mystery, and elements of horror. Her writing often delves into the sinister aspects of fame, human human psyche and technology, making her a standout voice in the YA thriller genre.", "normal 400 18px 'Inter'", "#FFFFFF");
	this.text.lineHeight = 28;
	this.text.lineWidth = 296;
	this.text.parent = this;
	this.text.setTransform(-147.75,-179.35);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-149.7,-181.3,299.5,362.70000000000005);


(lib.Tween19 = function(mode,startPosition,loop,reversed) {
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
	this.text = new cjs.Text("Kathryn Foxfield is a British author known for her gripping and darkly thrilling young adult novels. With a background in journalism and a fascination with true crime, she crafts stories that blends with psychological tension, mystery, and elements of horror. Her writing often delves into the sinister aspects of fame, human human psyche and technology, making her a standout voice in the YA thriller genre.", "normal 400 18px 'Inter'", "#FFFFFF");
	this.text.lineHeight = 28;
	this.text.lineWidth = 296;
	this.text.parent = this;
	this.text.setTransform(-147.75,-179.4);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-149.7,-181.4,299.5,362.8);


(lib.Tween16 = function(mode,startPosition,loop,reversed) {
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
	this.text.lineWidth = 33;
	this.text.parent = this;
	this.text.setTransform(-16.5,-8.55);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-18.5,-10.5,37.1,21.1);


(lib.Tween15 = function(mode,startPosition,loop,reversed) {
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
	this.text.lineWidth = 33;
	this.text.parent = this;
	this.text.setTransform(-16.5,-8.55);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-18.5,-10.5,37.1,21.1);


(lib.Tween14 = function(mode,startPosition,loop,reversed) {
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
	this.text = new cjs.Text("About\nThe Author", "normal 700 48px 'Playfair Display'", "#FFFFFF");
	this.text.lineHeight = 70;
	this.text.lineWidth = 159;
	this.text.parent = this;
	this.text.setTransform(-79.45,-103.4);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-81.4,-105.4,162.9,210.8);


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
	this.text = new cjs.Text("About\nThe Author", "normal 700 48px 'Playfair Display'", "#FFFFFF");
	this.text.lineHeight = 70;
	this.text.lineWidth = 159;
	this.text.parent = this;
	this.text.setTransform(-79.5,-103.4);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-81.5,-105.4,163,210.8);


(lib.Tween11 = function(mode,startPosition,loop,reversed) {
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
	this.shape.graphics.f().s("#FFFFFF").ss(5,0,0,3).p("Egc+ghgMA59AAAMAAABDBMg59AAAg");

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("Egc+AhgMAAAhC/MA59AAAMAAABC/g");

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-188,-216.9,376,433.9);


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
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#FFFFFF").ss(5,0,0,3).p("Egc+ghgMA59AAAMAAABDBMg59AAAg");

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("Egc+AhgMAAAhC/MA59AAAMAAABC/g");

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-188,-216.9,376,433.9);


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
	this.instance = new lib.author();
	this.instance.setTransform(-185.5,-214.45,0.7827,0.7826);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-185.5,-214.4,371,428.9);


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
	this.instance = new lib.author();
	this.instance.setTransform(-185.5,-214.45,0.7827,0.7826);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-185.5,-214.4,371,428.9);


(lib.Tween6 = function(mode,startPosition,loop,reversed) {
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
	this.text = new cjs.Text("Foxfield", "normal 700 96px 'Playfair Display'", "#FFFFFF");
	this.text.lineHeight = 137;
	this.text.lineWidth = 415;
	this.text.parent = this;
	this.text.setTransform(-207.7,-67.65);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-209.7,-69.6,419.4,139.3);


(lib.Tween4 = function(mode,startPosition,loop,reversed) {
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
	this.text = new cjs.Text("Katheryn", "normal 700 96px 'Playfair Display'", "#FFFFFF");
	this.text.lineHeight = 137;
	this.text.lineWidth = 415;
	this.text.parent = this;
	this.text.setTransform(-207.7,-67.65);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-209.7,-69.6,419.4,139.3);


(lib.Tween3 = function(mode,startPosition,loop,reversed) {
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
	this.text = new cjs.Text("Katheryn", "normal 700 96px 'Playfair Display'", "#FFFFFF");
	this.text.lineHeight = 137;
	this.text.lineWidth = 415;
	this.text.parent = this;
	this.text.setTransform(-207.7,-67.65);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-209.7,-69.6,419.4,139.3);


(lib.Tween2 = function(mode,startPosition,loop,reversed) {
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
	this.shape.setTransform(0,-0.0052,1,1.7562);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AgJPtIAA/ZIATAAIAAfZg");
	this.shape_1.setTransform(0,-0.0052,1,1.7562);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-3.5,-179,7,358.1);


(lib.Tween1 = function(mode,startPosition,loop,reversed) {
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
	this.shape.setTransform(0,-0.0052,1,1.7562);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AgJPtIAA/ZIATAAIAAfZg");
	this.shape_1.setTransform(0,-0.0052,1,1.7562);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-3.5,-179,7,358.1);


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

	this.instance = new lib.CachedBmp_111();
	this.instance.setTransform(-329.1,-56.85,0.5,0.5);

	this.instance_1 = new lib.CachedBmp_110();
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


(lib.btn_prev_idea = function(mode,startPosition,loop,reversed) {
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
	this.text = new cjs.Text("EXPLORE IDEA OF STORY", "normal 400 18px 'Inter'", "#FFFFFF");
	this.text.lineHeight = 28;
	this.text.lineWidth = 224;
	this.text.parent = this;
	this.text.setTransform(-111.4,-13.85);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.098)").s().p("AwrCKIAAkTMAhXAAAIAAETg");
	this.shape.setTransform(-7.675,2.125);

	this.instance = new lib.CachedBmp_107();
	this.instance.setTransform(-110.85,11.6,0.5,0.5);

	this.instance_1 = new lib.CachedBmp_108();
	this.instance_1.setTransform(-114.45,-11.65,0.5,0.5);

	this.instance_2 = new lib.CachedBmp_109();
	this.instance_2.setTransform(-110.85,11.6,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape},{t:this.text}]}).to({state:[{t:this.instance_1},{t:this.text},{t:this.instance}]},1).to({state:[{t:this.instance_1},{t:this.text},{t:this.instance_2}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-114.4,-15.8,228.9,31.700000000000003);


(lib.btn_prev_author_story = function(mode,startPosition,loop,reversed) {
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
	this.text = new cjs.Text("EXPLORE AUTHOR'S STORY", "normal 400 18px 'Inter'", "#FFFFFF");
	this.text.lineHeight = 28;
	this.text.lineWidth = 246;
	this.text.parent = this;
	this.text.setTransform(-122.9,-14.2);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.098)").s().p("Az7COIAAkbMAn3AAAIAAEbg");
	this.shape.setTransform(0,1.95);

	this.instance = new lib.CachedBmp_105();
	this.instance.setTransform(-127.6,-12.3,0.5,0.5);

	this.instance_1 = new lib.CachedBmp_102();
	this.instance_1.setTransform(-121.85,12.45,0.5,0.5);

	this.instance_2 = new lib.CachedBmp_104();
	this.instance_2.setTransform(-121.85,12.45,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape},{t:this.text}]}).to({state:[{t:this.instance_1},{t:this.instance},{t:this.text}]},1).to({state:[{t:this.instance_2},{t:this.instance},{t:this.text}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-127.6,-16.2,255.2,32.4);


(lib.btn_prev_author = function(mode,startPosition,loop,reversed) {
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
	this.text = new cjs.Text("EXPLORE THE AUTHOR", "normal 400 18px 'Inter'", "#FFFFFF");
	this.text.lineHeight = 28;
	this.text.lineWidth = 204;
	this.text.parent = this;
	this.text.setTransform(-103.7,-13.85);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.098)").s().p("AwrCKIAAkTMAhXAAAIAAETg");
	this.shape.setTransform(0.025,2.125);

	this.instance = new lib.CachedBmp_99();
	this.instance.setTransform(-102.7,11.6,0.5,0.5);

	this.instance_1 = new lib.CachedBmp_108();
	this.instance_1.setTransform(-106.75,-11.65,0.5,0.5);

	this.instance_2 = new lib.CachedBmp_101();
	this.instance_2.setTransform(-102.7,11.6,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape},{t:this.text}]}).to({state:[{t:this.instance_1},{t:this.text},{t:this.instance}]},1).to({state:[{t:this.instance_1},{t:this.text},{t:this.instance_2}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-106.7,-15.8,213.5,31.700000000000003);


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
	this.instance = new lib.CachedBmp_97();
	this.instance.setTransform(-16.2,-12.05,0.5,0.5);

	this.instance_1 = new lib.sound();
	this.instance_1.setTransform(-18.1,-17.5,0.2734,0.2734);

	this.instance_2 = new lib.CachedBmp_96();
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


(lib.btn_next_story = function(mode,startPosition,loop,reversed) {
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
	this.text = new cjs.Text("EXPLORE AUTHOR'S STORY", "normal 400 18px 'Inter'", "#FFFFFF");
	this.text.lineHeight = 28;
	this.text.lineWidth = 247;
	this.text.parent = this;
	this.text.setTransform(-123.8,-14.55);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.098)").s().p("Az5CXIAAktMAnzAAAIAAEtg");
	this.shape.setTransform(0,1.45);

	this.instance = new lib.CachedBmp_89();
	this.instance.setTransform(-124.35,11.45,0.5,0.5);

	this.instance_1 = new lib.CachedBmp_90();
	this.instance_1.setTransform(-127.4,-13.7,0.5,0.5);

	this.instance_2 = new lib.CachedBmp_91();
	this.instance_2.setTransform(-124.35,11.45,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape},{t:this.text}]}).to({state:[{t:this.instance_1},{t:this.text},{t:this.instance}]},1).to({state:[{t:this.instance_1},{t:this.text},{t:this.instance_2}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-127.4,-16.5,255,33.3);


(lib.btn_next_podcast = function(mode,startPosition,loop,reversed) {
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
	this.text = new cjs.Text("EXPLORE THE PODCAST", "normal 400 18px 'Inter'", "#FFFFFF");
	this.text.lineHeight = 28;
	this.text.lineWidth = 247;
	this.text.parent = this;
	this.text.setTransform(-123.8,-14.55);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.098)").s().p("Az5CXIAAktMAnzAAAIAAEtg");
	this.shape.setTransform(0,1.45);

	this.instance = new lib.CachedBmp_85();
	this.instance.setTransform(-123.35,11.45,0.5,0.5);

	this.instance_1 = new lib.CachedBmp_90();
	this.instance_1.setTransform(-127.4,-13.7,0.5,0.5);

	this.instance_2 = new lib.CachedBmp_87();
	this.instance_2.setTransform(-123.35,11.45,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape},{t:this.text}]}).to({state:[{t:this.instance_1},{t:this.text},{t:this.instance}]},1).to({state:[{t:this.instance_1},{t:this.text},{t:this.instance_2}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-127.4,-16.5,255,33.3);


(lib.btn_next_idea = function(mode,startPosition,loop,reversed) {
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
	this.text = new cjs.Text("EXPLORE IDEA OF STORY", "normal 400 18px 'Inter'", "#FFFFFF");
	this.text.lineHeight = 28;
	this.text.lineWidth = 247;
	this.text.parent = this;
	this.text.setTransform(-123.8,-14.55);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.098)").s().p("Az5CXIAAktMAnzAAAIAAEtg");
	this.shape.setTransform(0,1.45);

	this.instance = new lib.CachedBmp_81();
	this.instance.setTransform(-124,11.45,0.5,0.5);

	this.instance_1 = new lib.CachedBmp_90();
	this.instance_1.setTransform(-127.4,-13.7,0.5,0.5);

	this.instance_2 = new lib.CachedBmp_83();
	this.instance_2.setTransform(-124,11.45,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape},{t:this.text}]}).to({state:[{t:this.instance_1},{t:this.text},{t:this.instance}]},1).to({state:[{t:this.instance_1},{t:this.text},{t:this.instance_2}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-127.4,-16.5,255,33.3);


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

	this.instance = new lib.CachedBmp_79();
	this.instance.setTransform(-303.1,-38.2,0.5,0.5);

	this.instance_1 = new lib.CachedBmp_78();
	this.instance_1.setTransform(-274.55,26.05,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape},{t:this.text}]}).to({state:[{t:this.instance_1},{t:this.instance},{t:this.text}]},1).to({state:[{t:this.shape_1},{t:this.shape},{t:this.text}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-303.1,-51.7,606.2,104.5);


(lib.btn_link_hover = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.CachedBmp_77();
	this.instance.setTransform(-32,-32,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-32,-32,64,64);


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

	this.instance = new lib.CachedBmp_72();
	this.instance.setTransform(-309.1,-48.85,0.5,0.5);

	this.instance_1 = new lib.CachedBmp_71();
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

	this.instance = new lib.CachedBmp_70();
	this.instance.setTransform(-307.6,-60.5,0.5,0.5);

	this.instance_1 = new lib.CachedBmp_69();
	this.instance_1.setTransform(-289.05,16.55,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape},{t:this.text}]}).to({state:[{t:this.instance_1},{t:this.instance},{t:this.text}]},1).to({state:[{t:this.shape_1},{t:this.shape},{t:this.text}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-307.6,-60.5,615.2,121);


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


(lib.btn_link = function(mode,startPosition,loop,reversed) {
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
	this.instance = new lib.CachedBmp_75();
	this.instance.setTransform(-32,-32,0.5,0.5);

	this.instance_1 = new lib.btn_link_hover();
	this.instance_1.alpha = 0.5;
	new cjs.ButtonHelper(this.instance_1, 0, 1, 1);

	this.instance_2 = new lib.CachedBmp_76();
	this.instance_2.setTransform(-32,-32,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-32,-32,64,64);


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

	this.instance = new lib.CachedBmp_74();
	this.instance.setTransform(-104.25,24.05,0.5,0.5);

	this.instance_1 = new lib.CachedBmp_73();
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
(lib.AuthorPage = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {label_author:19,label_about_author:106,label_idea:183,label_podcast:264};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	this.actionFrames = [34,39,89,103,146,180,221,256,304,309,338];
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
	this.frame_89 = function() {
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn_next_story.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_about_author');
		});
	}
	this.frame_103 = function() {
		var _this = this;
		/*
		Stop a Movie Clip/Video
		Stops the specified movie clip or video.
		*/
		_this.stop();
	}
	this.frame_146 = function() {
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn_prev_author.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_author');
		});
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn_next_idea.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_idea');
		});
	}
	this.frame_180 = function() {
		var _this = this;
		/*
		Stop a Movie Clip/Video
		Stops the specified movie clip or video.
		*/
		_this.stop();
	}
	this.frame_221 = function() {
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn_next_podcast.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_podcast');
		});
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn_prev_author_story.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_about_author');
		});
	}
	this.frame_256 = function() {
		var _this = this;
		/*
		Stop a Movie Clip/Video
		Stops the specified movie clip or video.
		*/
		_this.stop();
	}
	this.frame_304 = function() {
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn_prev_idea.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_idea');
		});
	}
	this.frame_309 = function() {
		var _this = this;
		
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn_link.on('click', function () {
		    /*
		    Opens the URL in a new browser tab without affecting the current page.
		    */
		    window.open('https://www.youtube.com/watch?v=pE2TJMWQiwE', '_blank');
		});
	}
	this.frame_338 = function() {
		var _this = this;
		/*
		Stop a Movie Clip/Video
		Stops the specified movie clip or video.
		*/
		_this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(34).call(this.frame_34).wait(5).call(this.frame_39).wait(50).call(this.frame_89).wait(14).call(this.frame_103).wait(43).call(this.frame_146).wait(34).call(this.frame_180).wait(41).call(this.frame_221).wait(35).call(this.frame_256).wait(48).call(this.frame_304).wait(5).call(this.frame_309).wait(29).call(this.frame_338).wait(71));

	// btn_nav_1
	this.mc_nav = new lib.mc_nav();
	this.mc_nav.name = "mc_nav";
	this.mc_nav.setTransform(56,53);
	this.mc_nav.alpha = 0;
	this.mc_nav._off = true;

	this.timeline.addTween(cjs.Tween.get(this.mc_nav).wait(24).to({_off:false},0).to({alpha:1},15).to({_off:true},305).wait(65));

	// previous
	this.instance = new lib.prev("synched",0);
	this.instance.setTransform(407.4,34.3);
	this.instance.alpha = 0;
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(294).to({_off:false},0).to({alpha:1},10).to({_off:true},35).wait(70));

	// btn_previous
	this.btn_prev_idea = new lib.btn_prev_idea();
	this.btn_prev_idea.name = "btn_prev_idea";
	this.btn_prev_idea.setTransform(487.65,57.85);
	this.btn_prev_idea.alpha = 0;
	this.btn_prev_idea._off = true;
	new cjs.ButtonHelper(this.btn_prev_idea, 0, 1, 2);

	this.timeline.addTween(cjs.Tween.get(this.btn_prev_idea).wait(294).to({_off:false},0).to({alpha:1},10).to({_off:true},35).wait(70));

	// text
	this.instance_1 = new lib.arrow();
	this.instance_1.setTransform(700.75,616.6,0.7108,0.7108,-104.9984);

	this.text = new cjs.Text("Click to listen", "normal 400 24px 'Playfair Display'", "#FFFFFF");
	this.text.lineHeight = 36;
	this.text.lineWidth = 153;
	this.text.parent = this;
	this.text.setTransform(784.15,554.4);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.text},{t:this.instance_1}]},319).to({state:[]},20).to({state:[]},68).wait(2));

	// btn_link
	this.btn_link = new lib.btn_link();
	this.btn_link.name = "btn_link";
	this.btn_link.setTransform(703,350.65);
	new cjs.ButtonHelper(this.btn_link, 0, 1, 2);

	this.instance_2 = new lib.podcast();
	this.instance_2.setTransform(444,189,0.8044,0.8043);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_2},{t:this.btn_link}]},309).to({state:[]},30).to({state:[]},68).wait(2));

	// podcast
	this.instance_3 = new lib.podcast();
	this.instance_3.setTransform(444,189,0.8044,0.8043);
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(309).to({_off:false},0).to({_off:true},30).wait(70));

	// upper_line
	this.instance_4 = new lib.line_1("synched",0);
	this.instance_4.setTransform(1330.45,150.05);
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(284).to({_off:false},0).to({x:746.45},10).to({_off:true},45).wait(70));

	// side_line
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#FFFFFF").ss(5,0,0,3).p("AgJvsIATAAIAAfZIgTAAg");
	this.shape.setTransform(85.05,298.7781,1,0.9563);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AgJPtIAA/ZIATAAIAAfZg");
	this.shape_1.setTransform(85.05,298.7781,1,0.9563);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape_1},{t:this.shape}]},294).to({state:[]},45).wait(70));

	// btm_line
	this.instance_5 = new lib.gp_line_1("synched",0);
	this.instance_5.setTransform(-322,621.15);
	this.instance_5._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(284).to({_off:false},0).to({x:280.8},10).to({_off:true},45).wait(70));

	// masking (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	var mask_graphics_294 = new cjs.Graphics().p("AuiSdMAAAgk5IdFAAMAAAAk5g");

	this.timeline.addTween(cjs.Tween.get(mask).to({graphics:null,x:0,y:0}).wait(294).to({graphics:mask_graphics_294,x:210.325,y:307.475}).wait(115));

	// about_author
	this.instance_6 = new lib.Tween32("synched",0);
	this.instance_6.setTransform(-31,294.75);
	this.instance_6._off = true;

	this.instance_7 = new lib.Tween33("synched",0);
	this.instance_7.setTransform(210.15,294.75);

	var maskedShapeInstanceList = [this.instance_6,this.instance_7];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_6}]},294).to({state:[{t:this.instance_7}]},10).to({state:[]},35).wait(70));
	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(294).to({_off:false},0).to({_off:true,x:210.15},10).wait(105));

	// btn_next
	this.btn_next_podcast = new lib.btn_next_podcast();
	this.btn_next_podcast.name = "btn_next_podcast";
	this.btn_next_podcast.setTransform(499.5,729.9);
	this.btn_next_podcast.alpha = 0.0117;
	this.btn_next_podcast._off = true;
	new cjs.ButtonHelper(this.btn_next_podcast, 0, 1, 2);

	this.timeline.addTween(cjs.Tween.get(this.btn_next_podcast).wait(211).to({_off:false},0).to({x:499.75,alpha:1},10).to({_off:true},36).wait(152));

	// next
	this.instance_8 = new lib.Tween15("synched",0);
	this.instance_8.setTransform(393.2,704.2);
	this.instance_8.alpha = 0;
	this.instance_8._off = true;

	this.instance_9 = new lib.Tween16("synched",0);
	this.instance_9.setTransform(393.2,704.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_8}]},211).to({state:[{t:this.instance_9}]},10).to({state:[]},36).wait(152));
	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(211).to({_off:false},0).to({_off:true,alpha:1},10).wait(188));

	// btn_previous
	this.btn_prev_author_story = new lib.btn_prev_author_story();
	this.btn_prev_author_story.name = "btn_prev_author_story";
	this.btn_prev_author_story.setTransform(499.2,59.8);
	this.btn_prev_author_story.alpha = 0.0117;
	this.btn_prev_author_story._off = true;
	new cjs.ButtonHelper(this.btn_prev_author_story, 0, 1, 2);

	this.timeline.addTween(cjs.Tween.get(this.btn_prev_author_story).wait(211).to({_off:false},0).to({alpha:1},10).to({_off:true},36).wait(152));

	// previous
	this.prev_blurb = new lib.prev_blurb("synched",0);
	this.prev_blurb.name = "prev_blurb";
	this.prev_blurb.setTransform(407.4,34.3);
	this.prev_blurb.alpha = 0;
	this.prev_blurb._off = true;

	this.timeline.addTween(cjs.Tween.get(this.prev_blurb).wait(211).to({_off:false},0).to({alpha:1},10).to({_off:true},36).wait(152));

	// mask_2 (mask)
	var mask_1 = new cjs.Shape();
	mask_1._off = true;
	var mask_1_graphics_211 = new cjs.Graphics().p("A2LcWMAAAg4rMAsXAAAMAAAA4rg");

	this.timeline.addTween(cjs.Tween.get(mask_1).to({graphics:null,x:0,y:0}).wait(211).to({graphics:mask_1_graphics_211,x:504.2,y:384.025}).wait(198));

	// text_2
	this.instance_10 = new lib.Tween31("synched",0);
	this.instance_10.setTransform(504.2,-38);
	this.instance_10._off = true;

	var maskedShapeInstanceList = [this.instance_10];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_1;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(236).to({_off:false},0).to({y:384},10).to({_off:true},11).wait(152));

	// mask_1 (mask)
	var mask_2 = new cjs.Shape();
	mask_2._off = true;
	var mask_2_graphics_226 = new cjs.Graphics().p("A2fcuMAAAg5bMAs/AAAMAAAA5bg");

	this.timeline.addTween(cjs.Tween.get(mask_2).to({graphics:null,x:0,y:0}).wait(226).to({graphics:mask_2_graphics_226,x:176.075,y:388.425}).wait(183));

	// text_1
	this.instance_11 = new lib.Tween28("synched",0);
	this.instance_11.setTransform(186.05,-20);
	this.instance_11._off = true;

	this.instance_12 = new lib.Tween29("synched",0);
	this.instance_12.setTransform(186.05,372.15);

	var maskedShapeInstanceList = [this.instance_11,this.instance_12];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_2;
	}

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_11}]},226).to({state:[{t:this.instance_12}]},10).to({state:[]},21).wait(152));
	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(226).to({_off:false},0).to({_off:true,y:372.15},10).wait(173));

	// mask_3 (mask)
	var mask_3 = new cjs.Shape();
	mask_3._off = true;
	var mask_3_graphics_211 = new cjs.Graphics().p("Az1RYMAAAgivMAnrAAAMAAAAivg");

	this.timeline.addTween(cjs.Tween.get(mask_3).to({graphics:null,x:0,y:0}).wait(211).to({graphics:mask_3_graphics_211,x:785.2,y:294.925}).wait(198));

	// idea_story
	this.instance_13 = new lib.Tween23("synched",0);
	this.instance_13.setTransform(1017.3,289.5);
	this.instance_13._off = true;

	this.instance_14 = new lib.Tween24("synched",0);
	this.instance_14.setTransform(824.4,289.1);

	var maskedShapeInstanceList = [this.instance_13,this.instance_14];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_3;
	}

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_13}]},211).to({state:[{t:this.instance_14}]},10).to({state:[]},36).wait(152));
	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(211).to({_off:false},0).to({_off:true,x:824.4,y:289.1},10).wait(188));

	// upper_line
	this.instance_15 = new lib.line_1("synched",0);
	this.instance_15.setTransform(-329,150.05);
	this.instance_15._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(202).to({_off:false},0).to({x:281},9).to({_off:true},46).wait(152));

	// side_line
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#FFFFFF").ss(5,0,0,3).p("AgJvsIATAAIAAfZIgTAAg");
	this.shape_2.setTransform(937,298.7781,1,0.9563);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AgJPtIAA/ZIATAAIAAfZg");
	this.shape_3.setTransform(937,298.7781,1,0.9563);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape_3},{t:this.shape_2}]},202).to({state:[]},55).wait(152));

	// btm_line
	this.instance_16 = new lib.btm_line_1("synched",0);
	this.instance_16.setTransform(1355,621.15);
	this.instance_16._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_16).wait(202).to({_off:false},0).to({x:745.3},9).to({_off:true},46).wait(152));

	// previous
	this.instance_17 = new lib.prev("synched",0);
	this.instance_17.setTransform(407.4,34.3);
	this.instance_17.alpha = 0;
	this.instance_17._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_17).wait(136).to({_off:false},0).to({alpha:1},10).to({_off:true},35).wait(228));

	// next
	this.instance_18 = new lib.Tween15("synched",0);
	this.instance_18.setTransform(393.2,704.2);
	this.instance_18.alpha = 0;
	this.instance_18._off = true;

	this.instance_19 = new lib.Tween16("synched",0);
	this.instance_19.setTransform(393.2,704.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_18}]},136).to({state:[{t:this.instance_19}]},10).to({state:[]},35).to({state:[]},1).wait(227));
	this.timeline.addTween(cjs.Tween.get(this.instance_18).wait(136).to({_off:false},0).to({_off:true,alpha:1},10).wait(263));

	// btn_previous
	this.btn_prev_author = new lib.btn_prev_author();
	this.btn_prev_author.name = "btn_prev_author";
	this.btn_prev_author.setTransform(479.95,57.85);
	this.btn_prev_author.alpha = 0;
	this.btn_prev_author._off = true;
	new cjs.ButtonHelper(this.btn_prev_author, 0, 1, 2);

	this.timeline.addTween(cjs.Tween.get(this.btn_prev_author).wait(136).to({_off:false},0).to({alpha:1},10).to({_off:true},35).wait(228));

	// btn_next
	this.btn_next_idea = new lib.btn_next_idea();
	this.btn_next_idea.name = "btn_next_idea";
	this.btn_next_idea.setTransform(499.5,729.9);
	this.btn_next_idea.alpha = 0;
	this.btn_next_idea._off = true;
	new cjs.ButtonHelper(this.btn_next_idea, 0, 1, 2);

	this.timeline.addTween(cjs.Tween.get(this.btn_next_idea).wait(136).to({_off:false},0).to({alpha:1},10).to({_off:true},35).wait(228));

	// masking (mask)
	var mask_4 = new cjs.Shape();
	mask_4._off = true;
	var mask_4_graphics_161 = new cjs.Graphics().p("A1DegMAAAg9AMAqHAAAMAAAA9Ag");

	this.timeline.addTween(cjs.Tween.get(mask_4).to({graphics:null,x:0,y:0}).wait(161).to({graphics:mask_4_graphics_161,x:833.525,y:390.75}).wait(20).to({graphics:null,x:0,y:0}).wait(228));

	// text_1
	this.instance_20 = new lib.Tween21("synched",0);
	this.instance_20.setTransform(833.5,2);
	this.instance_20.alpha = 0;
	this.instance_20._off = true;

	this.instance_21 = new lib.Tween22("synched",0);
	this.instance_21.setTransform(833.5,390.75);

	var maskedShapeInstanceList = [this.instance_20,this.instance_21];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_4;
	}

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_20}]},161).to({state:[{t:this.instance_21}]},10).to({state:[]},10).to({state:[]},1).wait(227));
	this.timeline.addTween(cjs.Tween.get(this.instance_20).wait(161).to({_off:false},0).to({_off:true,y:390.75,alpha:1},10).wait(238));

	// masking (mask)
	var mask_5 = new cjs.Shape();
	mask_5._off = true;
	var mask_5_graphics_151 = new cjs.Graphics().p("EAGcAu+MAAAg/YMAtzAAAMAAAA/Yg");

	this.timeline.addTween(cjs.Tween.get(mask_5).to({graphics:null,x:0,y:0}).wait(151).to({graphics:mask_5_graphics_151,x:334.2943,y:300.5785}).wait(30).to({graphics:null,x:0,y:0}).wait(228));

	// text
	this.instance_22 = new lib.Tween19("synched",0);
	this.instance_22.setTransform(524.45,-11.6);
	this.instance_22._off = true;

	this.instance_23 = new lib.Tween20("synched",0);
	this.instance_23.setTransform(524.45,376.85);

	var maskedShapeInstanceList = [this.instance_22,this.instance_23];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_5;
	}

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_22}]},151).to({state:[{t:this.instance_23}]},10).to({state:[]},20).to({state:[]},1).wait(227));
	this.timeline.addTween(cjs.Tween.get(this.instance_22).wait(151).to({_off:false},0).to({_off:true,y:376.85},10).wait(248));

	// upper_line
	this.instance_24 = new lib.line_1("synched",0);
	this.instance_24.setTransform(1330.45,150.05);
	this.instance_24._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_24).wait(126).to({_off:false},0).to({x:746.45},10).to({_off:true},45).wait(228));

	// side_line
	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f().s("#FFFFFF").ss(5,0,0,3).p("AgJvsIATAAIAAfZIgTAAg");
	this.shape_4.setTransform(85.05,298.7781,1,0.9563);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("AgJPtIAA/ZIATAAIAAfZg");
	this.shape_5.setTransform(85.05,298.7781,1,0.9563);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape_5},{t:this.shape_4}]},136).to({state:[]},45).to({state:[]},1).wait(227));

	// btm_line
	this.instance_25 = new lib.gp_line_1("synched",0);
	this.instance_25.setTransform(-322,621.15);
	this.instance_25._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_25).wait(126).to({_off:false},0).to({x:280.8},10).to({_off:true},45).wait(228));

	// masking (mask)
	var mask_6 = new cjs.Shape();
	mask_6._off = true;
	var mask_6_graphics_136 = new cjs.Graphics().p("AuiSdMAAAgk5IdFAAMAAAAk5g");

	this.timeline.addTween(cjs.Tween.get(mask_6).to({graphics:null,x:0,y:0}).wait(136).to({graphics:mask_6_graphics_136,x:210.325,y:307.475}).wait(45).to({graphics:null,x:0,y:0}).wait(228));

	// about_author
	this.instance_26 = new lib.Tween13("synched",0);
	this.instance_26.setTransform(-47.7,294.75);
	this.instance_26._off = true;

	this.instance_27 = new lib.Tween14("synched",0);
	this.instance_27.setTransform(198.65,294.75);

	var maskedShapeInstanceList = [this.instance_26,this.instance_27];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_6;
	}

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_26}]},136).to({state:[{t:this.instance_27}]},10).to({state:[]},35).to({state:[]},1).wait(227));
	this.timeline.addTween(cjs.Tween.get(this.instance_26).wait(136).to({_off:false},0).to({_off:true,x:198.65},10).wait(263));

	// btn_next
	this.btn_next_story = new lib.btn_next_story();
	this.btn_next_story.name = "btn_next_story";
	this.btn_next_story.setTransform(499.5,729.9);
	this.btn_next_story.alpha = 0.0117;
	this.btn_next_story._off = true;
	new cjs.ButtonHelper(this.btn_next_story, 0, 1, 2);

	this.timeline.addTween(cjs.Tween.get(this.btn_next_story).wait(79).to({_off:false},0).to({alpha:1},10).to({_off:true},15).wait(305));

	// next
	this.instance_28 = new lib.next("synched",0);
	this.instance_28.setTransform(394.6,704.95);
	this.instance_28.alpha = 0.0117;
	this.instance_28._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_28).wait(79).to({_off:false},0).to({alpha:1},10).to({_off:true},15).wait(305));

	// image
	this.instance_29 = new lib.Tween7("synched",0);
	this.instance_29.setTransform(776.5,366.45);

	this.instance_30 = new lib.Tween8("synched",0);
	this.instance_30.setTransform(776.5,366.45);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_29}]},79).to({state:[{t:this.instance_30}]},10).to({state:[]},15).to({state:[]},215).wait(90));

	// Frame
	this.instance_31 = new lib.Tween10("synched",0);
	this.instance_31.setTransform(776.5,366.45);

	this.instance_32 = new lib.Tween11("synched",0);
	this.instance_32.setTransform(776.5,366.45);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_31}]},79).to({state:[{t:this.instance_32}]},10).to({state:[]},15).to({state:[]},215).wait(90));

	// masl_2 (mask)
	var mask_7 = new cjs.Shape();
	mask_7._off = true;
	var mask_7_graphics_64 = new cjs.Graphics().p("A+yKvIAA1dMA9lAAAIAAVdg");

	this.timeline.addTween(cjs.Tween.get(mask_7).to({graphics:null,x:0,y:0}).wait(64).to({graphics:mask_7_graphics_64,x:330.075,y:325.375}).wait(40).to({graphics:null,x:0,y:0}).wait(305));

	// text_1
	this.instance_33 = new lib.Tween6("synched",0);
	this.instance_33.setTransform(-124.1,326.25,1,1,0,0,0,-0.1,-0.1);
	this.instance_33._off = true;

	var maskedShapeInstanceList = [this.instance_33];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_7;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_33).wait(64).to({_off:false},0).to({regX:0,regY:0,x:342.7,y:326.35},10).to({_off:true},30).wait(305));

	// mask_1 (mask)
	var mask_8 = new cjs.Shape();
	mask_8._off = true;
	var mask_8_graphics_49 = new cjs.Graphics().p("EggwAK4IAA1wMBBhAAAIAAVwg");

	this.timeline.addTween(cjs.Tween.get(mask_8).to({graphics:null,x:0,y:0}).wait(49).to({graphics:mask_8_graphics_49,x:342.7,y:199.55}).wait(55).to({graphics:null,x:0,y:0}).wait(305));

	// text
	this.instance_34 = new lib.Tween3("synched",0);
	this.instance_34.setTransform(-123.65,199.55);
	this.instance_34._off = true;

	this.instance_35 = new lib.Tween4("synched",0);
	this.instance_35.setTransform(342.7,199.55);

	var maskedShapeInstanceList = [this.instance_34,this.instance_35];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_8;
	}

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_34}]},49).to({state:[{t:this.instance_35}]},10).to({state:[]},45).to({state:[]},186).wait(119));
	this.timeline.addTween(cjs.Tween.get(this.instance_34).wait(49).to({_off:false},0).to({_off:true,x:342.7},10).wait(350));

	// side_line
	this.instance_36 = new lib.Tween1("synched",0);
	this.instance_36.setTransform(85.05,328.95);
	this.instance_36.alpha = 0.0117;
	this.instance_36._off = true;

	this.instance_37 = new lib.Tween2("synched",0);
	this.instance_37.setTransform(85.05,328.95);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_36}]},39).to({state:[{t:this.instance_37}]},10).to({state:[]},55).to({state:[]},175).wait(130));
	this.timeline.addTween(cjs.Tween.get(this.instance_36).wait(39).to({_off:false},0).to({_off:true,alpha:1},10).wait(360));

	// mask_1 (mask)
	var mask_9 = new cjs.Shape();
	mask_9._off = true;
	mask_9.graphics.p("A2/DeIAAm7MAt+AAAIAAG7g");
	mask_9.setTransform(845.85,57.075);

	// others
	this.instance_38 = new lib.title("synched",0);
	this.instance_38.setTransform(845.85,106.15);

	this.instance_39 = new lib.Tween9("synched",0);
	this.instance_39.setTransform(845.85,57.05);
	this.instance_39._off = true;

	var maskedShapeInstanceList = [this.instance_38,this.instance_39];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_9;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_38).to({_off:true,y:57.05},19).wait(390));
	this.timeline.addTween(cjs.Tween.get(this.instance_39).to({_off:false},19).wait(87).to({y:104.05},0).to({y:57.05},15).wait(62).to({y:102.05},0).to({y:57.05},15).wait(66).to({y:102.05},0).to({y:57.05},15).to({_off:true},128).wait(2));

	// btn_sound
	this.player0 = new lib.AudioPlayer();
	this.player0.name = "player0";
	this.player0.setTransform(965.5,721.4);
	this.player0._off = true;

	this.timeline.addTween(cjs.Tween.get(this.player0).wait(19).to({_off:false},0).wait(15).to({_off:true},373).wait(2));

	// Background
	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f().s("rgba(255,255,255,0)").ss(1,1,1).p("EhQpg8uMChTAAAIAAAZEBQqA7qIAABFMihTAAAIAAhF");
	this.shape_6.setTransform(508.65,386.2);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#000000").s().p("EhP/A8AMAAAh3/MCf/AAAMAAAB3/g");
	this.shape_7.setTransform(512,384);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_7},{t:this.shape_6}]}).to({state:[]},407).wait(2));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(-122.3,0,1782.7,775.9);
// library properties:
lib.properties = {
	id: '2AFD23D0018D244996F5463842A76417',
	width: 1024,
	height: 768,
	fps: 30,
	color: "#FFFFFF",
	opacity: 1.00,
	webfonts: {},
	manifest: [
		{src:"images/Author Page_atlas_1.png", id:"Author Page_atlas_1"},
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
an.compositions['2AFD23D0018D244996F5463842A76417'] = {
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