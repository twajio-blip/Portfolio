
"use client";

import { useEffect, useRef } from "react";

export default function BinaryBackground() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext("2d");

        if (!canvas || !ctx) return;

        let animationId: number;

        let columns: {
            x: number;
            y: number;
            speed: number;
            length: number;
        }[] = [];

        const fontSize = 13;
        const columnSpacing = 11;

        let width = 0;
        let height = 0;

        const resizeCanvas = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);

            width = window.innerWidth;
            height = window.innerHeight;

            canvas.width = width * dpr;
            canvas.height = height * dpr;

            canvas.style.width = `${width}px`;
            canvas.style.height = `${height}px`;

            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            const columnCount = Math.ceil(width / columnSpacing);

            columns = Array.from({ length: columnCount }, (_, i) => ({
                x: i * columnSpacing,
                y: Math.random() * height,
                speed: 1 + Math.random() * 2,
                length: 20 + Math.floor(Math.random() * 35),
            }));
        };

        const draw = () => {
            ctx.clearRect(0, 0, width, height);

            ctx.font = `${fontSize}px monospace`;
            ctx.textAlign = "center";

            columns.forEach((column) => {
                for (let i = 0; i < column.length; i++) {
                    const y = column.y - i * fontSize;

                    if (y < 0 || y > height) continue;

                    const opacity = (1 - i / column.length) * 0.75;

                    if (i === 0) {
                        ctx.fillStyle = `rgba(220, 255, 220, ${opacity})`;
                        ctx.shadowBlur = 16;
                        ctx.shadowColor = "#00ff41";
                    } else {
                        ctx.fillStyle = `rgba(0, 255, 65, ${opacity})`;
                        ctx.shadowBlur = 5;
                        ctx.shadowColor = "#00ff41";
                    }

                    const digit = Math.random() > 0.5 ? "0" : "1";

                    ctx.fillText(digit, column.x, y);
                }

                column.y += column.speed;

                if (column.y - column.length * fontSize > height) {
                    column.y = -Math.random() * height * 0.5;
                    column.speed = 1 + Math.random() * 2;
                    column.length = 20 + Math.floor(Math.random() * 35);
                }
            });

            ctx.shadowBlur = 0;

            animationId = requestAnimationFrame(draw);
        };

        resizeCanvas();
        draw();

        window.addEventListener("resize", resizeCanvas);

        return () => {
            cancelAnimationFrame(animationId);
            window.removeEventListener("resize", resizeCanvas);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-0 opacity-40"
        />
    );
}
