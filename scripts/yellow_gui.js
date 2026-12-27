var htmlCanvas = document.getElementById('c');
htmlCanvas.style.display = 'block';
var buttonrandboard = document.getElementById('randomboardbutton');
var inputmodulus = document.getElementById('colorsinput');
var inputrows = document.getElementById('rowsinput');
var inputcols = document.getElementById('colsinput');
var inputdensity = document.getElementById('densityinput');
var inputinrad = document.getElementById('inradinput');
var inputoutrad = document.getElementById('outradinput');
var inputboard = document.getElementById('boardinput');
var buttonreadboard = document.getElementById('boardbuttoninput');
var inputcolororder = document.getElementById('colororderinput');
var buttontoggle = document.getElementById('togglebutton');
var buttonsolve = document.getElementById('solvebutton');

//graphics context for drawing.
var ctx = htmlCanvas.getContext('2d');
ctx.lineWidth = 1;
var outlinecolor = '#81726A';
var spacecolor = '#5C6D6A'//'#50514F'; //'#5C6D6A'
var whitecolor = '#F4E5D4';
var textcolor = '#F4E5D4';
var basepalette = ['#AFD0D6', '#E1D89F', '#C49799', '#B6C4A2', '#697593'];
// var basepalette = ['hsl(10, 80%, 10%)', 'hsl(10, 80%, 30%)', 'hsl(10, 80%, 40%)', 'hsl(10, 80%, 80%)'];


function getRandomColor() {
    var letters = '0123456789ABCDEF';
    var color = '#';
    for (var i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}


class Puzzleboardgui extends Puzzleboard {
    constructor(board = null, modulus = 4, bricksize = null) {
        super(board, modulus);
        this.bricksize = bricksize;
        this.strokesize = .1;
        this.origx = null;
        this.origy = null;
        this.win_anim_id = null;
        this.win_animating = false;
        this.solved_banner_visible = false;
        this.palette_picker();
    }
}

Puzzleboardgui.prototype.palette_picker = function(){
    modulus = this.modulus;
    if (modulus<6){
        this.palette = basepalette;
    } else {
        var paly = [];
        var cnt = 0;
        var h1 = Math.floor(360*Math.random());
        var s1 = 30*Math.random();
        var l1 = 20*Math.random();
        while (paly.length < modulus){
            var h0 = (h1+360*cnt / modulus)%360;
            var s0 = 70+Math.floor(s1*Math.cos(2*Math.PI*cnt / modulus));            
            var l0 = 50+Math.floor(l1*Math.cos(2*Math.PI*cnt / modulus));
            paly.push("hsl({0},{1}%,{2}%)".format(h0,s0,l0));
            cnt++;
        }
        this.palette = paly;
    }
    // var paly = basepalette.slice();
    // while( paly.length < modulus){
    //     paly.push(getRandomColor());
    // }
    // console.log(paly);
    // this.palette = basepalette;
}

Puzzleboardgui.prototype.paint_brick =function( row, col){
    const c = this.state[row][col]
    const xat = this.origx + col * this.bricksize;
    const yat = this.origy + row * this.bricksize;
    ctx.beginPath();
    ctx.rect( xat, yat, this.bricksize, this.bricksize);
    ctx.fillStyle = this.palette[c];
    ctx.fill();
    ctx.lineWidth = this.strokesize;
    ctx.strokeStyle = outlinecolor;
    ctx.stroke();
}

Puzzleboardgui.prototype.paint_wall = function( row, col){
    const xat = this.origx + col * this.bricksize;
    const yat = this.origy + row * this.bricksize;
    ctx.beginPath();
    ctx.rect( xat, yat, this.bricksize, this.bricksize);
    ctx.fillStyle = spacecolor;
    ctx.fill();
    ctx.lineWidth = this.strokesize;
    ctx.strokeStyle = outlinecolor;
    ctx.stroke();
}

Puzzleboardgui.prototype.paint_plus = function( row, col){
    this.paint_wall(row,col);
    const x0 = this.origx + col * this.bricksize;
    const y0 = this.origy + row * this.bricksize;
    const x1 = x0 + this.bricksize;
    const y1 = y0 + this.bricksize;
    const t = .75;
    ctx.beginPath();
    ctx.moveTo((x0 + x1) / 2, t * y0 + (1 - t) * y1);
    ctx.lineTo((x0 + x1) / 2, (1 - t) * y0 + t * y1);
    ctx.strokeStyle = whitecolor;
    ctx.lineWidth = this.strokesize;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(t * x0 + (1 - t) * x1, (y0 + y1) / 2);
    ctx.lineTo((1 - t) * x0 + t * x1, (y0 + y1) / 2);
    ctx.strokeStyle = whitecolor;
    ctx.lineWidth = this.strokesize;
    ctx.stroke();
}

Puzzleboardgui.prototype.paint_ex = function( row, col){
    this.paint_wall(row,col);
    const x0 = this.origx + col * this.bricksize;
    const y0 = this.origy + row * this.bricksize;
    const x1 = x0 + this.bricksize;
    const y1 = y0 + this.bricksize;
    const t = .75;
    ctx.beginPath();
    ctx.moveTo(t * x0 + (1 - t) * x1, t * y0 + (1 - t) * y1);
    ctx.lineTo((1 - t) * x0 + t * x1, (1 - t) * y0 + t * y1);
    ctx.strokeStyle = whitecolor;
    ctx.lineWidth = this.strokesize;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(t * x0 + (1 - t) * x1, t * y1 + (1 - t) * y0);
    ctx.lineTo((1 - t) * x0 + t * x1, (1 - t) * y1 + t * y0);
    ctx.strokeStyle = whitecolor;
    ctx.lineWidth = this.strokesize;
    ctx.stroke();
}

Puzzleboardgui.prototype.paint_oo = function( row, col){
    this.paint_wall(row,col);
    const x0 = this.origx + col * this.bricksize;
    const y0 = this.origy + row * this.bricksize;
    const x1 = x0 + this.bricksize;
    const y1 = y0 + this.bricksize;
    const t = .75;
    ctx.beginPath();
    ctx.rect( t * x0 + (1 - t) * x1, t * y0 + (1 - t) * y1, (2*t-1)*this.bricksize, (2*t-1)*this.bricksize);
    ctx.strokeStyle = whitecolor;
    ctx.lineWidth = this.strokesize;
    ctx.stroke();
}

Puzzleboardgui.prototype.paint_board = function(){
    const rows = this.shape[0];
    const cols = this.shape[1];
    for (var row=0; row<rows; row++){
        for(var col=0; col<cols; col++){
            const ent = this.board[row][col];
            // palette[ent];
            if (ent =='-'){
                this.paint_wall(row,col);
            } else if (ent =='+'){
                this.paint_plus(row,col);
            } else if (ent =='x'){
                this.paint_ex(row,col);
            } else if (ent =='o'){
                this.paint_oo(row,col);
            } else {
                this.paint_brick(row,col,ent);
            }
        }
    }
}

Puzzleboardgui.prototype.cancel_win_effect = function(){
    if (this.win_anim_id !== null){
        cancelAnimationFrame(this.win_anim_id);
        this.win_anim_id = null;
    }
    this.win_animating = false;
    this.solved_banner_visible = false;
}

Puzzleboardgui.prototype.paint_brick_win = function(row, col, creamAlpha, outlineAlpha){
    const c = this.state[row][col];
    const xat = this.origx + col * this.bricksize;
    const yat = this.origy + row * this.bricksize;
    ctx.fillStyle = this.palette[c];
    ctx.fillRect(xat, yat, this.bricksize, this.bricksize);
    if (creamAlpha > 0){
        ctx.fillStyle = 'rgba(244, 229, 212, ' + creamAlpha.toFixed(3) + ')';
        ctx.fillRect(xat, yat, this.bricksize, this.bricksize);
    }
    if (outlineAlpha > 0){
        ctx.save();
        ctx.globalAlpha = outlineAlpha;
        ctx.beginPath();
        ctx.rect(xat, yat, this.bricksize, this.bricksize);
        ctx.lineWidth = this.strokesize;
        ctx.strokeStyle = outlinecolor;
        ctx.stroke();
        ctx.restore();
    }
}

Puzzleboardgui.prototype.paint_toggles_and_walls = function(){
    const rows = this.shape[0];
    const cols = this.shape[1];
    for (var row = 0; row < rows; row++){
        for (var col = 0; col < cols; col++){
            const ent = this.board[row][col];
            if (ent == '-'){
                this.paint_wall(row, col);
            } else if (ent == '+'){
                this.paint_plus(row, col);
            } else if (ent == 'x'){
                this.paint_ex(row, col);
            } else if (ent == 'o'){
                this.paint_oo(row, col);
            }
        }
    }
}

Puzzleboardgui.prototype.paint_solved_banner = function(alpha){
    const rows = this.shape[0];
    const cols = this.shape[1];
    const boardW = cols * this.bricksize;
    const boardH = rows * this.bricksize;
    const bandH = Math.max(54, Math.min(boardH * 0.24, 96));
    const bandY = this.origy + (boardH - bandH) / 2;
    const centerX = this.origx + boardW / 2;

    ctx.save();
    ctx.fillStyle = 'rgba(92, 109, 106, ' + (0.84 * alpha).toFixed(3) + ')';
    ctx.fillRect(this.origx, bandY, boardW, bandH);

    ctx.strokeStyle = 'rgba(244, 229, 212, ' + (0.45 * alpha).toFixed(3) + ')';
    ctx.lineWidth = Math.max(1, this.strokesize);
    ctx.beginPath();
    ctx.moveTo(this.origx, bandY);
    ctx.lineTo(this.origx + boardW, bandY);
    ctx.moveTo(this.origx, bandY + bandH);
    ctx.lineTo(this.origx + boardW, bandY + bandH);
    ctx.stroke();

    const titleSize = Math.max(18, Math.floor(bandH * 0.44));
    const subSize = Math.max(11, Math.floor(bandH * 0.17));
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    ctx.font = titleSize + 'px Courier New';
    ctx.fillStyle = 'rgba(244, 229, 212, ' + alpha.toFixed(3) + ')';
    ctx.fillText('SOLVED', centerX, bandY + bandH * 0.42);

    ctx.font = subSize + 'px Courier New';
    ctx.fillStyle = 'rgba(244, 229, 212, ' + (0.72 * alpha).toFixed(3) + ')';
    ctx.fillText('click to continue', centerX, bandY + bandH * 0.76);
    ctx.restore();
}

Puzzleboardgui.prototype.paint_solved_state = function(){
    const rows = this.shape[0];
    const cols = this.shape[1];
    for (var row = 0; row < rows; row++){
        for (var col = 0; col < cols; col++){
            if (this.nontoggles[row][col] == 1){
                this.paint_brick_win(row, col, 0, 0);
            }
        }
    }
    this.paint_toggles_and_walls();
    this.paint_solved_banner(1);
}

Puzzleboardgui.prototype.play_win_effect = function(originRow, originCol){
    this.cancel_win_effect();
    const rows = this.shape[0];
    const cols = this.shape[1];
    var bricks = [];
    var maxDist = 1;
    for (var row = 0; row < rows; row++){
        for (var col = 0; col < cols; col++){
            if (this.nontoggles[row][col] == 1){
                var d = Math.hypot(row - originRow, col - originCol);
                if (d > maxDist){
                    maxDist = d;
                }
                bricks.push({ row: row, col: col, dist: d });
            }
        }
    }

    const rippleDuration = 550;
    const bannerDelay = 450;
    const bannerDuration = 280;
    const totalDuration = bannerDelay + bannerDuration;
    const waveHalf = 0.22;
    const startTime = performance.now();
    var self = this;
    this.win_animating = true;

    function step(now){
        const elapsed = now - startTime;
        const rippleT = Math.min(1, elapsed / rippleDuration);
        const wavePos = -waveHalf + rippleT * (1 + 2 * waveHalf);

        for (var i = 0; i < bricks.length; i++){
            var b = bricks[i];
            var nd = b.dist / maxDist;
            var diff = wavePos - nd;
            var creamAlpha = 0;
            var outlineAlpha = 0;
            if (diff < -waveHalf){
                outlineAlpha = 1;
            } else if (diff <= waveHalf){
                creamAlpha = 0.65 * 0.5 * (1 + Math.cos(Math.PI * diff / waveHalf));
                outlineAlpha = Math.max(0, 0.5 * (1 - diff / waveHalf));
            }
            self.paint_brick_win(b.row, b.col, creamAlpha, outlineAlpha);
        }
        self.paint_toggles_and_walls();

        if (elapsed >= bannerDelay){
            var bannerT = Math.min(1, (elapsed - bannerDelay) / bannerDuration);
            var bannerAlpha = 1 - Math.pow(1 - bannerT, 3);
            self.paint_solved_banner(bannerAlpha);
        }

        if (elapsed < totalDuration){
            self.win_anim_id = requestAnimationFrame(step);
        } else {
            self.win_anim_id = null;
            self.win_animating = false;
            self.solved_banner_visible = true;
        }
    }

    this.win_anim_id = requestAnimationFrame(step);
}

Puzzleboardgui.prototype.toggling_repaint = function(event){
    var self = this;
    if (self.win_animating || self.solved_banner_visible){
        self.cancel_win_effect();
        self.paint_board();
        return;
    }
    bb = this.bricksize;
    ox = self.origx;
    oy = self.origy;
    rows = self.shape[0];
    cols = self.shape[1];
    atx = event.clientX - htmlCanvas.getBoundingClientRect().left;
    aty = event.clientY - htmlCanvas.getBoundingClientRect().top;
    bd = self.board
    col = Math.floor( (atx-ox) / bb );
    row = Math.floor(( aty-oy) / bb );
    inxrange = (0<=col)&&(col<cols);
    inyrange = (0<=row)&&(row<rows);
    if(inxrange&&inyrange){
        ent = bd[row][col];
        if(togglesyms.includes(ent)){
            var was_solved = self.is_solved();
            to_retouch = self.action_effects(row,col);
            self.generator_act(row,col,to_retouch);
            to_retouch.forEach(function(at){
                self.paint_brick(at[0], at[1]);
            });
            if (to_retouch.length > 0 && !was_solved && self.is_solved()){
                self.play_win_effect(row, col);
            }
        }
    }
}

Puzzleboardgui.prototype.resize = function(canvasx, canvasy){
    ctx.beginPath();
    ctx.rect( 0, 0, canvasx, canvasy);
    ctx.fillStyle = spacecolor;
    ctx.fill();
    this.strokesize = Math.max(1,Math.floor(this.bricksize / 60));
    const rows = this.shape[0];
    const cols = this.shape[1];
    const brickx = Math.floor( htmlCanvas.width / cols);
    const bricky = Math.floor( htmlCanvas.height / rows);
    this.bricksize = Math.min( brickx, bricky);
    this.origx = Math.floor((canvasx - cols * this.bricksize)/2);
    this.origy = Math.floor((canvasy - rows * this.bricksize)/2);
    var self = this;
}

Puzzleboardgui.prototype.solution_show = function(){
    this.paint_board();
    this.solve();
    if (this.solution_warning){
        window.alert('Solution may not exist. Check the board.');
        console.log('Solution may not exit.');
    } 
    var sol = this.solution;
    var tog = this.toggles;
    var bb = this.bricksize;
    var ox = this.origx;
    var oy = this.origy;
    for (var foo=0; foo<sol.length; foo++){
        var bar = sol[foo];
        var x = ox + bb*(tog[foo][1]+0.08);
        var y = oy + bb*(tog[foo][0]+0.92);
        var fontsize = math.floor(1.4*bb);
        if (bar>9){
            fontsize = math.floor(.7*bb);
        }
        ctx.font = fontsize.toString() +'px Courier New';
        ctx.lineWidth = 3;
        ctx.strokeStyle = spacecolor;
        ctx.strokeText( bar.toString() , x, y);
        ctx.fillStyle = textcolor;
        ctx.fillText( bar.toString() , x, y);
    }
}

var puz = new Puzzleboardgui();
var rows = math.floor(math.random()*8)+4;
var cols = math.floor(math.random()*8)+4;
var inrad = math.floor(math.random()*.4*math.min(rows,cols));
var ranmod = math.floor(math.random()* 1.5) + 4;
puz.new_random_board(rows, cols, annulus_radius = [inrad,0], solved=false, density=1/3, offset=-1, modulus=ranmod);

function initialize() {
    window.addEventListener('resize', resizeCanvas, false);
    htmlCanvas.addEventListener('click', e => puz.toggling_repaint(e), false);
    buttonrandboard.addEventListener('click', randomBoardClick, false);
    buttonreadboard.addEventListener('click', readBoardButton, false);
    buttontoggle.addEventListener('click', toggleButtonClick, false);
    buttonsolve.addEventListener('click',solutionButtonClick,false);
    resizeCanvas();
}

function getScrollbarWidth() {
    var outer = document.createElement("div");
    outer.style.visibility = "hidden";
    outer.style.width = "100px";
    outer.style.msOverflowStyle = "scrollbar"; // needed for WinJS apps
    document.body.appendChild(outer);
    var widthNoScroll = outer.offsetWidth;
    // force scrollbars
    outer.style.overflow = "scroll";
    // add innerdiv
    var inner = document.createElement("div");
    inner.style.width = "100%";
    outer.appendChild(inner);        
    var widthWithScroll = inner.offsetWidth;
    // remove divs
    outer.parentNode.removeChild(outer);
    return widthNoScroll - widthWithScroll;
}

function resizeCanvas() {
    htmlCanvas.width = window.innerWidth - getScrollbarWidth();
    htmlCanvas.height = window.innerHeight;
    puz.resize(htmlCanvas.width, htmlCanvas.height);
    if (puz.solved_banner_visible || puz.win_animating){
        if (puz.win_anim_id !== null){
            cancelAnimationFrame(puz.win_anim_id);
            puz.win_anim_id = null;
        }
        puz.win_animating = false;
        puz.solved_banner_visible = true;
        puz.paint_solved_state();
    } else {
        puz.paint_board();
    }
}

function randomBoardClick() {
  puz.cancel_win_effect();
  puz.new_random_board( x_dim = parseInt(inputcols.value,10),
    y_dim = parseInt(inputrows.value,10),
    annulus_radius = [parseInt(inputinrad.value,10), parseInt(inputoutrad.value,10)],
    solved = false,
    density = parseFloat(inputdensity.value),
    offset = -1,
    modulus = parseInt(inputmodulus.value,10)
  );
  puz.palette_picker();
  resizeCanvas();
}

function readBoardButton(){
    puz.cancel_win_effect();
    var rawboardstr = inputboard.value;
    var colororderstr = inputcolororder.value;
    puz.string_read_board(rawboardstr, colororderstr);
    puz.palette_picker();
    resizeCanvas();
}

function toggleButtonClick(){
    puz.cancel_win_effect();
    puz.random_toggle();
    puz.make_action_matrix();
    resizeCanvas();
}

function solutionButtonClick(){
    puz.cancel_win_effect();
    puz.solution_show();
}

// Listen and Draw
initialize();
resizeCanvas();