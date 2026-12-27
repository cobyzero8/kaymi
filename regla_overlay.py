import tkinter as tk

root = tk.Tk()
root.title("Regla Dual PRO")
root.overrideredirect(True)                   # Sin bordes ni encabezado
root.attributes("-topmost", True)             # Siempre encima del juego
root.attributes("-transparentcolor", "black") # Fondo negro 100% invisible
root.config(bg="black")

# Medidas iniciales (se pueden expandir/contraer con scroll o teclas + / -)
state = {
    "w": 1100,
    "h": 110,
    "locked": False,
    "x": 100,
    "y": 250
}

root.geometry(f"{state['w']}x{state['h']}+{state['x']}+{state['y']}")

canvas = tk.Canvas(root, width=state["w"], height=state["h"], bg="black", highlightthickness=0)
canvas.pack(fill="both", expand=True)

def dibujar():
    canvas.delete("all")
    w = state["w"]
    h = state["h"]
    pad = 18
    usable = w - 2 * pad

    # Franja casi invisible arriba/abajo para que el clic izquierdo SIEMPRE agarre la regla
    # (color #010101 es casi negro, imperceptible, pero captura el mouse sin atravesar)
    canvas.create_rectangle(pad, 0, w - pad, 24, fill="#010101", outline="")
    canvas.create_rectangle(pad, h - 24, w - pad, h, fill="#010101", outline="")

    # Líneas horizontales superior (roja, o verde si está bloqueada) e inferior (celeste)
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

        # Números arriba (0 -> 20) y abajo (20 -> 0) siempre equidistantes
        canvas.create_text(x, 14, text=str(i), fill="#fca5a5", font=("Arial", 10, "bold"))
        canvas.create_text(x, h - 14, text=str(20 - i), fill="#7dd3fc", font=("Arial", 10, "bold"))

    for pos, lbl in [(5, "1/4"), (10, "1/2"), (15, "3/4"), (20, "SD")]:
        x = pad + (pos / 20.0) * usable
        canvas.create_text(x, h / 2, text=lbl, fill="#facc15", font=("Arial", 9, "bold"))

def aplicar_tamano(nuevo_w, nuevo_h=None):
    if state["locked"]:
        return
    state["w"] = max(300, min(2560, int(nuevo_w)))
    if nuevo_h is not None:
        state["h"] = max(70, min(600, int(nuevo_h)))
    root.geometry(f"{state['w']}x{state['h']}+{root.winfo_x()}+{root.winfo_y()}")
    dibujar()

# --- MOVER (Clic izquierdo desde las franjas o bordes) ---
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

# --- EXPANDIR / CONTRAER (Rueda del mouse / Scroll) ---
def on_scroll(e):
    if state["locked"]:
        return
    delta = 20 if e.delta > 0 else -20
    aplicar_tamano(state["w"] + delta)

# --- REDIMENSIONAR LIBRE (Clic derecho + arrastrar) ---
def redimensionar(e):
    if state["locked"]:
        return
    aplicar_tamano(e.x, e.y)

# --- BLOQUEAR / DESBLOQUEAR (Tecla L) ---
def toggle_lock(e=None):
    state["locked"] = not state["locked"]
    dibujar()

# --- MANTENER SIEMPRE AL FRENTE (evita que el juego la oculte) ---
def mantener_arriba():
    root.lift()
    root.attributes("-topmost", True)
    root.after(500, mantener_arriba)

canvas.bind("<Button-1>", iniciar_arrastre)
canvas.bind("<B1-Motion>", mover)
canvas.bind("<B3-Motion>", redimensionar)
root.bind("<MouseWheel>", on_scroll)

# Teclas rápidas de ajuste fino
root.bind("<plus>", lambda e: aplicar_tamano(state["w"] + 10))
root.bind("<equal>", lambda e: aplicar_tamano(state["w"] + 10))
root.bind("<minus>", lambda e: aplicar_tamano(state["w"] - 10))
root.bind("<l>", toggle_lock)
root.bind("<L>", toggle_lock)
root.bind("<Escape>", lambda e: root.destroy())

mantener_arriba()
root.after(100, dibujar)
root.mainloop()
