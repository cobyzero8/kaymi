import tkinter as tk

root = tk.Tk()
root.title("Regla Dual")
root.overrideredirect(True)           # Sin bordes ni encabezado
root.attributes("-topmost", True)     # Siempre encima del juego
root.attributes("-transparentcolor", "black")  # El negro se vuelve 100% invisible
root.config(bg="black")

WIDTH = 1000
HEIGHT = 120
root.geometry(f"{WIDTH}x{HEIGHT}+180+300")

canvas = tk.Canvas(root, width=WIDTH, height=HEIGHT, bg="black", highlightthickness=0)
canvas.pack(fill="both", expand=True)

def dibujar():
    canvas.delete("all")
    w = canvas.winfo_width() or WIDTH
    h = canvas.winfo_height() or HEIGHT
    pad = 15
    usable = w - 2 * pad

    # Líneas superior e inferior
    canvas.create_line(pad, 2, w - pad, 2, fill="#ef4444", width=3)
    canvas.create_line(pad, h - 2, w - pad, h - 2, fill="#38bdf8", width=3)

    for i in range(21):
        x = pad + (i / 20) * usable
        color = "#facc15" if i in (0, 10, 20) else ("#38bdf8" if i in (5, 15) else "#ef4444")
        lw = 3 if i in (0, 10, 20) else 1
        canvas.create_line(x, 0, x, h, fill=color, width=lw)

        # Números arriba (0 -> 20) y abajo (20 -> 0)
        canvas.create_text(x, 14, text=str(i), fill="#fca5a5", font=("Arial", 10, "bold"))
        canvas.create_text(x, h - 14, text=str(20 - i), fill="#7dd3fc", font=("Arial", 10, "bold"))

    for pos, lbl in [(5, "1/4"), (10, "1/2"), (15, "3/4"), (20, "SD")]:
        x = pad + (pos / 20) * usable
        canvas.create_text(x, h / 2, text=lbl, fill="#facc15", font=("Arial", 9, "bold"))

# Arrastrar para mover (clic izquierdo) y redimensionar (clic derecho)
def iniciar_arrastre(e):
    root._x, root._y = e.x, e.y

def mover(e):
    root.geometry(f"+{root.winfo_x() + e.x - root._x}+{root.winfo_y() + e.y - root._y}")

def redimensionar(e):
    nuevo_w = max(300, e.x)
    nuevo_h = max(70, e.y)
    root.geometry(f"{nuevo_w}x{nuevo_h}")
    dibujar()

canvas.bind("<Button-1>", iniciar_arrastre)
canvas.bind("<B1-Motion>", mover)
canvas.bind("<B3-Motion>", redimensionar)
root.bind("<Escape>", lambda e: root.destroy())  # Tecla ESC para cerrar

root.after(100, dibujar)
root.mainloop()
