import tkinter as tk

root = tk.Tk()
root.title("Regla Dual PRO + Fuerzas Grub")
root.overrideredirect(True)                   # Sin bordes ni encabezado
root.attributes("-topmost", True)             # Encima de ventanas normales
root.attributes("-transparentcolor", "black") # Fondo negro 100% invisible
root.config(bg="black")

state = {
    "w": 1100,
    "h": 130,
    "locked": False,
    "x": 100,
    "y": 250
}

root.geometry(f"{state['w']}x{state['h']}+{state['x']}+{state['y']}")

canvas = tk.Canvas(root, width=state["w"], height=state["h"], bg="black", highlightthickness=0)
canvas.pack(fill="both", expand=True)

# 4 anclajes calibrados para Grub Bala 2 (viento 0, ángulo 70°)
FUERZAS_GRUB = {
    5:  "1.7",
    10: "2.2",
    15: "2.6",
    20: "3.1"
}

def dibujar():
    canvas.delete("all")
    w = state["w"]
    h = state["h"]
    pad = 18
    usable = w - 2 * pad

    # Franja casi invisible arriba/abajo para arrastrar con clic izquierdo
    canvas.create_rectangle(pad, 0, w - pad, 24, fill="#010101", outline="")
    canvas.create_rectangle(pad, h - 24, w - pad, h, fill="#010101", outline="")

    # Borde superior (rojo = libre, verde = bloqueada) e inferior (celeste)
    color_top = "#4ade80" if state["locked"] else "#ef4444"
    canvas.create_line(pad, 2, w - pad, 2, fill=color_top, width=3)
    canvas.create_line(pad, h - 2, w - pad, h - 2, fill="#38bdf8", width=3)

    for i in range(21):
        x = pad + (i / 20.0) * usable
        if i in (0, 10, 20):
            color = "#facc15"
            lw = 3
        elif i in (5, 15):
            color = "#38bdf8"
            lw = 2
        else:
            color = "#ef4444"
            lw = 1

        canvas.create_line(x, 0, x, h, fill=color, width=lw)

        # Números arriba (0 -> 20) y abajo (20 -> 0)
        canvas.create_text(x, 14, text=str(i), fill="#fca5a5", font=("Arial", 10, "bold"))
        canvas.create_text(x, h - 14, text=str(20 - i), fill="#7dd3fc", font=("Arial", 10, "bold"))

    # Etiquetas de fracción + los 4 números de fuerza de Grub
    for pos, lbl in [(5, "1/4"), (10, "1/2"), (15, "3/4"), (20, "SD")]:
        x = pad + (pos / 20.0) * usable
        canvas.create_text(x, h / 2 - 12, text=lbl, fill="#facc15", font=("Arial", 9, "bold"))
        canvas.create_text(x, h / 2 + 12, text=f"P:{FUERZAS_GRUB[pos]}", fill="#4ade80", font=("Arial", 12, "bold"))

def aplicar_tamano(nuevo_w, nuevo_h=None):
    if state["locked"]:
        return
    state["w"] = max(300, min(2560, int(nuevo_w)))
    if nuevo_h is not None:
        state["h"] = max(90, min(600, int(nuevo_h)))
    root.geometry(f"{state['w']}x{state['h']}+{root.winfo_x()}+{root.winfo_y()}")
    dibujar()

def iniciar_arrastre(e):
    if state["locked"]:
        return
    root._x, root._y = e.x, e.y

def mover(e):
    if state["locked"]:
        return
    nx = root.winfo_x() + e.x - root._x
    ny = root.winfo_y() + e.y - root._y
    root.geometry(f"+{nx}+{ny}")

def on_scroll(e):
    if state["locked"]:
        return
    delta = 20 if e.delta > 0 else -20
    aplicar_tamano(state["w"] + delta)

def redimensionar(e):
    if state["locked"]:
        return
    aplicar_tamano(e.x, e.y)

def toggle_lock(e=None):
    state["locked"] = not state["locked"]
    dibujar()

canvas.bind("<Button-1>", iniciar_arrastre)
canvas.bind("<B1-Motion>", mover)
canvas.bind("<B3-Motion>", redimensionar)
root.bind("<MouseWheel>", on_scroll)

root.bind("<plus>", lambda e: aplicar_tamano(state["w"] + 10))
root.bind("<equal>", lambda e: aplicar_tamano(state["w"] + 10))
root.bind("<minus>", lambda e: aplicar_tamano(state["w"] - 10))
root.bind("<l>", toggle_lock)
root.bind("<L>", toggle_lock)
root.bind("<Escape>", lambda e: root.destroy())

root.after(100, dibujar)
root.mainloop()
