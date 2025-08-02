(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.webFontTxtInst = {}; 
var loadedTypekitCount = 0;
var loadedGoogleCount = 0;
var gFontsUpdateCacheList = [];
var tFontsUpdateCacheList = [];
lib.ssMetadata = [
		{name:"Final Page 2_atlas_1", frames: [[634,0,346,107],[240,109,345,107],[240,0,392,107],[587,109,406,82],[0,0,238,250]]}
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



(lib.CachedBmp_18 = function() {
	this.initialize(ss["Final Page 2_atlas_1"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_14 = function() {
	this.initialize(ss["Final Page 2_atlas_1"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_12 = function() {
	this.initialize(ss["Final Page 2_atlas_1"]);
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.CachedBmp_17 = function() {
	this.initialize(ss["Final Page 2_atlas_1"]);
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.footsteps = function() {
	this.initialize(ss["Final Page 2_atlas_1"]);
	this.gotoAndStop(4);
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
	this.instance = new lib.footsteps();
	this.instance.setTransform(11.1,-121.1,0.663,0.7406,45.6737);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-121.3,-121.1,242.7,242.3);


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
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("rgba(255,255,255,0)").ss(3,0,1).p("AwTi3MAgnAAAIAAFvMggnAAAg");
	this.shape.setTransform(12.9396,-2.05,0.8807,1);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AwTC3IAAltMAgnAAAIAAFtg");
	this.shape_1.setTransform(12.9396,-2.05,0.8807,1);

	this.instance = new lib.footsteps();
	this.instance.setTransform(11.1,-121.1,0.663,0.7406,45.6737);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-121.3,-121.1,242.7,242.3);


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
	this.text = new cjs.Text("Loading...", "normal 400 18px 'Inter'", "#FFFFFF");
	this.text.lineHeight = 28;
	this.text.lineWidth = 97;
	this.text.parent = this;
	this.text.setTransform(-48.25,-13.65);
	if(!lib.properties.webfonts['Inter']) {
		lib.webFontTxtInst['Inter'] = lib.webFontTxtInst['Inter'] || [];
		lib.webFontTxtInst['Inter'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-50.2,-15.6,100.5,31.299999999999997);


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
	this.text = new cjs.Text("Use headphone for the best experience", "normal 400 32px 'Playfair Display'", "#FFFFFF");
	this.text.lineHeight = 47;
	this.text.lineWidth = 559;
	this.text.parent = this;
	this.text.setTransform(-279.3,-22.4);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-281.3,-24.4,562.7,48.8);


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
	this.text = new cjs.Text("Use headphone for the best experience", "normal 400 32px 'Playfair Display'", "#FFFFFF");
	this.text.lineHeight = 47;
	this.text.lineWidth = 559;
	this.text.parent = this;
	this.text.setTransform(-279.3,-29.55);
	if(!lib.properties.webfonts['Playfair Display']) {
		lib.webFontTxtInst['Playfair Display'] = lib.webFontTxtInst['Playfair Display'] || [];
		lib.webFontTxtInst['Playfair Display'].push(this.text);
	}

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-281.3,-31.5,562.7,63.1);


(lib.progress = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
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
	this.shape.graphics.f().s("rgba(255,255,255,0)").ss(3,0,1).p("EgjCgCNMBGFAAAQAyAAAAAyIAAC3QAAAygyAAMhGFAAAQgyAAAAgyIAAi3QAAgyAyAAg");
	this.shape.setTransform(0,0.0353,1,0.7241);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("EgjCACOQgyAAAAgyIAAi3QAAgyAyAAMBGFAAAQAyAAAAAyIAAC3QAAAygyAAg");
	this.shape_1.setTransform(0,0.0353,1,0.7241);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.progress, new cjs.Rectangle(-230.8,-11.7,461.6,23.5), null);


(lib.mc_transition = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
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
	this.shape.graphics.f("#000000").s().p("EhP/A8AMAAAh3/MCf/AAAMAAAB3/g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.mc_transition, new cjs.Rectangle(-512,-384,1024,768), null);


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
	this.instance = new lib.mc_transition();
	this.instance.setTransform(-18.1,0);

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("rgba(51,51,204,0)").ss(1,1,1).p("EBOHg4QIDyAAMAAABwhIjyAAEhR4A4RMAAAhwh");
	this.shape.setTransform(6.025,-23.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-530.1,-385,1061.3000000000002,769);


(lib.Tween39 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.mc_transition();
	this.instance.setTransform(-18.1,0);

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("rgba(51,51,204,0)").ss(1,1,1).p("EBOHg4QIDyAAMAAABwhIjyAAEhR4A4RMAAAhwh");
	this.shape.setTransform(6.025,-23.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-530.1,-385,1061.3000000000002,769);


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
	this.instance = new lib.mc_transition();
	this.instance.setTransform(-18.1,0);

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("rgba(51,51,204,0)").ss(1,1,1).p("EBOHg4QIDyAAMAAABwhIjyAAEhR4A4RMAAAhwh");
	this.shape.setTransform(6.025,-23.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-530.1,-385,1061.3000000000002,769);


(lib.Tween37 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.mc_transition();
	this.instance.setTransform(-18.1,0);

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("rgba(51,51,204,0)").ss(1,1,1).p("EBOHg4QIDyAAMAAABwhIjyAAEhR4A4RMAAAhwh");
	this.shape.setTransform(6.025,-23.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-530.1,-385,1061.3000000000002,769);


(lib.Tween36 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.mc_transition();
	this.instance.setTransform(-18.1,0);

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("rgba(51,51,204,0)").ss(1,1,1).p("EhR4A4RMAAAhwhEBOHg4QIDyAAMAAABwhIjyAA");
	this.shape.setTransform(6.025,-23.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-530.1,-385,1061.3000000000002,769);


// stage content:
(lib.FinalPage2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {label_transition:79};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	this.actionFrames = [72,119];
	// timeline functions:
	this.frame_72 = function() {
		var _this = this;
		
		// Stop the timeline at this frame
		_this.stop();
		
		// Wait 5 seconds, then move to 'label_transition'
		setTimeout(function() {
		    _this.gotoAndPlay('label_transition');
		}, 3000); // 5000 milliseconds = 5 seconds
	}
	this.frame_119 = function() {
		var _this = this;
		/*
		Loads the local HTML file in the same browser tab.
		*/
		window.location.href = 'Final_Homepage.html';
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(72).call(this.frame_72).wait(47).call(this.frame_119).wait(77));

	// Layer_1
	this.instance = new lib.Tween36("synched",0);
	this.instance.setTransform(530.15,1196.15);
	this.instance._off = true;

	this.instance_1 = new lib.Tween37("synched",0);
	this.instance_1.setTransform(530.15,1005.7);
	this.instance_1._off = true;

	this.instance_2 = new lib.Tween38("synched",0);
	this.instance_2.setTransform(530.15,917);
	this.instance_2._off = true;

	this.instance_3 = new lib.Tween39("synched",0);
	this.instance_3.setTransform(530.15,521);
	this.instance_3._off = true;

	this.instance_4 = new lib.Tween40("synched",0);
	this.instance_4.setTransform(530.15,381);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance}]},79).to({state:[{t:this.instance_1}]},10).to({state:[{t:this.instance_2}]},10).to({state:[{t:this.instance_3}]},10).to({state:[{t:this.instance_4}]},10).to({state:[]},1).wait(76));
	this.timeline.addTween(cjs.Tween.get(this.instance).wait(79).to({_off:false},0).to({_off:true,y:1005.7},10).wait(107));
	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(79).to({_off:false},10).to({_off:true,y:917},10).wait(97));
	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(89).to({_off:false},10).to({_off:true,y:521},10).wait(87));
	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(99).to({_off:false},10).to({_off:true,y:381},10).wait(77));

	// footsteps_2
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("rgba(255,255,255,0)").ss(3,0,1).p("Avmi+IfOAAIAAF9I/OAAg");
	this.shape.setTransform(715.65,642.3);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#000000").s().p("AvmC/IAAl9IfOAAIAAF9g");
	this.shape_1.setTransform(715.65,642.3);

	this.instance_5 = new lib.footsteps();
	this.instance_5.setTransform(708.7,525.75,0.663,0.7405,45.6745);

	this.instance_6 = new lib.CachedBmp_12();
	this.instance_6.setTransform(819.2,620.2,0.5,0.5);

	this.instance_7 = new lib.CachedBmp_17();
	this.instance_7.setTransform(802.8,626.25,0.5,0.5);

	this.instance_8 = new lib.footsteps();
	this.instance_8.setTransform(708.7,525.75,0.663,0.7405,45.6745);

	this.instance_9 = new lib.CachedBmp_14();
	this.instance_9.setTransform(846.15,620.2,0.5,0.5);

	this.instance_10 = new lib.CachedBmp_18();
	this.instance_10.setTransform(844.25,620.2,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_5,p:{x:708.7}},{t:this.shape_1,p:{x:715.65,y:642.3}},{t:this.shape,p:{x:715.65,y:642.3}}]},52).to({state:[{t:this.instance_5,p:{x:708.7}},{t:this.shape_1,p:{x:741.85,y:642.3}},{t:this.shape,p:{x:741.85,y:642.3}}]},2).to({state:[{t:this.instance_5,p:{x:708.7}},{t:this.shape_1,p:{x:769.3,y:642.3}},{t:this.shape,p:{x:769.3,y:642.3}}]},2).to({state:[{t:this.instance_5,p:{x:708.7}},{t:this.shape_1,p:{x:792.5,y:646.85}},{t:this.shape,p:{x:792.5,y:646.85}}]},2).to({state:[{t:this.instance_5,p:{x:708.7}},{t:this.shape_1,p:{x:822.9,y:646.85}},{t:this.shape,p:{x:822.9,y:646.85}}]},2).to({state:[{t:this.instance_5,p:{x:708.7}},{t:this.shape_1,p:{x:846.45,y:646.85}},{t:this.shape,p:{x:846.45,y:646.85}}]},2).to({state:[{t:this.instance_5,p:{x:708.7}},{t:this.shape_1,p:{x:873.9,y:646.85}},{t:this.shape,p:{x:873.9,y:646.85}}]},2).to({state:[{t:this.instance_5,p:{x:708.7}},{t:this.shape_1,p:{x:904.25,y:646.85}},{t:this.shape,p:{x:904.25,y:646.85}}]},2).to({state:[{t:this.instance_8},{t:this.instance_7},{t:this.instance_5,p:{x:913.75}},{t:this.instance_6}]},2).to({state:[{t:this.instance_8},{t:this.instance_7},{t:this.instance_5,p:{x:913.75}},{t:this.instance_9}]},2).to({state:[{t:this.instance_8},{t:this.instance_7},{t:this.instance_5,p:{x:913.75}},{t:this.instance_10}]},2).to({state:[{t:this.instance_8},{t:this.instance_7},{t:this.instance_5,p:{x:913.75}},{t:this.instance_10}]},47).to({state:[]},1).wait(76));

	// footsteps
	this.instance_11 = new lib.Tween13("synched",0);
	this.instance_11.setTransform(494.35,646.05);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("rgba(255,255,255,0)").ss(3,0,1).p("At4jPIbxAAIAAGfI7xAAg");
	this.shape_2.setTransform(524.975,641.55);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#000000").s().p("At4DQIAAmfIbxAAIAAGfg");
	this.shape_3.setTransform(524.975,641.55);

	this.instance_12 = new lib.Tween14("synched",0);
	this.instance_12.setTransform(494.35,646.05);
	this.instance_12._off = true;

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f().s("rgba(255,255,255,0)").ss(3,0,1).p("Aq5jZIVzAAIAAGzI1zAAg");
	this.shape_4.setTransform(536.725,641.05);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#000000").s().p("Aq5DaIAAmzIVzAAIAAGzg");
	this.shape_5.setTransform(536.725,641.05);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f().s("rgba(255,255,255,0)").ss(3,0,1).p("AmOjXIMdAAIAAGvIsdAAg");
	this.shape_6.setTransform(580.825,642.775);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#000000").s().p("AmODYIAAmvIMdAAIAAGvg");
	this.shape_7.setTransform(580.825,642.775);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_11}]},34).to({state:[{t:this.instance_12},{t:this.shape_3},{t:this.shape_2}]},2).to({state:[{t:this.instance_12},{t:this.shape_5,p:{x:536.725,y:641.05}},{t:this.shape_4,p:{x:536.725,y:641.05}}]},2).to({state:[{t:this.instance_12},{t:this.shape_5,p:{x:560.775,y:646.4}},{t:this.shape_4,p:{x:560.775,y:646.4}}]},2).to({state:[{t:this.instance_12},{t:this.shape_5,p:{x:591.675,y:646.4}},{t:this.shape_4,p:{x:591.675,y:646.4}}]},2).to({state:[{t:this.instance_12},{t:this.shape_7,p:{x:580.825}},{t:this.shape_6,p:{x:580.825}}]},2).to({state:[{t:this.instance_12},{t:this.shape_7,p:{x:609.725}},{t:this.shape_6,p:{x:609.725}}]},2).to({state:[{t:this.instance_12}]},2).to({state:[{t:this.instance_12}]},2).to({state:[{t:this.instance_12}]},22).to({state:[{t:this.instance_12}]},47).to({state:[]},1).wait(76));
	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(36).to({_off:false},0).wait(2).to({startPosition:0},0).wait(2).to({startPosition:0},0).wait(2).to({startPosition:0},0).wait(2).to({startPosition:0},0).wait(2).to({startPosition:0},0).wait(2).to({startPosition:0},0).wait(2).to({startPosition:0},0).wait(22).to({startPosition:0},0).wait(47).to({startPosition:0},0).to({_off:true},1).wait(76));

	// stroke
	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f().s("#FFFFFF").ss(3,0,1).p("EgjCgCNMBGFAAAQAyAAAAAyIAAC3QAAAygyAAMhGFAAAQgyAAAAgyIAAi3QAAgyAyAAg");
	this.shape_8.setTransform(617.5,695.6353,1,0.7241);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("rgba(255,255,255,0)").s().p("EgjCACOQgyAAAAgyIAAi3QAAgyAyAAMBGFAAAQAyAAAAAyIAAC3QAAAygyAAg");
	this.shape_9.setTransform(617.5,695.6353,1,0.7241);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape_9},{t:this.shape_8}]},34).to({state:[{t:this.shape_9},{t:this.shape_8}]},38).to({state:[{t:this.shape_9},{t:this.shape_8}]},47).to({state:[]},1).wait(76));

	// progress
	this.instance_13 = new lib.progress();
	this.instance_13.setTransform(388.2,695.6,0.0044,1,0,0,0,-229.2,0);
	this.instance_13._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(34).to({_off:false},0).to({regX:-227.5,regY:0.1,scaleX:0.0925,x:388.25,y:695.75},6).wait(5).to({regX:-228.8,regY:0,scaleX:0.0929,x:388.3,y:695.65},0).to({regX:-229.1,scaleX:0.4247,x:388.2},6).wait(5).to({regX:-229,regY:0.1,scaleX:0.4251,y:695.7},0).to({regX:-229.1,scaleX:0.7224,y:695.75},6).wait(5).to({regX:-229,scaleX:0.7225},0).to({regX:-229.1,scaleX:0.9983,x:388.15,y:695.7},5).wait(47).to({_off:true},1).wait(76));

	// progress_bg
	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f().s("#FFFFFF").ss(3,0,1).p("EgjCgCNMBGFAAAQAyAAAAAyIAAC3QAAAygyAAMhGFAAAQgyAAAAgyIAAi3QAAgyAyAAg");
	this.shape_10.setTransform(617.5,695.6353,1,0.7241);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#000000").s().p("EgjCACOQgyAAAAgyIAAi3QAAgyAyAAMBGFAAAQAyAAAAAyIAAC3QAAAygyAAg");
	this.shape_11.setTransform(617.5,695.6353,1,0.7241);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape_11},{t:this.shape_10}]},34).to({state:[{t:this.shape_11},{t:this.shape_10}]},85).to({state:[]},1).wait(76));

	// loading
	this.instance_14 = new lib.Tween8("synched",0);
	this.instance_14.setTransform(434.55,726.5);
	this.instance_14.alpha = 0;
	this.instance_14._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(34).to({_off:false},0).to({alpha:0.6719},6).wait(5).to({alpha:0},0).to({alpha:0.6719},6).wait(5).to({alpha:0},0).to({alpha:0.6719},6).wait(5).to({alpha:0},0).to({alpha:0.6719},5).wait(47).to({startPosition:0},0).to({_off:true},1).wait(76));

	// mask_2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	var mask_graphics_0 = new cjs.Graphics().p("A2/DeIAAm7MAt+AAAIAAG7g");
	var mask_graphics_72 = new cjs.Graphics().p("A2/DeIAAm7MAt+AAAIAAG7g");
	var mask_graphics_119 = new cjs.Graphics().p("A2/DeIAAm7MAt+AAAIAAG7g");

	this.timeline.addTween(cjs.Tween.get(mask).to({graphics:mask_graphics_0,x:845.85,y:57.075}).wait(72).to({graphics:mask_graphics_72,x:845.85,y:57.075}).wait(47).to({graphics:mask_graphics_119,x:845.85,y:57.075}).wait(77));

	// others
	this.instance_15 = new lib.Tween9("synched",0);
	this.instance_15.setTransform(845.85,96.05);

	var maskedShapeInstanceList = [this.instance_15];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_15).to({y:57.05},19).wait(15).to({startPosition:0},0).wait(38).to({startPosition:0},0).wait(47).to({startPosition:0},0).to({_off:true},1).wait(76));

	// mask_1 (mask)
	var mask_1 = new cjs.Shape();
	mask_1._off = true;
	var mask_1_graphics_0 = new cjs.Graphics().p("EgtQAFtIAArZMBaiAAAIAALZg");
	var mask_1_graphics_72 = new cjs.Graphics().p("EgtQAFtIAArZMBaiAAAIAALZg");
	var mask_1_graphics_119 = new cjs.Graphics().p("EgtQAFtIAArZMBaiAAAIAALZg");

	this.timeline.addTween(cjs.Tween.get(mask_1).to({graphics:mask_1_graphics_0,x:680.35,y:343.775}).wait(72).to({graphics:mask_1_graphics_72,x:680.35,y:343.775}).wait(47).to({graphics:mask_1_graphics_119,x:680.35,y:343.775}).wait(77));

	// headphone
	this.instance_16 = new lib.Tween1("synched",0);
	this.instance_16.setTransform(671.9,416.85);
	this.instance_16.alpha = 0;

	this.instance_17 = new lib.Tween2("synched",0);
	this.instance_17.setTransform(671.9,331.7);
	this.instance_17._off = true;

	var maskedShapeInstanceList = [this.instance_16,this.instance_17];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask_1;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_16).to({_off:true,y:331.7,alpha:1},19).wait(177));
	this.timeline.addTween(cjs.Tween.get(this.instance_17).to({_off:false},19).wait(15).to({startPosition:0},0).wait(38).to({startPosition:0},0).wait(47).to({startPosition:0},0).to({_off:true},1).wait(76));

	// Background
	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f().s("rgba(51,51,204,0)").ss(1,1,1).p("EhaVhDgMC0rAAAMAAACHBMi0rAAAg");
	this.shape_12.setTransform(512.0024,384.0029,0.8855,0.8887);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#000000").s().p("EhaUBDhMAAAiHBMC0qAAAMAAACHBg");
	this.shape_13.setTransform(512.0024,384.0029,0.8855,0.8887);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f().s("#3333CC").ss(1,1,1).p("EhaVhDgMC0rAAAMAAACHBMi0rAAAg");
	this.shape_14.setTransform(512.0024,384.0029,0.8855,0.8887);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_13},{t:this.shape_12}]}).to({state:[{t:this.shape_13},{t:this.shape_12}]},72).to({state:[{t:this.shape_13},{t:this.shape_14}]},123).wait(1));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(511.1,380,550.1999999999999,1200.2);
// library properties:
lib.properties = {
	id: '1F931A7F168FED4D9DF792B02F11D139',
	width: 1024,
	height: 768,
	fps: 30,
	color: "#FFFFFF",
	opacity: 1.00,
	webfonts: {},
	manifest: [
		{src:"images/Final Page 2_atlas_1.png", id:"Final Page 2_atlas_1"}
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
an.compositions['1F931A7F168FED4D9DF792B02F11D139'] = {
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