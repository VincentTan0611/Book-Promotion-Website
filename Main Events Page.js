(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.webFontTxtInst = {}; 
var loadedTypekitCount = 0;
var loadedGoogleCount = 0;
var gFontsUpdateCacheList = [];
var tFontsUpdateCacheList = [];
lib.ssMetadata = [
		{name:"Main Events Page_atlas_1", frames: [[0,0,1408,768],[0,770,1408,768]]},
		{name:"Main Events Page_atlas_2", frames: [[0,0,1408,768],[0,770,1408,768]]},
		{name:"Main Events Page_atlas_3", frames: [[0,0,1408,768],[0,770,1408,768]]},
		{name:"Main Events Page_atlas_4", frames: [[0,0,1408,768],[0,770,1408,768]]},
		{name:"Main Events Page_atlas_5", frames: [[0,0,1408,768],[0,770,1408,768]]},
		{name:"Main Events Page_atlas_6", frames: [[0,0,1408,768],[0,770,1408,768]]},
		{name:"Main Events Page_atlas_7", frames: [[0,1540,1316,232],[0,1774,1230,242],[0,0,1408,768],[0,770,1408,768],[1410,0,512,512]]},
		{name:"Main Events Page_atlas_8", frames: [[0,1973,1183,2],[1951,1434,71,50],[576,1826,115,115],[1247,1873,316,2],[1247,1877,316,2],[832,394,331,77],[0,210,1212,182],[0,1981,1103,2],[832,473,318,2],[1247,1869,318,2],[1247,1800,327,67],[1247,1930,432,2],[796,1800,449,171],[0,0,1176,208],[0,1985,1054,2],[0,1977,1145,2],[308,1826,266,53],[0,1788,306,178],[832,478,410,476],[1244,478,410,476],[0,872,410,476],[796,1434,383,364],[1656,478,362,476],[1181,1434,383,364],[412,872,410,476],[1566,1434,383,364],[434,1350,360,474],[824,956,410,476],[1214,0,416,476],[1632,0,416,476],[1236,956,405,476],[0,394,414,476],[1643,956,405,476],[416,394,414,476],[1576,1800,128,128],[0,1350,432,436],[1706,1800,128,128],[1836,1800,128,128]]}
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



(lib.CachedBmp_68 = function() {
	this.initialize(ss["Main Events Page_atlas_7"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_67 = function() {
	this.initialize(ss["Main Events Page_atlas_8"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_66 = function() {
	this.initialize(ss["Main Events Page_atlas_8"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_65 = function() {
	this.initialize(ss["Main Events Page_atlas_8"]);
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_60 = function() {
	this.initialize(ss["Main Events Page_atlas_8"]);
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_58 = function() {
	this.initialize(ss["Main Events Page_atlas_8"]);
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_59 = function() {
	this.initialize(ss["Main Events Page_atlas_8"]);
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_56 = function() {
	this.initialize(ss["Main Events Page_atlas_8"]);
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_55 = function() {
	this.initialize(ss["Main Events Page_atlas_8"]);
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_54 = function() {
	this.initialize(ss["Main Events Page_atlas_8"]);
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_52 = function() {
	this.initialize(ss["Main Events Page_atlas_8"]);
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_53 = function() {
	this.initialize(ss["Main Events Page_atlas_8"]);
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_50 = function() {
	this.initialize(ss["Main Events Page_atlas_8"]);
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_49 = function() {
	this.initialize(ss["Main Events Page_atlas_8"]);
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_48 = function() {
	this.initialize(ss["Main Events Page_atlas_8"]);
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_47 = function() {
	this.initialize(ss["Main Events Page_atlas_8"]);
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_46 = function() {
	this.initialize(ss["Main Events Page_atlas_7"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_45 = function() {
	this.initialize(ss["Main Events Page_atlas_8"]);
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_44 = function() {
	this.initialize(ss["Main Events Page_atlas_8"]);
	this.gotoAndStop(16);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_43 = function() {
	this.initialize(ss["Main Events Page_atlas_8"]);
	this.gotoAndStop(17);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_42 = function() {
	this.initialize(ss["Main Events Page_atlas_8"]);
	this.gotoAndStop(18);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_41 = function() {
	this.initialize(ss["Main Events Page_atlas_8"]);
	this.gotoAndStop(19);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_40 = function() {
	this.initialize(ss["Main Events Page_atlas_8"]);
	this.gotoAndStop(20);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_39 = function() {
	this.initialize(ss["Main Events Page_atlas_8"]);
	this.gotoAndStop(21);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_37 = function() {
	this.initialize(ss["Main Events Page_atlas_8"]);
	this.gotoAndStop(22);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_36 = function() {
	this.initialize(ss["Main Events Page_atlas_8"]);
	this.gotoAndStop(23);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_34 = function() {
	this.initialize(ss["Main Events Page_atlas_8"]);
	this.gotoAndStop(24);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_33 = function() {
	this.initialize(ss["Main Events Page_atlas_8"]);
	this.gotoAndStop(25);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_38 = function() {
	this.initialize(ss["Main Events Page_atlas_8"]);
	this.gotoAndStop(26);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_31 = function() {
	this.initialize(ss["Main Events Page_atlas_8"]);
	this.gotoAndStop(27);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_30 = function() {
	this.initialize(ss["Main Events Page_atlas_8"]);
	this.gotoAndStop(28);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_29 = function() {
	this.initialize(ss["Main Events Page_atlas_8"]);
	this.gotoAndStop(29);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_28 = function() {
	this.initialize(ss["Main Events Page_atlas_8"]);
	this.gotoAndStop(30);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_27 = function() {
	this.initialize(ss["Main Events Page_atlas_8"]);
	this.gotoAndStop(31);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_26 = function() {
	this.initialize(ss["Main Events Page_atlas_8"]);
	this.gotoAndStop(32);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_25 = function() {
	this.initialize(ss["Main Events Page_atlas_8"]);
	this.gotoAndStop(33);
}).prototype = p = new cjs.Sprite();



(lib.arrow = function() {
	this.initialize(ss["Main Events Page_atlas_8"]);
	this.gotoAndStop(34);
}).prototype = p = new cjs.Sprite();



(lib.Blueprint = function() {
	this.initialize(ss["Main Events Page_atlas_8"]);
	this.gotoAndStop(35);
}).prototype = p = new cjs.Sprite();



(lib.Image_fx1 = function() {
	this.initialize(ss["Main Events Page_atlas_1"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.Image_fx10 = function() {
	this.initialize(ss["Main Events Page_atlas_1"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.Image_fx11 = function() {
	this.initialize(ss["Main Events Page_atlas_2"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.Image_fx2 = function() {
	this.initialize(ss["Main Events Page_atlas_2"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.Image_fx3 = function() {
	this.initialize(ss["Main Events Page_atlas_3"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.Image_fx4 = function() {
	this.initialize(ss["Main Events Page_atlas_3"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.Image_fx5 = function() {
	this.initialize(ss["Main Events Page_atlas_4"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.Image_fx6 = function() {
	this.initialize(ss["Main Events Page_atlas_4"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.Image_fx7 = function() {
	this.initialize(ss["Main Events Page_atlas_5"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.Image_fx8 = function() {
	this.initialize(ss["Main Events Page_atlas_5"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.Image_fx9 = function() {
	this.initialize(ss["Main Events Page_atlas_6"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.Image_fx = function() {
	this.initialize(ss["Main Events Page_atlas_6"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.imaginationroomjpgcopy = function() {
	this.initialize(ss["Main Events Page_atlas_7"]);
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.liftarea = function() {
	this.initialize(ss["Main Events Page_atlas_7"]);
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.nav_bar = function() {
	this.initialize(ss["Main Events Page_atlas_8"]);
	this.gotoAndStop(36);
}).prototype = p = new cjs.Sprite();



(lib.pin = function() {
	this.initialize(ss["Main Events Page_atlas_7"]);
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.sound = function() {
	this.initialize(ss["Main Events Page_atlas_8"]);
	this.gotoAndStop(37);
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


(lib.mc_room_14 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("The lava room where furniture float and floor is the lava. Chaos erupts when Helix attacks but is killed by Henry. Aidan then reveals painful truths about his past and involvement. In the final showdown, Henry tries to kill Georgia, but she fights back, stabbing him and sending him into the lava.", "normal 400 8px 'Inter'");
	this.text.lineHeight = 12;
	this.text.lineWidth = 156;
	this.text.parent = this;
	this.text.setTransform(-78,-49.95);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.mc_room_14, new cjs.Rectangle(-80,-51.9,160.1,103.9), null);


(lib.mc_room_13 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("Saffron and Atlas fight against Lightman’s control, navigating narrow maintenance paths and old system panels. They work to override the escape room’s systems while a fire spreads through the building. Atlas falters under pressure, but Saffron pushes forward to save the other players, especially her own sister, Georgia.", "normal 400 8px 'Inter'");
	this.text.lineHeight = 12;
	this.text.lineWidth = 158;
	this.text.parent = this;
	this.text.setTransform(-79.1,-49.3);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.mc_room_13, new cjs.Rectangle(-81.1,-51.3,162.3,102.6), null);


(lib.mc_room_12 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("Players must provide the correct answers to win—but chaos, confusion, and emotional tension cause them to fail. In the panic, Joey loses a foot to a ventilation fan, and the group scatters as Helix hunts them with a knife, ending with Millie’s sudden, tragic death.", "normal 400 8px 'Inter'");
	this.text.lineHeight = 12;
	this.text.lineWidth = 151;
	this.text.parent = this;
	this.text.setTransform(-75.5,-43.05);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.mc_room_12, new cjs.Rectangle(-77.5,-45,155.1,90.1), null);


(lib.mc_room_11 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("Saffron tries to destroy Lightman’s AI by smashing its hardware. Though she damages part of the mainframe, Lightman’s offsite backup keeps him running. As gas leaks into the room, Saffron is overwhelmed and passes out, her sabotage attempt falling short.", "normal 400 8px 'Inter'");
	this.text.lineHeight = 12;
	this.text.lineWidth = 147;
	this.text.parent = this;
	this.text.setTransform(-73.5,-43.05);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.mc_room_11, new cjs.Rectangle(-75.5,-45,151.1,90.1), null);


(lib.mc_room_10 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("A room that mimics innocent childhood, turned eerie. In a twisted playground of fake trees and a ball pit, Helix attempts to strangle Henry but Georgia stops him quickly, triggering a wave of dark revelations—including Helix’s dark past and buried secrets among the group.", "normal 400 8px 'Inter'");
	this.text.lineHeight = 12;
	this.text.lineWidth = 153;
	this.text.parent = this;
	this.text.setTransform(-76.25,-47.3);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.mc_room_10, new cjs.Rectangle(-78.2,-49.3,156.5,90.19999999999999), null);


(lib.mc_room_9 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("The players find Atlas trapped inside an overheated elevator as the temperature dangerously rises. The corridor is hot and tense, and Lightman uses the lift to manipulate control. The humid and hot air starts to burn their skin as they plan to escape from the lift fast.", "normal 400 8px 'Inter'");
	this.text.lineHeight = 12;
	this.text.lineWidth = 148;
	this.text.parent = this;
	this.text.setTransform(-72.7,-47.3);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.mc_room_9, new cjs.Rectangle(-74.7,-49.3,151.8,102.6), null);


(lib.mc_room_8 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("The players must climb a 3D cube structure to find 13 hidden snakes within 10 minutes. Sudden blackout periods increase the danger, making the climb even riskier. During one blackout, Olympia is found murdered—stabbed with her own heel between the cubes.", "normal 400 8px 'Inter'");
	this.text.lineHeight = 12;
	this.text.lineWidth = 152;
	this.text.parent = this;
	this.text.setTransform(-76,-43.05);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.mc_room_8, new cjs.Rectangle(-78,-45,156.1,90.1), null);


(lib.mc_room_7 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("The group faces a shifting labyrinth under pressure, where Olympia is reluctantly left behind due to an injury. Georgia and Millie take charge, guiding the others through confusing paths and time-sensitive decisions while tensions rise. The maze is not a test of logic, but loyalty.", "normal 400 8px 'Inter'");
	this.text.lineHeight = 12;
	this.text.lineWidth = 144;
	this.text.parent = this;
	this.text.setTransform(-71.8,-51.05);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.mc_room_7, new cjs.Rectangle(-73.8,-53,147.6,106.1), null);


(lib.mc_room_6 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("Tension still lingers as Olympia is seen secretly taking two white pills from her lipstick tube. Just as they begin to catch their breath, Helix reappears without warning, his calm presence unsettling everyone and the game is far from over.", "normal 400 8px 'Inter'");
	this.text.lineHeight = 12;
	this.text.lineWidth = 145;
	this.text.parent = this;
	this.text.setTransform(-72.5,-46.05);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.mc_room_6, new cjs.Rectangle(-74.5,-48,149.1,96.1), null);


(lib.mc_room_5 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("The players had to navigate a dark, foul-smelling passage with flickering lights, rising heat, and slick floors. Every player felt disgusted but the smelly atmosphere, slime covered the thick walls, making it difficult to pass through.", "normal 400 8px 'Inter'");
	this.text.lineHeight = 12;
	this.text.lineWidth = 150;
	this.text.parent = this;
	this.text.setTransform(-74.75,-46.05);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.mc_room_5, new cjs.Rectangle(-76.7,-48,153.5,96.1), null);


(lib.mc_room_4 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("Players must carefully guide a metal loop along a twisting wire without touching it, while the wire moves and rises. Each mistake sends a painful jolt, increasing their risk of injury. The room tests steady hands, focus, and nerve under pressure.", "normal 400 8px 'Inter'");
	this.text.lineHeight = 11;
	this.text.lineWidth = 146;
	this.text.parent = this;
	this.text.setTransform(-73.05,-46.05);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.mc_room_4, new cjs.Rectangle(-75,-48,150.1,96.1), null);


(lib.mc_room_3 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("The ball pit rises as players scramble to find four hidden keys, the soft balls shifting unpredictably beneath them. Meanwhile, the walls slowly close in, threatening to suffocate anyone who lingers. Tension mounts as the space tightens, ready to crush the players.", "normal 400 8px 'Inter'");
	this.text.lineHeight = 12;
	this.text.lineWidth = 143;
	this.text.parent = this;
	this.text.setTransform(-71.3,-46.05);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.mc_room_3, new cjs.Rectangle(-73.3,-48,146.7,96.1), null);


(lib.mc_room_2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("The dark hallway reeks of damp and oil, with leaking pipes, flickering lights, and slick floors. As heat and noise build, panic spreads—except for Georgia, who stays calm and focused. Every step forward feels like a test of endurance and composure.", "normal 400 8px 'Inter'");
	this.text.lineHeight = 12;
	this.text.lineWidth = 153;
	this.text.parent = this;
	this.text.setTransform(-76.35,-46.05);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.mc_room_2, new cjs.Rectangle(-78.3,-48,156.7,96.1), null);


(lib.mc_room_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("The players gather expecting a prank by Saffron, unaware they're entering a deadly escape room. Helix is missing, and Atlas introduces the rules. The doors lock, tension rises among the participants and the game officially begins.", "normal 400 8px 'Inter'");
	this.text.lineHeight = 12;
	this.text.lineWidth = 148;
	this.text.parent = this;
	this.text.setTransform(-73.85,-44.75);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.mc_room_1, new cjs.Rectangle(-75.8,-46.7,151.7,93.5), null);


(lib.gp_text_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("Level 1", "normal 700 31px 'Playfair Display'", "#FFFFFF");
	this.text.textAlign = "right";
	this.text.lineHeight = 46;
	this.text.lineWidth = 102;
	this.text.parent = this;
	this.text.setTransform(51.2,-21.85);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-53.2,-23.8,106.4,47.7);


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
	this.text = new cjs.Text("Level 2", "normal 700 31px 'Playfair Display'", "#FFFFFF");
	this.text.textAlign = "right";
	this.text.lineHeight = 46;
	this.text.lineWidth = 100;
	this.text.parent = this;
	this.text.setTransform(50,-21.85);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-52,-23.8,104,47.7);


(lib.gp_room_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.Image_fx1();
	this.instance.setTransform(-70.45,-42.95,0.1001,0.1118);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-70.4,-42.9,140.9,85.9);


(lib.gp_blueprint = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.Blueprint();
	this.instance.setTransform(-255.6,-255.1,1.1835,1.1703);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-255.6,-255.1,511.29999999999995,510.29999999999995);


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

	this.instance = new lib.CachedBmp_68();
	this.instance.setTransform(-329.1,-56.85,0.5,0.5);

	this.instance_1 = new lib.CachedBmp_67();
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


(lib.btn_pin = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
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
	this.shape.graphics.f().s("rgba(255,255,255,0)").ss(0.1,0,0,3).p("AAwAAQAAAUgOANQgPAPgTAAQgTAAgOgPQgOgNAAgUQAAgSAOgOQAOgPATAAQATAAAPAPQAOAOAAASg");
	this.shape.setTransform(0.0002,-5.8638,1.1407,1.1357);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("rgba(0,0,0,0.047)").s().p("AggAhQgOgNgBgUQABgSAOgOQAOgPASAAQATAAAOAPQAOAOABASQgBAUgOANQgOAOgTABQgSgBgOgOg");
	this.shape_1.setTransform(0.0002,-5.8638,1.1407,1.1357);

	this.instance = new lib.pin();
	this.instance.setTransform(-20,-20,0.0781,0.0781);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance,p:{scaleX:0.0781,scaleY:0.0781,x:-20,y:-20}},{t:this.shape_1,p:{scaleX:1.1407,scaleY:1.1357,x:0.0002,y:-5.8638}},{t:this.shape,p:{scaleX:1.1407,scaleY:1.1357,x:0.0002,y:-5.8638}}]}).to({state:[{t:this.instance,p:{scaleX:0.0976,scaleY:0.0976,x:-24.5,y:-29.5}},{t:this.shape_1,p:{scaleX:1.4259,scaleY:1.4196,x:0.5451,y:-11.7463}},{t:this.shape,p:{scaleX:1.4259,scaleY:1.4196,x:0.5451,y:-11.7463}}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-24.5,-29.5,50,50);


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
	this.instance = new lib.CachedBmp_66();
	this.instance.setTransform(-16.2,-12.05,0.5,0.5);

	this.instance_1 = new lib.sound();
	this.instance_1.setTransform(-18.1,-17.5,0.2734,0.2734);

	this.instance_2 = new lib.CachedBmp_65();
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


(lib.btn_next_level_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("EXPLORE LEVEL 1", "normal 400 18px 'Inter'", "#FFFFFF");
	this.text.lineHeight = 28;
	this.text.lineWidth = 153;
	this.text.parent = this;
	this.text.setTransform(-78.25,-16.75);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("rgba(255,255,255,0)").ss(1,1,0,3).p("As0i7IZpAAIAAF3I5pAAg");
	this.shape.setTransform(0.025,0);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("As0C8IAAl3IZpAAIAAF3g");
	this.shape_1.setTransform(0.025,0);

	this.instance = new lib.CachedBmp_58();
	this.instance.setTransform(-77.9,9,0.5,0.5);

	this.instance_1 = new lib.CachedBmp_59();
	this.instance_1.setTransform(-82.6,-19.25,0.5,0.5);

	this.instance_2 = new lib.CachedBmp_60();
	this.instance_2.setTransform(-77.9,9,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape},{t:this.text}]}).to({state:[{t:this.instance_1},{t:this.text},{t:this.instance}]},1).to({state:[{t:this.instance_1},{t:this.text},{t:this.instance_2}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-83.1,-19.7,166.3,39.5);


(lib.btn_next_level = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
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
p.nominalBounds = new cjs.Rectangle(-19.9,-11.3,65,21.200000000000003);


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

	this.instance = new lib.CachedBmp_56();
	this.instance.setTransform(-303.1,-38.2,0.5,0.5);

	this.instance_1 = new lib.CachedBmp_55();
	this.instance_1.setTransform(-274.55,26.05,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape},{t:this.text}]}).to({state:[{t:this.instance_1},{t:this.instance},{t:this.text}]},1).to({state:[{t:this.shape_1},{t:this.shape},{t:this.text}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-303.1,-51.7,606.2,104.5);


(lib.btn_level_2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("EXPLORE LEVEL 2", "normal 400 18px 'Inter'", "#FFFFFF");
	this.text.textAlign = "right";
	this.text.lineHeight = 28;
	this.text.lineWidth = 158;
	this.text.parent = this;
	this.text.setTransform(77.9,-15.85);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("rgba(255,255,255,0)").ss(5,0,0,3).p("AsXiOIYuAAIAAEdI4uAAg");
	this.shape.setTransform(0,1.65);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AsXCPIAAkcIYvAAIAAEcg");
	this.shape_1.setTransform(0,1.65);

	this.instance = new lib.CachedBmp_52();
	this.instance.setTransform(-77.15,9.4,0.5,0.5);

	this.instance_1 = new lib.CachedBmp_53();
	this.instance_1.setTransform(-81.65,-15.1,0.5,0.5);

	this.instance_2 = new lib.CachedBmp_54();
	this.instance_2.setTransform(-77.15,9.4,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape},{t:this.text}]}).to({state:[{t:this.instance_1},{t:this.text},{t:this.instance}]},1).to({state:[{t:this.instance_1},{t:this.text},{t:this.instance_2}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-82.5,-17.8,164.4,36.2);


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

	this.instance = new lib.CachedBmp_48();
	this.instance.setTransform(-309.1,-48.85,0.5,0.5);

	this.instance_1 = new lib.CachedBmp_47();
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

	this.instance = new lib.CachedBmp_46();
	this.instance.setTransform(-307.6,-60.5,0.5,0.5);

	this.instance_1 = new lib.CachedBmp_45();
	this.instance_1.setTransform(-289.05,16.55,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape},{t:this.text}]}).to({state:[{t:this.instance_1},{t:this.instance},{t:this.text}]},1).to({state:[{t:this.shape_1},{t:this.shape},{t:this.text}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-307.6,-60.5,615.2,121);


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

	this.instance = new lib.CachedBmp_50();
	this.instance.setTransform(-104.25,24.05,0.5,0.5);

	this.instance_1 = new lib.CachedBmp_49();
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
(lib.MainEventsPage = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {label_room_14:275,label_room_13:264,label_room_12:253,label_room_11:242,label_room_10:231,label_room_9:220,label_2_pin:185,label_start_level_1:169,label_room_8:156,label_room_7:145,label_room_6:134,label_room_5:123,label_room_4:112,label_room_3:101,label_room_2:90,label_room_1:79,label_pin:44,label_start_level_2:26};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	this.actionFrames = [34,36,39,44,74,75,89,100,111,122,133,144,155,166,179,185,215,230,241,252,263,274,285,286,308];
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
	this.frame_36 = function() {
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn_next_level_1.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_start_level_1');
		});
	}
	this.frame_39 = function() {
		_this.mc_nav.btn_nav.on('click', function(evt) {
		    evt.stopPropagation(); // Prevent bubbling to parent timelines
		    evt.preventDefault();  // Prevent default behavior, just in case
		
		    // Play the animation inside mc_nav only
		    _this.mc_nav.gotoAndPlay('label_btn_nav');
		});
	}
	this.frame_44 = function() {
		var _this = this;
		stage.enableMouseOver(3); // Enable mouse events
		
		// Looping: when reaching the end of label_pin, go back to the start of label_pin
		this.gotoAndPlay("label_pin"); // Start the looping animation
		
		// Hover IN: play label_room_1
		this.btn_pin_7.addEventListener("mouseover", function() {
		    _this.gotoAndPlay("label_room_8");
		});
		
		// Hover OUT: return to label_pin (loop resumes)
		this.btn_pin_7.addEventListener("mouseout", function() {
		    _this.gotoAndPlay("label_pin");
		});
		var _this = this;
		stage.enableMouseOver(3); // Enable mouse events
		
		// Looping: when reaching the end of label_pin, go back to the start of label_pin
		this.gotoAndPlay("label_pin"); // Start the looping animation
		
		// Hover IN: play label_room_1
		this.btn_pin_6.addEventListener("mouseover", function() {
		    _this.gotoAndPlay("label_room_7");
		});
		
		// Hover OUT: return to label_pin (loop resumes)
		this.btn_pin_6.addEventListener("mouseout", function() {
		    _this.gotoAndPlay("label_pin");
		});
		var _this = this;
		stage.enableMouseOver(3); // Enable mouse events
		
		// Looping: when reaching the end of label_pin, go back to the start of label_pin
		this.gotoAndPlay("label_pin"); // Start the looping animation
		
		// Hover IN: play label_room_1
		this.btn_pin_1.addEventListener("mouseover", function() {
		    _this.gotoAndPlay("label_room_6");
		});
		
		// Hover OUT: return to label_pin (loop resumes)
		this.btn_pin_1.addEventListener("mouseout", function() {
		    _this.gotoAndPlay("label_pin");
		});
		var _this = this;
		stage.enableMouseOver(3); // Enable mouse events
		
		// Looping: when reaching the end of label_pin, go back to the start of label_pin
		this.gotoAndPlay("label_pin"); // Start the looping animation
		
		// Hover IN: play label_room_1
		this.btn_pin_5.addEventListener("mouseover", function() {
		    _this.gotoAndPlay("label_room_5");
		});
		
		// Hover OUT: return to label_pin (loop resumes)
		this.btn_pin_5.addEventListener("mouseout", function() {
		    _this.gotoAndPlay("label_pin");
		});
		var _this = this;
		stage.enableMouseOver(3); // Enable mouse events
		
		// Looping: when reaching the end of label_pin, go back to the start of label_pin
		this.gotoAndPlay("label_pin"); // Start the looping animation
		
		// Hover IN: play label_room_1
		this.btn_pin_4.addEventListener("mouseover", function() {
		    _this.gotoAndPlay("label_room_4");
		});
		
		// Hover OUT: return to label_pin (loop resumes)
		this.btn_pin_4.addEventListener("mouseout", function() {
		    _this.gotoAndPlay("label_pin");
		});
		var _this = this;
		stage.enableMouseOver(3); // Enable mouse events
		
		// Looping: when reaching the end of label_pin, go back to the start of label_pin
		this.gotoAndPlay("label_pin"); // Start the looping animation
		
		// Hover IN: play label_room_1
		this.btn_pin_3.addEventListener("mouseover", function() {
		    _this.gotoAndPlay("label_room_3");
		});
		
		// Hover OUT: return to label_pin (loop resumes)
		this.btn_pin_3.addEventListener("mouseout", function() {
		    _this.gotoAndPlay("label_pin");
		});
		var _this = this;
		stage.enableMouseOver(3); // Enable mouse events
		
		// Looping: when reaching the end of label_pin, go back to the start of label_pin
		this.gotoAndPlay("label_pin"); // Start the looping animation
		
		// Hover IN: play label_room_1
		this.btn_pin_2.addEventListener("mouseover", function() {
		    _this.gotoAndPlay("label_room_2");
		});
		
		// Hover OUT: return to label_pin (loop resumes)
		this.btn_pin_2.addEventListener("mouseout", function() {
		    _this.gotoAndPlay("label_pin");
		});
		var _this = this;
		stage.enableMouseOver(3); // Enable mouse events
		
		// Looping: when reaching the end of label_pin, go back to the start of label_pin
		this.gotoAndPlay("label_pin"); // Start the looping animation
		
		// Hover IN: play label_room_1
		this.btn_pin.addEventListener("mouseover", function() {
		    _this.gotoAndPlay("label_room_1");
		});
		
		// Hover OUT: return to label_pin (loop resumes)
		this.btn_pin.addEventListener("mouseout", function() {
		    _this.gotoAndPlay("label_pin");
		});
	}
	this.frame_74 = function() {
		var _this = this;
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		this.gotoAndPlay('label_pin');
	}
	this.frame_75 = function() {
		var _this = this;
		/*
		Stop a Movie Clip/Video
		Stops the specified movie clip or video.
		*/
		_this.stop();
	}
	this.frame_89 = function() {
		var _this = this;
		/*
		Stop a Movie Clip/Video
		Stops the specified movie clip or video.
		*/
		_this.stop();
	}
	this.frame_100 = function() {
		var _this = this;
		/*
		Stop a Movie Clip/Video
		Stops the specified movie clip or video.
		*/
		_this.stop();
	}
	this.frame_111 = function() {
		var _this = this;
		/*
		Stop a Movie Clip/Video
		Stops the specified movie clip or video.
		*/
		_this.stop();
	}
	this.frame_122 = function() {
		var _this = this;
		/*
		Stop a Movie Clip/Video
		Stops the specified movie clip or video.
		*/
		_this.stop();
	}
	this.frame_133 = function() {
		var _this = this;
		/*
		Stop a Movie Clip/Video
		Stops the specified movie clip or video.
		*/
		_this.stop();
	}
	this.frame_144 = function() {
		var _this = this;
		/*
		Stop a Movie Clip/Video
		Stops the specified movie clip or video.
		*/
		_this.stop();
	}
	this.frame_155 = function() {
		var _this = this;
		/*
		Stop a Movie Clip/Video
		Stops the specified movie clip or video.
		*/
		_this.stop();
	}
	this.frame_166 = function() {
		var _this = this;
		/*
		Stop a Movie Clip/Video
		Stops the specified movie clip or video.
		*/
		_this.stop();
	}
	this.frame_179 = function() {
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn_level_2.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_start_level_2');
		});
	}
	this.frame_185 = function() {
		var _this = this;
		stage.enableMouseOver(3); // Enable mouse events
		
		// Looping: when reaching the end of label_pin, go back to the start of label_pin
		this.gotoAndPlay("label_2_pin"); // Start the looping animation
		
		// Hover IN: play label_room_1
		this.btn_pin_13.addEventListener("mouseover", function() {
		    _this.gotoAndPlay("label_room_14");
		});
		
		// Hover OUT: return to label_pin (loop resumes)
		this.btn_pin_13.addEventListener("mouseout", function() {
		    _this.gotoAndPlay("label_2_pin");
		});
		var _this = this;
		stage.enableMouseOver(3); // Enable mouse events
		
		// Looping: when reaching the end of label_pin, go back to the start of label_pin
		this.gotoAndPlay("label_2_pin"); // Start the looping animation
		
		// Hover IN: play label_room_1
		this.btn_pin_12.addEventListener("mouseover", function() {
		    _this.gotoAndPlay("label_room_13");
		});
		
		// Hover OUT: return to label_pin (loop resumes)
		this.btn_pin_12.addEventListener("mouseout", function() {
		    _this.gotoAndPlay("label_2_pin");
		});
		var _this = this;
		stage.enableMouseOver(3); // Enable mouse events
		
		// Looping: when reaching the end of label_pin, go back to the start of label_pin
		this.gotoAndPlay("label_2_pin"); // Start the looping animation
		
		// Hover IN: play label_room_1
		this.btn_pin_11.addEventListener("mouseover", function() {
		    _this.gotoAndPlay("label_room_12");
		});
		
		// Hover OUT: return to label_pin (loop resumes)
		this.btn_pin_11.addEventListener("mouseout", function() {
		    _this.gotoAndPlay("label_2_pin");
		});
		var _this = this;
		stage.enableMouseOver(3); // Enable mouse events
		
		// Looping: when reaching the end of label_pin, go back to the start of label_pin
		this.gotoAndPlay("label_2_pin"); // Start the looping animation
		
		// Hover IN: play label_room_1
		this.btn_pin_10.addEventListener("mouseover", function() {
		    _this.gotoAndPlay("label_room_11");
		});
		
		// Hover OUT: return to label_pin (loop resumes)
		this.btn_pin_10.addEventListener("mouseout", function() {
		    _this.gotoAndPlay("label_2_pin");
		});
		var _this = this;
		stage.enableMouseOver(3); // Enable mouse events
		
		// Looping: when reaching the end of label_pin, go back to the start of label_pin
		this.gotoAndPlay("label_2_pin"); // Start the looping animation
		
		// Hover IN: play label_room_1
		this.btn_pin_9.addEventListener("mouseover", function() {
		    _this.gotoAndPlay("label_room_10");
		});
		
		// Hover OUT: return to label_pin (loop resumes)
		this.btn_pin_9.addEventListener("mouseout", function() {
		    _this.gotoAndPlay("label_2_pin");
		});
		var _this = this;
		stage.enableMouseOver(3); // Enable mouse events
		
		// Looping: when reaching the end of label_pin, go back to the start of label_pin
		this.gotoAndPlay("label_2_pin"); // Start the looping animation
		
		// Hover IN: play label_room_1
		this.btn_pin_14.addEventListener("mouseover", function() {
		    _this.gotoAndPlay("label_room_9");
		});
		
		// Hover OUT: return to label_pin (loop resumes)
		this.btn_pin_14.addEventListener("mouseout", function() {
		    _this.gotoAndPlay("label_2_pin");
		});
	}
	this.frame_215 = function() {
		var _this = this;
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('label_2_pin');
	}
	this.frame_230 = function() {
		var _this = this;
		/*
		Stop a Movie Clip/Video
		Stops the specified movie clip or video.
		*/
		_this.stop();
	}
	this.frame_241 = function() {
		var _this = this;
		/*
		Stop a Movie Clip/Video
		Stops the specified movie clip or video.
		*/
		_this.stop();
	}
	this.frame_252 = function() {
		var _this = this;
		/*
		Stop a Movie Clip/Video
		Stops the specified movie clip or video.
		*/
		_this.stop();
	}
	this.frame_263 = function() {
		var _this = this;
		/*
		Stop a Movie Clip/Video
		Stops the specified movie clip or video.
		*/
		_this.stop();
	}
	this.frame_274 = function() {
		var _this = this;
		/*
		Stop a Movie Clip/Video
		Stops the specified movie clip or video.
		*/
		_this.stop();
	}
	this.frame_285 = function() {
		var _this = this;
		/*
		Stop a Movie Clip/Video
		Stops the specified movie clip or video.
		*/
		_this.stop();
	}
	this.frame_286 = function() {
		var _this = this;
		/*
		Stop a Movie Clip/Video
		Stops the specified movie clip or video.
		*/
		_this.stop();
	}
	this.frame_308 = function() {
		var _this = this;
		/*
		Stop a Movie Clip/Video
		Stops the specified movie clip or video.
		*/
		_this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(34).call(this.frame_34).wait(2).call(this.frame_36).wait(3).call(this.frame_39).wait(5).call(this.frame_44).wait(30).call(this.frame_74).wait(1).call(this.frame_75).wait(14).call(this.frame_89).wait(11).call(this.frame_100).wait(11).call(this.frame_111).wait(11).call(this.frame_122).wait(11).call(this.frame_133).wait(11).call(this.frame_144).wait(11).call(this.frame_155).wait(11).call(this.frame_166).wait(13).call(this.frame_179).wait(6).call(this.frame_185).wait(30).call(this.frame_215).wait(15).call(this.frame_230).wait(11).call(this.frame_241).wait(11).call(this.frame_252).wait(11).call(this.frame_263).wait(11).call(this.frame_274).wait(11).call(this.frame_285).wait(1).call(this.frame_286).wait(22).call(this.frame_308).wait(144));

	// btn_nav_1
	this.mc_nav = new lib.mc_nav();
	this.mc_nav.name = "mc_nav";
	this.mc_nav.setTransform(56,53);
	this.mc_nav.alpha = 0;
	this.mc_nav._off = true;

	this.timeline.addTween(cjs.Tween.get(this.mc_nav).wait(24).to({_off:false},0).to({alpha:1},15).to({_off:true},287).wait(126));

	// mask_room_14 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	var mask_graphics_275 = new cjs.Graphics().p("AsfIHIAAwNIY/AAIAAQNg");

	this.timeline.addTween(cjs.Tween.get(mask).to({graphics:null,x:0,y:0}).wait(275).to({graphics:mask_graphics_275,x:801.175,y:584.2}).wait(11).to({graphics:null,x:0,y:0}).wait(166));

	// text_room_14
	this.instance = new lib.mc_room_14();
	this.instance.setTransform(801.15,489.2);
	this.instance._off = true;

	var maskedShapeInstanceList = [this.instance];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(275).to({_off:false},0).to({y:585.2},10).to({_off:true},1).wait(166));

	// other_room_14
	this.instance_1 = new lib.Image_fx9();
	this.instance_1.setTransform(729,448,0.102,0.1053);

	this.text = new cjs.Text("Lava Room", "normal 800 15px 'Playfair Display'");
	this.text.textAlign = "center";
	this.text.lineHeight = 23;
	this.text.lineWidth = 130;
	this.text.parent = this;
	this.text.setTransform(799.2,417.05);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text);
	}

	this.instance_2 = new lib.CachedBmp_25();
	this.instance_2.setTransform(684.35,398.7,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_2},{t:this.text},{t:this.instance_1}]},275).to({state:[]},11).to({state:[]},162).wait(4));

	// room_14
	this.btn_pin_13 = new lib.btn_pin();
	this.btn_pin_13.name = "btn_pin_13";
	this.btn_pin_13.setTransform(673.15,591.15);
	this.btn_pin_13._off = true;
	new cjs.ButtonHelper(this.btn_pin_13, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.btn_pin_13).wait(185).to({_off:false},0).to({y:601.15},15).to({y:591.15},15).to({_off:true},84).wait(153));

	// mask_room_13 (mask)
	var mask_1 = new cjs.Shape();
	mask_1._off = true;
	var mask_1_graphics_264 = new cjs.Graphics().p("AsqIBIAAwBIZVAAIAAQBg");

	this.timeline.addTween(cjs.Tween.get(mask_1).to({graphics:null,x:0,y:0}).wait(264).to({graphics:mask_1_graphics_264,x:314.475,y:650.75}).wait(11).to({graphics:null,x:0,y:0}).wait(177));

	// text_room_13
	this.instance_3 = new lib.mc_room_13();
	this.instance_3.setTransform(314.45,554.75);
	this.instance_3._off = true;

	var maskedShapeInstanceList = [this.instance_3];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_1;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(264).to({_off:false},0).to({y:652.75},10).to({_off:true},1).wait(177));

	// other_room_13
	this.instance_4 = new lib.Image_fx10();
	this.instance_4.setTransform(240,515,0.102,0.1053);

	this.text_1 = new cjs.Text("Backstage Panel", "normal 800 15px 'Playfair Display'");
	this.text_1.textAlign = "center";
	this.text_1.lineHeight = 23;
	this.text_1.lineWidth = 130;
	this.text_1.parent = this;
	this.text_1.setTransform(310,485.05);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text_1);
	}

	this.instance_5 = new lib.CachedBmp_26();
	this.instance_5.setTransform(220.95,465.7,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_5},{t:this.text_1},{t:this.instance_4}]},264).to({state:[]},11).to({state:[]},173).wait(4));

	// room_13
	this.btn_pin_12 = new lib.btn_pin();
	this.btn_pin_12.name = "btn_pin_12";
	this.btn_pin_12.setTransform(436.1,568.1);
	this.btn_pin_12._off = true;
	new cjs.ButtonHelper(this.btn_pin_12, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.btn_pin_12).wait(185).to({_off:false},0).to({y:575.1},15).to({y:568.1},15).to({_off:true},84).wait(153));

	// mask_room_12 (mask)
	var mask_2 = new cjs.Shape();
	mask_2._off = true;
	var mask_2_graphics_253 = new cjs.Graphics().p("AsGHDIAAuFIYNAAIAAOFg");

	this.timeline.addTween(cjs.Tween.get(mask_2).to({graphics:null,x:0,y:0}).wait(253).to({graphics:mask_2_graphics_253,x:728.175,y:446.325}).wait(11).to({graphics:null,x:0,y:0}).wait(188));

	// text_room_12
	this.instance_6 = new lib.mc_room_12();
	this.instance_6.setTransform(728.15,345.3);
	this.instance_6._off = true;

	var maskedShapeInstanceList = [this.instance_6];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_2;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(253).to({_off:false},0).to({y:446.3},10).to({_off:true},1).wait(188));

	// other_room_12
	this.instance_7 = new lib.imaginationroomjpgcopy();
	this.instance_7.setTransform(655,311,0.102,0.1053);

	this.text_2 = new cjs.Text("Imagination Room", "normal 800 15px 'Playfair Display'");
	this.text_2.textAlign = "center";
	this.text_2.lineHeight = 23;
	this.text_2.lineWidth = 154;
	this.text_2.parent = this;
	this.text_2.setTransform(723.45,281.05);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text_2);
	}

	this.instance_8 = new lib.CachedBmp_27();
	this.instance_8.setTransform(610.45,261.65,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_8},{t:this.text_2},{t:this.instance_7}]},253).to({state:[]},11).to({state:[]},153).wait(35));

	// room_12
	this.btn_pin_11 = new lib.btn_pin();
	this.btn_pin_11.name = "btn_pin_11";
	this.btn_pin_11.setTransform(597.15,403.1);
	this.btn_pin_11._off = true;
	new cjs.ButtonHelper(this.btn_pin_11, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.btn_pin_11).wait(185).to({_off:false},0).to({y:410.1},15).to({y:403.1},15).to({_off:true},84).wait(153));

	// mask_room_11 (mask)
	var mask_3 = new cjs.Shape();
	mask_3._off = true;
	var mask_3_graphics_242 = new cjs.Graphics().p("AryHDIAAuFIXlAAIAAOFg");

	this.timeline.addTween(cjs.Tween.get(mask_3).to({graphics:null,x:0,y:0}).wait(242).to({graphics:mask_3_graphics_242,x:243.425,y:369.325}).wait(11).to({graphics:null,x:0,y:0}).wait(199));

	// text_room_11
	this.instance_9 = new lib.mc_room_11();
	this.instance_9.setTransform(243.4,270.3);
	this.instance_9._off = true;

	var maskedShapeInstanceList = [this.instance_9];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_3;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(242).to({_off:false},0).to({y:370.3},10).to({_off:true},1).wait(199));

	// other_room_11
	this.instance_10 = new lib.Image_fx11();
	this.instance_10.setTransform(171,235,0.102,0.1053);

	this.text_3 = new cjs.Text("Server Room", "normal 800 15px 'Playfair Display'");
	this.text_3.textAlign = "center";
	this.text_3.lineHeight = 23;
	this.text_3.lineWidth = 130;
	this.text_3.parent = this;
	this.text_3.setTransform(241.55,204);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text_3);
	}

	this.instance_11 = new lib.CachedBmp_28();
	this.instance_11.setTransform(152.5,185.65,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_11},{t:this.text_3},{t:this.instance_10}]},242).to({state:[]},11).to({state:[]},164).wait(35));

	// room_11
	this.btn_pin_10 = new lib.btn_pin();
	this.btn_pin_10.name = "btn_pin_10";
	this.btn_pin_10.setTransform(366.05,240.05);
	this.btn_pin_10._off = true;
	new cjs.ButtonHelper(this.btn_pin_10, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.btn_pin_10).wait(185).to({_off:false},0).to({y:247.05},15).to({y:240.05},15).to({_off:true},84).wait(153));

	// mask_room_10 (mask)
	var mask_4 = new cjs.Shape();
	mask_4._off = true;
	var mask_4_graphics_231 = new cjs.Graphics().p("Ar+IGIAAwMIX9AAIAAQMg");

	this.timeline.addTween(cjs.Tween.get(mask_4).to({graphics:null,x:0,y:0}).wait(231).to({graphics:mask_4_graphics_231,x:708.175,y:370.2}).wait(11).to({graphics:null,x:0,y:0}).wait(210));

	// text_room_10
	this.instance_12 = new lib.mc_room_10();
	this.instance_12.setTransform(709.7,273.65);
	this.instance_12._off = true;

	var maskedShapeInstanceList = [this.instance_12];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_4;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(231).to({_off:false},0).to({y:371.65},10).to({_off:true},1).wait(210));

	// other_room_10
	this.instance_13 = new lib.Image_fx8();
	this.instance_13.setTransform(636,234,0.102,0.1053);

	this.text_4 = new cjs.Text("Playground Room", "normal 800 15px 'Playfair Display'");
	this.text_4.textAlign = "center";
	this.text_4.lineHeight = 23;
	this.text_4.lineWidth = 130;
	this.text_4.parent = this;
	this.text_4.setTransform(706.1,202.95);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text_4);
	}

	this.instance_14 = new lib.CachedBmp_29();
	this.instance_14.setTransform(590.15,184.6,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_14},{t:this.text_4},{t:this.instance_13}]},231).to({state:[]},11).to({state:[]},159).wait(51));

	// room_10
	this.btn_pin_9 = new lib.btn_pin();
	this.btn_pin_9.name = "btn_pin_9";
	this.btn_pin_9.setTransform(577.55,235.05);
	this.btn_pin_9._off = true;
	new cjs.ButtonHelper(this.btn_pin_9, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.btn_pin_9).wait(185).to({_off:false},0).to({y:240.55},15).to({y:235.05},15).to({_off:true},84).wait(153));

	// mask_room_9 (mask)
	var mask_5 = new cjs.Shape();
	mask_5._off = true;
	var mask_5_graphics_220 = new cjs.Graphics().p("ArsIGIAAwLIXZAAIAAQLg");

	this.timeline.addTween(cjs.Tween.get(mask_5).to({graphics:null,x:0,y:0}).wait(220).to({graphics:mask_5_graphics_220,x:793.55,y:308.35}).wait(11).to({graphics:null,x:0,y:0}).wait(221));

	// text_room_9
	this.instance_15 = new lib.mc_room_9();
	this.instance_15.setTransform(795.7,210.85);
	this.instance_15._off = true;

	var maskedShapeInstanceList = [this.instance_15];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_5;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(220).to({_off:false},0).to({y:308.85},10).to({_off:true},1).wait(221));

	// other_room_9
	this.instance_16 = new lib.liftarea();
	this.instance_16.setTransform(723,172,0.102,0.1053);

	this.text_5 = new cjs.Text("Lift Area", "normal 800 15px 'Playfair Display'");
	this.text_5.textAlign = "right";
	this.text_5.lineHeight = 23;
	this.text_5.lineWidth = 62;
	this.text_5.parent = this;
	this.text_5.setTransform(821.15,142.15);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text_5);
	}

	this.instance_17 = new lib.CachedBmp_30();
	this.instance_17.setTransform(677.35,122.8,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_17},{t:this.text_5},{t:this.instance_16}]},220).to({state:[]},11).to({state:[]},147).wait(74));

	// room_9
	this.btn_pin_14 = new lib.btn_pin();
	this.btn_pin_14.name = "btn_pin_14";
	this.btn_pin_14.setTransform(661.05,155.55);
	this.btn_pin_14._off = true;
	new cjs.ButtonHelper(this.btn_pin_14, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.btn_pin_14).wait(185).to({_off:false},0).to({y:163.05},15).to({y:155.55},15).to({_off:true},84).wait(153));

	// btn_prev
	this.btn_level_2 = new lib.btn_level_2();
	this.btn_level_2.name = "btn_level_2";
	this.btn_level_2.setTransform(453.4,59.8,1,1,0,0,0,0,1.2);
	this.btn_level_2.alpha = 0.25;
	this.btn_level_2._off = true;
	new cjs.ButtonHelper(this.btn_level_2, 0, 1, 2);

	this.timeline.addTween(cjs.Tween.get(this.btn_level_2).wait(169).to({_off:false},0).to({alpha:1},10).to({_off:true},120).wait(153));

	// previous
	this.prev_blurb = new lib.prev_blurb("synched",0);
	this.prev_blurb.name = "prev_blurb";
	this.prev_blurb.setTransform(407.4,34.3);
	this.prev_blurb.alpha = 0;
	this.prev_blurb._off = true;

	this.timeline.addTween(cjs.Tween.get(this.prev_blurb).wait(169).to({_off:false},0).to({alpha:1},10).to({_off:true},120).wait(153));

	// mask_1 (mask)
	var mask_6 = new cjs.Shape();
	mask_6._off = true;
	var mask_6_graphics_169 = new cjs.Graphics().p("AoTDuIAAncIQnAAIAAHcg");

	this.timeline.addTween(cjs.Tween.get(mask_6).to({graphics:null,x:0,y:0}).wait(169).to({graphics:mask_6_graphics_169,x:885.05,y:138.45}).wait(130).to({graphics:null,x:0,y:0}).wait(153));

	// text
	this.gp_text = new lib.gp_text_1("synched",0);
	this.gp_text.name = "gp_text";
	this.gp_text.setTransform(1021.05,138.45);
	this.gp_text._off = true;

	var maskedShapeInstanceList = [this.gp_text];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_6;
	}

	this.timeline.addTween(cjs.Tween.get(this.gp_text).wait(169).to({_off:false},0).to({x:885.05},10).to({_off:true},120).wait(153));

	// line
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#FFFFFF").ss(5,0,0,3).p("AgJvsIATAAIAAfZIgTAAg");
	this.shape.setTransform(964.9,135.8061,1,0.1888);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AgJPtIAA/ZIATAAIAAfZg");
	this.shape_1.setTransform(964.9,135.8061,1,0.1888);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape_1},{t:this.shape}]},169).to({state:[{t:this.shape_1},{t:this.shape}]},117).to({state:[]},38).to({state:[]},1).wait(127));

	// blueprint
	this.instance_18 = new lib.gp_blueprint("synched",0);
	this.instance_18.setTransform(499.6,410.1,1,1,180);
	this.instance_18.alpha = 0;
	this.instance_18._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_18).wait(174).to({_off:false},0).to({alpha:1},11).to({_off:true},114).wait(153));

	// mask_room_8 (mask)
	var mask_7 = new cjs.Shape();
	mask_7._off = true;
	var mask_7_graphics_156 = new cjs.Graphics().p("Ar+IGIAAwMIX9AAIAAQMg");

	this.timeline.addTween(cjs.Tween.get(mask_7).to({graphics:null,x:0,y:0}).wait(156).to({graphics:mask_7_graphics_156,x:777.625,y:584.75}).wait(11).to({graphics:null,x:0,y:0}).wait(285));

	// text_room_8
	this.instance_19 = new lib.mc_room_8();
	this.instance_19.setTransform(778.15,480.65);
	this.instance_19._off = true;

	var maskedShapeInstanceList = [this.instance_19];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_7;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_19).wait(156).to({_off:false},0).to({y:584.65},10).to({_off:true},1).wait(285));

	// other_room_8
	this.instance_20 = new lib.Image_fx7();
	this.instance_20.setTransform(705,448,0.102,0.1053);

	this.text_6 = new cjs.Text("Snake & Ladder Room", "normal 800 15px 'Playfair Display'");
	this.text_6.textAlign = "right";
	this.text_6.lineHeight = 23;
	this.text_6.lineWidth = 161;
	this.text_6.parent = this;
	this.text_6.setTransform(854.4,417.3);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text_6);
	}

	this.instance_21 = new lib.CachedBmp_31();
	this.instance_21.setTransform(662.6,399.15,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_21},{t:this.text_6},{t:this.instance_20}]},156).to({state:[]},11).to({state:[]},211).wait(74));

	// room_8
	this.btn_pin_7 = new lib.btn_pin();
	this.btn_pin_7.name = "btn_pin_7";
	this.btn_pin_7.setTransform(651.15,592.1);
	this.btn_pin_7._off = true;
	new cjs.ButtonHelper(this.btn_pin_7, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.btn_pin_7).wait(44).to({_off:false},0).to({y:599.1},15).to({y:592.1},15).to({_off:true},95).wait(283));

	// mask_room_7 (mask)
	var mask_8 = new cjs.Shape();
	mask_8._off = true;
	var mask_8_graphics_145 = new cjs.Graphics().p("ArsILIAAwVIXZAAIAAQVg");

	this.timeline.addTween(cjs.Tween.get(mask_8).to({graphics:null,x:0,y:0}).wait(145).to({graphics:mask_8_graphics_145,x:197.4,y:620.3}).wait(11).to({graphics:null,x:0,y:0}).wait(296));

	// text_room_7
	this.instance_22 = new lib.mc_room_7();
	this.instance_22.setTransform(196.3,525.05);
	this.instance_22._off = true;

	var maskedShapeInstanceList = [this.instance_22];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_8;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_22).wait(145).to({_off:false},0).to({y:624.05},10).to({_off:true},1).wait(296));

	// other_room_7
	this.instance_23 = new lib.Image_fx5();
	this.instance_23.setTransform(123,484,0.102,0.1053);

	this.text_7 = new cjs.Text("Maze Room", "normal 800 15px 'Playfair Display'");
	this.text_7.textAlign = "right";
	this.text_7.lineHeight = 23;
	this.text_7.lineWidth = 82;
	this.text_7.parent = this;
	this.text_7.setTransform(232.25,453.3);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text_7);
	}

	this.instance_24 = new lib.CachedBmp_33();
	this.instance_24.setTransform(118.35,447.55,0.5,0.5);

	this.instance_25 = new lib.CachedBmp_38();
	this.instance_25.setTransform(104.95,435.65,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_25},{t:this.instance_24},{t:this.text_7},{t:this.instance_23}]},145).to({state:[]},11).to({state:[]},222).wait(74));

	// room_7
	this.btn_pin_6 = new lib.btn_pin();
	this.btn_pin_6.name = "btn_pin_6";
	this.btn_pin_6.setTransform(322.05,604.1);
	this.btn_pin_6._off = true;
	new cjs.ButtonHelper(this.btn_pin_6, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.btn_pin_6).wait(44).to({_off:false},0).to({y:610.1},15).to({y:604.1},15).to({_off:true},95).wait(283));

	// mask_room_6 (mask)
	var mask_9 = new cjs.Shape();
	mask_9._off = true;
	var mask_9_graphics_134 = new cjs.Graphics().p("AruHhIAAvBIXdAAIAAPBg");

	this.timeline.addTween(cjs.Tween.get(mask_9).to({graphics:null,x:0,y:0}).wait(134).to({graphics:mask_9_graphics_134,x:724.85,y:470.925}).wait(11).to({graphics:null,x:0,y:0}).wait(307));

	// text_room_6
	this.instance_26 = new lib.mc_room_4();
	this.instance_26.setTransform(724.85,368.4);
	this.instance_26._off = true;

	var maskedShapeInstanceList = [this.instance_26];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_9;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_26).wait(134).to({_off:false},0).to({y:470.9},10).to({_off:true},1).wait(307));

	// other_room_6
	this.instance_27 = new lib.Image_fx4();
	this.instance_27.setTransform(652,334,0.102,0.1053);

	this.text_8 = new cjs.Text("Buzz Wire Room", "normal 800 15px 'Playfair Display'");
	this.text_8.textAlign = "right";
	this.text_8.lineHeight = 23;
	this.text_8.lineWidth = 117;
	this.text_8.parent = this;
	this.text_8.setTransform(778.5,303.75);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text_8);
	}

	this.instance_28 = new lib.CachedBmp_34();
	this.instance_28.setTransform(609.55,285.1,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_28},{t:this.text_8},{t:this.instance_27}]},134).to({state:[]},11).to({state:[]},224).wait(83));

	// room_6
	this.btn_pin_1 = new lib.btn_pin();
	this.btn_pin_1.name = "btn_pin_1";
	this.btn_pin_1.setTransform(599.1,474.1);
	this.btn_pin_1._off = true;
	new cjs.ButtonHelper(this.btn_pin_1, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.btn_pin_1).wait(44).to({_off:false},0).to({y:480.1},15).to({y:474.1},15).to({_off:true},95).wait(283));

	// mask_room_5 (mask)
	var mask_10 = new cjs.Shape();
	mask_10._off = true;
	var mask_10_graphics_123 = new cjs.Graphics().p("Ar/HhIAAvBIX/AAIAAPBg");

	this.timeline.addTween(cjs.Tween.get(mask_10).to({graphics:null,x:0,y:0}).wait(123).to({graphics:mask_10_graphics_123,x:288.325,y:509.175}).wait(11).to({graphics:null,x:0,y:0}).wait(318));

	// text_room_5
	this.instance_29 = new lib.mc_room_5();
	this.instance_29.setTransform(288.3,409.65);
	this.instance_29._off = true;

	var maskedShapeInstanceList = [this.instance_29];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_10;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_29).wait(123).to({_off:false},0).to({y:509.15},10).to({_off:true},1).wait(318));

	// other_room_5
	this.instance_30 = new lib.Image_fx();
	this.instance_30.setTransform(214,373,0.102,0.1053);

	this.text_9 = new cjs.Text("Swamp Corridor", "normal 800 15px 'Playfair Display'");
	this.text_9.textAlign = "right";
	this.text_9.lineHeight = 23;
	this.text_9.lineWidth = 119;
	this.text_9.parent = this;
	this.text_9.setTransform(342.1,342.15);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text_9);
	}

	this.instance_31 = new lib.CachedBmp_36();
	this.instance_31.setTransform(209.2,336.4,0.5,0.5);

	this.instance_32 = new lib.CachedBmp_38();
	this.instance_32.setTransform(195.8,324.5,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_32},{t:this.instance_31},{t:this.text_9},{t:this.instance_30}]},123).to({state:[]},11).to({state:[]},235).wait(83));

	// room_5
	this.btn_pin_5 = new lib.btn_pin();
	this.btn_pin_5.name = "btn_pin_5";
	this.btn_pin_5.setTransform(413,492.95);
	this.btn_pin_5._off = true;
	new cjs.ButtonHelper(this.btn_pin_5, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.btn_pin_5).wait(44).to({_off:false},0).to({y:497.2},15).to({y:492.95},15).to({_off:true},95).wait(283));

	// mask_room_4 (mask)
	var mask_11 = new cjs.Shape();
	mask_11._off = true;
	var mask_11_graphics_112 = new cjs.Graphics().p("EAExAlCIAAvCIXSAAIAAPCg");

	this.timeline.addTween(cjs.Tween.get(mask_11).to({graphics:null,x:0,y:0}).wait(112).to({graphics:mask_11_graphics_112,x:179.525,y:236.975}).wait(11).to({graphics:null,x:0,y:0}).wait(329));

	// text_room_4
	this.instance_33 = new lib.mc_room_6();
	this.instance_33.setTransform(284.5,323.85);
	this.instance_33._off = true;

	var maskedShapeInstanceList = [this.instance_33];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_11;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_33).wait(112).to({_off:false},0).to({y:426.35},10).to({_off:true},1).wait(329));

	// other_room_4
	this.instance_34 = new lib.Image_fx6();
	this.instance_34.setTransform(210,289,0.102,0.1053);

	this.text_10 = new cjs.Text("Rest Area", "normal 800 15px 'Playfair Display'");
	this.text_10.textAlign = "right";
	this.text_10.lineHeight = 23;
	this.text_10.lineWidth = 67;
	this.text_10.parent = this;
	this.text_10.setTransform(311.4,258.6);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text_10);
	}

	this.instance_35 = new lib.CachedBmp_39();
	this.instance_35.setTransform(205.25,252.35,0.5,0.5);

	this.instance_36 = new lib.CachedBmp_38();
	this.instance_36.setTransform(191.85,240.45,0.5,0.5);

	this.instance_37 = new lib.CachedBmp_37();
	this.instance_37.setTransform(191.35,239.95,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_37},{t:this.instance_36},{t:this.instance_35},{t:this.text_10},{t:this.instance_34}]},112).to({state:[]},11).to({state:[]},225).wait(104));

	// room_4
	this.btn_pin_4 = new lib.btn_pin();
	this.btn_pin_4.name = "btn_pin_4";
	this.btn_pin_4.setTransform(409,406.95);
	this.btn_pin_4._off = true;
	new cjs.ButtonHelper(this.btn_pin_4, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.btn_pin_4).wait(44).to({_off:false},0).to({y:414.95},15).to({y:406.95},15).to({_off:true},95).wait(283));

	// mask_room_3 (mask)
	var mask_12 = new cjs.Shape();
	mask_12._off = true;
	var mask_12_graphics_101 = new cjs.Graphics().p("ArcHhIAAvBIW5AAIAAPBg");

	this.timeline.addTween(cjs.Tween.get(mask_12).to({graphics:null,x:0,y:0}).wait(101).to({graphics:mask_12_graphics_101,x:609.475,y:391.525}).wait(11).to({graphics:null,x:0,y:0}).wait(340));

	// text_room_3
	this.instance_38 = new lib.mc_room_3();
	this.instance_38.setTransform(609.45,286.5);
	this.instance_38._off = true;

	var maskedShapeInstanceList = [this.instance_38];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_12;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_38).wait(101).to({_off:false},0).to({y:391.5},10).to({_off:true},1).wait(340));

	// other_room_3
	this.text_11 = new cjs.Text("", "normal 800 15px 'Playfair Display'", "#E0E0E0");
	this.text_11.textAlign = "right";
	this.text_11.lineHeight = 23;
	this.text_11.lineWidth = 100;
	this.text_11.parent = this;
	this.text_11.setTransform(612.1,152.5);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text_11);
	}

	this.instance_39 = new lib.Image_fx3();
	this.instance_39.setTransform(537,255,0.102,0.1053);

	this.text_12 = new cjs.Text("Ball Pit Room", "normal 800 15px 'Playfair Display'");
	this.text_12.textAlign = "right";
	this.text_12.lineHeight = 23;
	this.text_12.lineWidth = 97;
	this.text_12.parent = this;
	this.text_12.setTransform(653.2,224.75);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text_12);
	}

	this.instance_40 = new lib.CachedBmp_40();
	this.instance_40.setTransform(493.95,206.1,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_40},{t:this.text_12},{t:this.instance_39},{t:this.text_11}]},101).to({state:[]},11).to({state:[]},154).wait(186));

	// room_3
	this.btn_pin_3 = new lib.btn_pin();
	this.btn_pin_3.name = "btn_pin_3";
	this.btn_pin_3.setTransform(482.9,260.45);
	this.btn_pin_3._off = true;
	new cjs.ButtonHelper(this.btn_pin_3, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.btn_pin_3).wait(44).to({_off:false},0).to({y:265.95},15).to({y:260.45},15).to({_off:true},95).wait(283));

	// mask_room_2 (mask)
	var mask_13 = new cjs.Shape();
	mask_13._off = true;
	var mask_13_graphics_90 = new cjs.Graphics().p("AsOHhIAAvBIYeAAIAAPBg");

	this.timeline.addTween(cjs.Tween.get(mask_13).to({graphics:null,x:0,y:0}).wait(90).to({graphics:mask_13_graphics_90,x:705.35,y:360.825}).wait(11).to({graphics:null,x:0,y:0}).wait(351));

	// text_room_2
	this.instance_41 = new lib.mc_room_2();
	this.instance_41.setTransform(705.35,257.8);
	this.instance_41._off = true;

	var maskedShapeInstanceList = [this.instance_41];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_13;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_41).wait(90).to({_off:false},0).to({y:363.8},10).to({_off:true},1).wait(351));

	// other_room_2
	this.instance_42 = new lib.Image_fx2();
	this.instance_42.setTransform(631,228,0.102,0.1053);

	this.text_13 = new cjs.Text("Pipe Corridor", "normal 800 15px 'Playfair Display'");
	this.text_13.textAlign = "right";
	this.text_13.lineHeight = 23;
	this.text_13.lineWidth = 98;
	this.text_13.parent = this;
	this.text_13.setTransform(750.65,197.65);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text_13);
	}

	this.instance_43 = new lib.CachedBmp_41();
	this.instance_43.setTransform(588.4,179,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_43},{t:this.text_13},{t:this.instance_42}]},90).to({state:[]},11).to({state:[]},164).wait(187));

	// room_2
	this.btn_pin_2 = new lib.btn_pin();
	this.btn_pin_2.name = "btn_pin_2";
	this.btn_pin_2.setTransform(576,233.6);
	this.btn_pin_2._off = true;
	new cjs.ButtonHelper(this.btn_pin_2, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.btn_pin_2).wait(44).to({_off:false},0).to({y:238},15).to({y:233.6},15).to({_off:true},95).wait(283));

	// mask_room_1 (mask)
	var mask_14 = new cjs.Shape();
	mask_14._off = true;
	var mask_14_graphics_79 = new cjs.Graphics().p("EAv7Ag1IAAunIXuAAIAAOng");

	this.timeline.addTween(cjs.Tween.get(mask_14).to({graphics:null,x:0,y:0}).wait(79).to({graphics:mask_14_graphics_79,x:458.45,y:210.125}).wait(11).to({graphics:null,x:0,y:0}).wait(362));

	// text_room_1
	this.instance_44 = new lib.mc_room_1();
	this.instance_44.setTransform(842.3,274.3);
	this.instance_44._off = true;

	var maskedShapeInstanceList = [this.instance_44];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_14;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_44).wait(79).to({_off:false},0).to({y:375.3},10).to({_off:true},1).wait(362));

	// other_room_1
	this.instance_45 = new lib.CachedBmp_44();
	this.instance_45.setTransform(770.2,202.7,0.5,0.5);

	this.instance_46 = new lib.gp_room_1("synched",0);
	this.instance_46.setTransform(839.75,279.85,1.0194,0.9415);

	this.instance_47 = new lib.CachedBmp_43();
	this.instance_47.setTransform(763.65,235.45,0.5,0.5);

	this.text_14 = new cjs.Text("Prisoner Canteen", "normal 800 15px 'Playfair Display'");
	this.text_14.textAlign = "right";
	this.text_14.lineHeight = 23;
	this.text_14.lineWidth = 127;
	this.text_14.parent = this;
	this.text_14.setTransform(899.05,208.2);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text_14);
	}

	this.instance_48 = new lib.CachedBmp_42();
	this.instance_48.setTransform(725.55,190.3,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_48},{t:this.text_14},{t:this.instance_47},{t:this.instance_46},{t:this.instance_45}]},79).to({state:[]},11).to({state:[]},141).wait(221));

	// room_1
	this.btn_pin = new lib.btn_pin();
	this.btn_pin.name = "btn_pin";
	this.btn_pin.setTransform(714.6,248.6);
	this.btn_pin._off = true;
	new cjs.ButtonHelper(this.btn_pin, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.btn_pin).wait(44).to({_off:false},0).to({y:257.8},15).to({y:248.6},15).to({_off:true},93).wait(285));

	// next
	this.btn_next_level = new lib.btn_next_level("synched",0);
	this.btn_next_level.name = "btn_next_level";
	this.btn_next_level.setTransform(394.3,704.95);
	this.btn_next_level.alpha = 0;
	this.btn_next_level._off = true;

	this.timeline.addTween(cjs.Tween.get(this.btn_next_level).wait(26).to({_off:false},0).to({y:701.75,alpha:1},10).to({_off:true},128).wait(288));

	// btn_next
	this.btn_next_level_1 = new lib.btn_next_level_1();
	this.btn_next_level_1.name = "btn_next_level_1";
	this.btn_next_level_1.setTransform(454,730.75);
	this.btn_next_level_1.alpha = 0;
	this.btn_next_level_1._off = true;
	new cjs.ButtonHelper(this.btn_next_level_1, 0, 1, 2);

	this.timeline.addTween(cjs.Tween.get(this.btn_next_level_1).wait(26).to({_off:false},0).to({y:729.55,alpha:1},10).to({_off:true},128).wait(288));

	// mask_1 (mask)
	var mask_15 = new cjs.Shape();
	mask_15._off = true;
	var mask_15_graphics_26 = new cjs.Graphics().p("AoTDuIAAncIQnAAIAAHcg");

	this.timeline.addTween(cjs.Tween.get(mask_15).to({graphics:null,x:0,y:0}).wait(26).to({graphics:mask_15_graphics_26,x:894.45,y:138.45}).wait(138).to({graphics:null,x:0,y:0}).wait(288));

	// text
	this.instance_49 = new lib.gp_text("synched",0);
	this.instance_49.setTransform(1024.7,138.45);
	this.instance_49._off = true;

	var maskedShapeInstanceList = [this.instance_49];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_15;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_49).wait(26).to({_off:false},0).to({x:890.7},10).to({_off:true},128).wait(288));

	// line
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("#FFFFFF").ss(5,0,0,3).p("AgJvsIATAAIAAfZIgTAAg");
	this.shape_2.setTransform(964.9,135.8061,1,0.1888);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AgJPtIAA/ZIATAAIAAfZg");
	this.shape_3.setTransform(964.9,135.8061,1,0.1888);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape_3},{t:this.shape_2}]},26).to({state:[]},138).to({state:[]},67).wait(221));

	// arrow
	this.text_15 = new cjs.Text("Hover to reveal the events!", "normal 700 12px 'Inter'", "#FFFFFF");
	this.text_15.lineHeight = 21;
	this.text_15.lineWidth = 72;
	this.text_15.parent = this;
	this.text_15.setTransform(72.45,649.3);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_15);
	}

	this.text_16 = new cjs.Text("Tips", "normal 700 12px 'Inter'");
	this.text_16.textAlign = "center";
	this.text_16.lineHeight = 21;
	this.text_16.lineWidth = 38;
	this.text_16.parent = this;
	this.text_16.setTransform(104.85,621.65);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text_16);
	}

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f().s("#FFFFFF").ss(1,1,1).p("AmpihINTAAQA+AAAsAsQAsAsAAA+IAAAXQAAA+gsAsQgsAsg+AAItTAAQg+AAgsgsQgsgsAAg+IAAgXQAAg+AsgsQAsgsA+AAg");
	this.shape_4.setTransform(105.825,627.91,0.475,0.6634);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("AmpCiQg+AAgsgsQgsgsAAg+IAAgXQAAg+AsgsQAsgsA+AAINTAAQA+AAAsAsQAsAsAAA+IAAAXQAAA+gsAsQgsAsg+AAg");
	this.shape_5.setTransform(105.825,627.91,0.475,0.6634);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f().s("#FFFFFF").ss(1,1,1).p("Alin4ILFAAQCWAAAACWIAALFQAACWiWAAIrFAAQiWAAAAiWIAArFQAAiWCWAAg");
	this.shape_6.setTransform(106.55,676.65);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("rgba(50,50,50,0)").s().p("AliH5QiWAAAAiWIAArFQAAiWCWAAILFAAQCWAAAACWIAALFQAACWiWAAg");
	this.shape_7.setTransform(106.55,676.65);

	this.instance_50 = new lib.arrow();
	this.instance_50.setTransform(232.2,679.3,0.4319,0.5095,0,90,-90);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_50},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.text_16},{t:this.text_15}]},43).to({state:[]},35).wait(374));

	// blueprint
	this.gp_blueprint = new lib.gp_blueprint("synched",0);
	this.gp_blueprint.name = "gp_blueprint";
	this.gp_blueprint.setTransform(499.6,410.1);
	this.gp_blueprint.alpha = 0;
	this.gp_blueprint._off = true;

	this.timeline.addTween(cjs.Tween.get(this.gp_blueprint).wait(32).to({_off:false},0).to({alpha:1},10).to({_off:true},123).wait(287));

	// mask_1 (mask)
	var mask_16 = new cjs.Shape();
	mask_16._off = true;
	var mask_16_graphics_0 = new cjs.Graphics().p("A2/DeIAAm7MAt+AAAIAAG7g");
	var mask_16_graphics_44 = new cjs.Graphics().p("A2/DeIAAm7MAt+AAAIAAG7g");
	var mask_16_graphics_89 = new cjs.Graphics().p("A2/DeIAAm7MAt+AAAIAAG7g");
	var mask_16_graphics_174 = new cjs.Graphics().p("A2/DeIAAm7MAt+AAAIAAG7g");
	var mask_16_graphics_189 = new cjs.Graphics().p("A2/DeIAAm7MAt+AAAIAAG7g");

	this.timeline.addTween(cjs.Tween.get(mask_16).to({graphics:mask_16_graphics_0,x:845.85,y:57.075}).wait(44).to({graphics:mask_16_graphics_44,x:845.85,y:57.075}).wait(45).to({graphics:mask_16_graphics_89,x:845.85,y:57.075}).wait(85).to({graphics:mask_16_graphics_174,x:845.85,y:57.075}).wait(15).to({graphics:mask_16_graphics_189,x:845.85,y:57.075}).wait(263));

	// others
	this.instance_51 = new lib.title("synched",0);
	this.instance_51.setTransform(845.85,106.15);

	this.instance_52 = new lib.Tween9("synched",0);
	this.instance_52.setTransform(845.85,57.05);
	this.instance_52._off = true;

	var maskedShapeInstanceList = [this.instance_51,this.instance_52];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_16;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_51).to({_off:true,y:57.05},19).wait(433));
	this.timeline.addTween(cjs.Tween.get(this.instance_52).to({_off:false},19).wait(40).to({startPosition:0},0).wait(30).to({startPosition:0},0).wait(80).to({y:102.05},0).to({y:57.05},15).to({_off:true},115).wait(153));

	// btn_sound
	this.player0 = new lib.AudioPlayer();
	this.player0.name = "player0";
	this.player0.setTransform(965.5,721.4);
	this.player0._off = true;

	this.timeline.addTween(cjs.Tween.get(this.player0).wait(19).to({_off:false},0).wait(15).to({_off:true},286).wait(132));

	// Background
	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f().s("rgba(255,255,255,0)").ss(1,1,1).p("EhQpg8uMChTAAAIAAAUEhPWA8vIhTAAIAAhF");
	this.shape_8.setTransform(508.65,386.2);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#000000").s().p("EhP/A8AMAAAh3/MCf/AAAMAAAB3/g");
	this.shape_9.setTransform(512.3,384);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_9},{t:this.shape_8}]}).to({state:[]},299).to({state:[]},1).wait(152));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,1025.8,775.9);
// library properties:
lib.properties = {
	id: '691331412607B44E8B746CE764A86E95',
	width: 1024,
	height: 768,
	fps: 30,
	color: "#FFFFFF",
	opacity: 1.00,
	webfonts: {},
	manifest: [
		{src:"images/Main Events Page_atlas_1.png", id:"Main Events Page_atlas_1"},
		{src:"images/Main Events Page_atlas_2.png", id:"Main Events Page_atlas_2"},
		{src:"images/Main Events Page_atlas_3.png", id:"Main Events Page_atlas_3"},
		{src:"images/Main Events Page_atlas_4.png", id:"Main Events Page_atlas_4"},
		{src:"images/Main Events Page_atlas_5.png", id:"Main Events Page_atlas_5"},
		{src:"images/Main Events Page_atlas_6.png", id:"Main Events Page_atlas_6"},
		{src:"images/Main Events Page_atlas_7.png", id:"Main Events Page_atlas_7"},
		{src:"images/Main Events Page_atlas_8.png", id:"Main Events Page_atlas_8"},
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
an.compositions['691331412607B44E8B746CE764A86E95'] = {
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