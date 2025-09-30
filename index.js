import { getContext, FPS } from "./utils-module.js";

// กำหนดชื่อเรื่องของเอกสาร HTML
document.title = "A01 - App Graphics 2D";
// กำหนดให้ฟังก์ชัน main ทำงานเมื่อ DOM ถูกโหลดเสร็จสมบูรณ์
document.addEventListener("DOMContentLoaded", main);

// ฟังก์ชันหลักที่ใช้ในการเริ่มต้นแอปพลิเคชัน ทำงานเมื่อ DOM ถูกโหลดเสร็จสมบูรณ์
function main(ev) {
	// เข้าถึง context ของ canvas ที่มี id เป็น "myCanvas"
	const ctx = getContext("#myCanvas");

	// กำหนดค่าเริ่มต้นสำหรับแอปพลิเคชันในรูปแบบของอ็อบเจกต์ config
	const config = {
		width : 800,
		height : 600,
		bgColor : "white",
		debug : true,
	};

	// กำหนดขนาดของ canvas ตามค่า config
	ctx.canvas.width = config.width;
	ctx.canvas.height = config.height;

	function draw() {
		// ใช้ FPS สำหรับการวัดอัตราเฟรมต่อวินาที
		FPS.update();

		// กำหนดสีพื้นหลังของ canvas และใช้ fillRect เพื่อเติมสีพื้นหลัง
		ctx.fillStyle = config.bgColor;
		ctx.fillRect(0, 0, config.width, config.height);
			// ท้องฟ้า
    ctx.fillStyle = "#87CEEB";
    ctx.fillRect(0, 0, config.width, config.height * 0.5);

    // ภูเขา
    ctx.fillStyle = "#537d09ff";
    ctx.beginPath();
    ctx.moveTo(0, config.height * 0.5);
    ctx.bezierCurveTo(100, 300, 200, 150, 300, config.height * 0.5);
    ctx.bezierCurveTo(400, 200, 500, 150, 600, config.height * 0.5);
    ctx.bezierCurveTo(700, 250, 750, 200, 800, config.height * 0.5);
    ctx.lineTo(800, config.height * 0.5);
    ctx.lineTo(0, config.height * 0.5);
    ctx.closePath();
    ctx.fill();
  
    // สี่เหลี่ยมรอบพระอาทิตย์
    const rectSize = 70;
    const rectX = 700;
    const rectY = 100;
    const angle = performance.now() / 10; // หมุนตามเวลา

    ctx.save();
    ctx.translate(rectX, rectY);
    ctx.rotate(angle);
    ctx.beginPath();
    ctx.strokeStyle = "#ff0000ff";
    ctx.lineWidth = 3;
    ctx.rect(-rectSize/2, -rectSize/2, rectSize, rectSize);
    ctx.stroke();
    ctx.fillStyle = "#ff0000ff";
    ctx.fill();
    ctx.restore();

  // พระอาทิตย์
    ctx.beginPath();
    ctx.arc(700, 100, 40, 0, Math.PI * 2);
    ctx.fillStyle = "#FFD700";
    ctx.fill();

  
    // ท้องนา
    ctx.fillStyle = "#96c74dff";
    ctx.fillRect(0, config.height * 0.5, config.width, config.height * 0.5);
    
    // แม่น้ำ
    ctx.beginPath();
    ctx.moveTo(200, config.height * 0.5);
    ctx.bezierCurveTo(250, 500, 400, 600, 600, config.height);
    ctx.lineTo(650, config.height);
    ctx.bezierCurveTo(450, 600, 300, 500, 250, config.height * 0.5);
    ctx.closePath();
    ctx.fillStyle = "#1E90FF";
    ctx.fill();

    // ต้นไม้
    ctx.fillStyle = "#8B4513";
    ctx.fillRect(100, 400, 20, 60);
    // ใบไม้
    ctx.fillStyle = "#228B22";
    ctx.beginPath();
    ctx.arc(110, 400, 30, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(90, 410, 20, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(130, 410, 20, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(110, 380, 18, 0, Math.PI * 2);
    ctx.fill();

    // บ้าน/กระท่อม
    // ตัวบ้าน
    ctx.fillStyle = "#DEB887";
    ctx.fillRect(600, 420, 80, 60);
    // หลังคา
    ctx.beginPath();
    ctx.moveTo(600, 420);
    ctx.lineTo(640, 380);
    ctx.lineTo(680, 420);
    ctx.closePath();
    ctx.fillStyle = "#A52A2A";
    ctx.fill();

    // ประตู
    ctx.fillStyle = "#654321";
    ctx.fillRect(635, 450, 20, 30);

		// แสดงข้อความ FPS บน canvas ถ้า config.debug เป็น true
		if (config.debug) FPS.show(ctx, 10, 28);

		// ใช้ requestAnimationFrame เพื่อเรียกใช้ฟังก์ชัน draw ต่อไป
		requestAnimationFrame(draw);
	}
  
	// เริ่มต้นการวาดภาพบน canvas
	draw();
}