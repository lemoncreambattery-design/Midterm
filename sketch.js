
let columSize, rowSize, colum1, colum2, colum3, colum4,
 colum5, colum6,colum7, row1, row2, row3, row4, row5,
 row6, row7;let angle1,angle2;

 let r,g,b;
 let xDir,x; let yDir,y;


columSize = width/12;
rowSize = height/10;

colum1 = columSize;
colum2 = columSize*2;
colum3 = columSize*3;
colum4 = columSize*4;
colum5 = columSize*5;
colum6 = columSize*6;
colum7 = columSize*7;

row1 = rowSize;
row2 = rowSize*2;
row3 = rowSize*3;
row4 = rowSize*4;
row5 = rowSize*5;
row6 = rowSize*6;
row7 = rowSize*7;

  r = 242;
  g = 193;
  b = 58; 
   x = 40;
  y = 90;




function setup() {
  // Create a canvas that fills the entire browser window
  createCanvas(600, 600);

  angleMode(DEGREES);
angle1 = 90;angle2 = 45;

}

function draw() {
background(90,120,240,15);



if(mouseIsPressed)
    {

      background(r,g,b);
      r = random (10,230,240);
      g = random (10,230,240);
      b = random (10,230,240);
    }




circle(300,300,270);strokeWeight(7);
circle(240,300,45);circle(375,300,45);


stroke(255,100,120); 
line (colum6,340, colum6, 290);

drawFl();

push ();rectMode(CENTER);
translate(colum6,row4+rowSize/2);
fill(130,100,90);
rotate(angle1);
triangle(90,90,30,60,0,200);

translate(colum1,row6+rowSize/2);
fill(130,100,90);
rotate(angle1);
triangle(90,90,30,60,0,200);

translate(colum7,row2+rowSize/2);
fill(130,100,90);
rotate(angle2);
triangle(90,90,30,60,0,200);

translate(colum5,row3+rowSize/2);
fill(130,100,90);
rotate(-angle2);
triangle(90,90,30,60,0,200);


pop ();

  }

function drawFl(Size) {
text('🌸', 300, 240);textSize (120);

angle1 += 0.5;
angle2 += 0.7;
}