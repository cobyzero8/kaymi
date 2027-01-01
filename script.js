document.addEventListener('DOMContentLoaded', () => {
    // 1. Wake Lock para mantener la pantalla encendida en el Redmi Note 13 Pro
    let wakeLock = null;
    async function requestWakeLock() {
        try {
            if ('wakeLock' in navigator) {
                wakeLock = await navigator.wakeLock.request('screen');
                document.getElementById('wakeStatus').innerText = '🔒 Pantalla encendida continuamente';
            }
        } catch (err) {}
    }
    requestWakeLock();
    document.addEventListener('visibilitychange', () => {
        if (wakeLock !== null && document.visibilityState === 'visible') requestWakeLock();
    });

    // 2. Referencias al DOM
    const svg = document.getElementById('windSvg');
    const originalCrossLines = document.getElementById('originalCrossLines');
    const clockTicks = document.getElementById('clockTicks');
    const nodesGroup = document.getElementById('nodesGroup');
    const windArrow = document.getElementById('windArrow');
    const windCenter = document.getElementById('windCenter');
    const vientoInput = document.getElementById('viento');
    const distanciaInput = document.getElementById('distancia');
    const carGroupSelect = document.getElementById('carGroup');
    const resetButton = document.getElementById('reset-button');

    // 3. Cargar dinámicamente los grupos desde carros.js
    GRUPOS_CARROS.forEach((carro, idx) => {
        const opt = document.createElement('option');
        opt.value = carro.id;
        opt.textContent = carro.nombre;
        if (idx === 0) opt.selected = true;
        carGroupSelect.appendChild(opt);
    });

    // 4. Configuración del Reloj SVG (12 horas + 32 nodos)
    const centerX = 180, centerY = 180, radius = 138, labelRadius = 160;
    const numCheckboxes = FACTORES_VIENTO.length;
    const specialIndices = [0, 4, 8, 12, 16, 20, 24, 28];
    const blueIndices = [1, 18];
    let selectedIndex = -1;

    function drawOriginalLine(idx1, idx2) {
        const a1 = -Math.PI / 2 - (idx1 / numCheckboxes) * 2 * Math.PI;
        const a2 = -Math.PI / 2 - (idx2 / numCheckboxes) * 2 * Math.PI;
        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line.setAttribute('x1', centerX + Math.cos(a1) * radius);
        line.setAttribute('y1', centerY + Math.sin(a1) * radius);
        line.setAttribute('x2', centerX + Math.cos(a2) * radius);
        line.setAttribute('y2', centerY + Math.sin(a2) * radius);
        line.setAttribute('stroke', 'rgba(255, 255, 255, 0.14)');
        line.setAttribute('stroke-width', '1.5');
        originalCrossLines.appendChild(line);
    }
    drawOriginalLine(0, 16);
    drawOriginalLine(4, 20);
    drawOriginalLine(8, 24);
    drawOriginalLine(12, 28);

    for (let i = 0; i < 12; i++) {
        const angle = (i * 30 - 90) * Math.PI / 180;
        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line.setAttribute('x1', centerX + (radius - 18) * Math.cos(angle));
        line.setAttribute('y1', centerY + (radius - 18) * Math.sin(angle));
        line.setAttribute('x2', centerX + radius * Math.cos(angle));
        line.setAttribute('y2', centerY + radius * Math.sin(angle));
        line.setAttribute('stroke', '#22c55e');
        line.setAttribute('stroke-width', i % 3 === 0 ? '4.5' : '2.8');
        clockTicks.appendChild(line);

        const hourNum = i === 0 ? 12 : i;
        const hText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        hText.setAttribute('x', centerX + (radius - 32) * Math.cos(angle));
        hText.setAttribute('y', centerY + (radius - 32) * Math.sin(angle));
        hText.setAttribute('text-anchor', 'middle');
        hText.setAttribute('dominant-baseline', 'central');
        hText.setAttribute('font-size', '12');
        hText.setAttribute('font-weight', 'bold');
        hText.setAttribute('fill', '#e2e8f0');
        hText.textContent = hourNum;
        clockTicks.appendChild(hText);
    }

    for (let i = 0; i < numCheckboxes; i++) {
        const angle = -Math.PI / 2 - (i / numCheckboxes) * 2 * Math.PI;
        const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        circle.setAttribute('cx', centerX + Math.cos(angle) * radius);
        circle.setAttribute('cy', centerY + Math.sin(angle) * radius);
        circle.setAttribute('r', '6.5');
        circle.setAttribute('stroke', '#030712');
        circle.setAttribute('stroke-width', '1.5');
        circle.setAttribute('id', `node-${i}`);
        circle.setAttribute('fill', specialIndices.includes(i) ? '#ef4444' : (blueIndices.includes(i) ? '#3b82f6' : '#ffffff'));
        nodesGroup.appendChild(circle);

        const tx = centerX + Math.cos(angle) * labelRadius;
        const ty = centerY + Math.sin(angle) * labelRadius;

        // Fondo oscuro pequeño para que la línea punteada no tache el 0.2 ni otros números
        const bgRect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        bgRect.setAttribute('x', tx - 14);
        bgRect.setAttribute('y', ty - 6);
        bgRect.setAttribute('width', '28');
        bgRect.setAttribute('height', '12');
        bgRect.setAttribute('rx', '3');
        bgRect.setAttribute('fill', '#030712');
        nodesGroup.appendChild(bgRect);

        const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        text.setAttribute('x', tx);
        text.setAttribute('y', ty);
        text.setAttribute('text-anchor', 'middle');
        text.setAttribute('dominant-baseline', 'central');
        text.setAttribute('font-size', '9');
        text.setAttribute('font-weight', '700');
        text.setAttribute('font-family', 'Orbitron');
        text.setAttribute('opacity', '0.92');
        text.setAttribute('fill', specialIndices.includes(i) ? '#f87171' : (blueIndices.includes(i) ? '#60a5fa' : '#94a3b8'));
        text.textContent = FACTORES_VIENTO[i];
        nodesGroup.appendChild(text);
    }

    // 5. Interacción táctil / mouse en el reloj
    function handleTouch(e) {
        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        const clientY = e.touches ? e.touches[0].clientY : e.clientY;
        const pt = svg.createSVGPoint();
        pt.x = clientX;
        pt.y = clientY;
        const svgP = pt.matrixTransform(svg.getScreenCTM().inverse());
        const dx = svgP.x - centerX, dy = svgP.y - centerY;

        let angle = Math.atan2(dy, dx);
        let normalizedAngle = -Math.PI / 2 - angle;
        while (normalizedAngle < 0) normalizedAngle += 2 * Math.PI;
        selectedIndex = Math.round((normalizedAngle / (2 * Math.PI)) * numCheckboxes) % numCheckboxes;

        windArrow.setAttribute('x2', centerX + (radius - 18) * Math.cos(angle));
        windArrow.setAttribute('y2', centerY + (radius - 18) * Math.sin(angle));
        windArrow.style.display = 'block';
        windCenter.style.display = 'block';

        for (let i = 0; i < numCheckboxes; i++) {
            const node = document.getElementById(`node-${i}`);
            node.setAttribute('r', i === selectedIndex ? '10' : '6.5');
            node.setAttribute('fill', i === selectedIndex ? '#facc15' : (specialIndices.includes(i) ? '#ef4444' : (blueIndices.includes(i) ? '#3b82f6' : '#ffffff')));
        }
        calculateResult();
    }

    let isDragging = false;
    svg.addEventListener('mousedown', (e) => { isDragging = true; handleTouch(e); });
    svg.addEventListener('mousemove', (e) => { if (isDragging) handleTouch(e); });
    svg.addEventListener('mouseup', () => { isDragging = false; });
    svg.addEventListener('touchstart', (e) => { isDragging = true; handleTouch(e); }, { passive: true });
    svg.addEventListener('touchmove', (e) => { if (isDragging) handleTouch(e); }, { passive: true });
    svg.addEventListener('touchend', () => { isDragging = false; });

    // 6. Cálculo de Ángulo + Fuerza Estática + Automática (>80° favor, viento abajo 5-7 y +0.50 en 4:30 / 7:30)
    function calculateResult() {
        const vientoValue = parseFloat(vientoInput.value);
        const distValue = parseInt(distanciaInput.value);
        const carroActual = GRUPOS_CARROS.find(c => c.id === carGroupSelect.value) || GRUPOS_CARROS[0];
        const carOffset = carroActual.offset70;
        const tablaActual = carroActual.tabla || TABLA_REGLA_20;
        const decrementGroup = [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16];
        // Bolitas de viento fuerte hacia abajo (alrededor de las 5, 6 y 7 del reloj)
        const downwardIndices = [13, 14, 15, 16, 17, 18, 19];
        // Índices exactos: 4:30 (0.35) y 7:30 (0.6)
        const extraHalfPoints = [12, 20];

        let isContra = null;
        let angleResult = null;

        if (selectedIndex !== -1 && !isNaN(vientoValue) && vientoInput.value.trim() !== '') {
            const checkboxNum = selectedIndex + 1;
            const checkboxValue = FACTORES_VIENTO[selectedIndex];
            const effect = checkboxValue * vientoValue;

            isContra = decrementGroup.includes(checkboxNum);
            angleResult = isContra ? (70 - effect) : (70 + effect);
            document.getElementById('dispAngle').innerText = `${angleResult.toFixed(1)}°`;
        } else {
            document.getElementById('dispAngle').innerText = '--°';
        }

        const rowContra = document.getElementById('rowVientoContra');
        const rowFavor = document.getElementById('rowVientoFavor');
        rowContra.classList.remove('active-wind');
        rowFavor.classList.remove('active-wind');

        if (!isNaN(distValue) && distValue > 0 && tablaActual[distValue]) {
            const basePower = tablaActual[distValue];
            const staticPower = Math.max(0.1, basePower + carOffset);
            let autoPower = staticPower;
            const extraWind = (!isNaN(vientoValue) && vientoValue > 15) ? (vientoValue - 15) : 0;
            const windFactor = (selectedIndex !== -1) ? FACTORES_VIENTO[selectedIndex] : 0;
            const isDownwardWind = (selectedIndex !== -1 && downwardIndices.includes(selectedIndex));
            const isExtraHalf = (selectedIndex !== -1 && extraHalfPoints.includes(selectedIndex));
            const windPowerAdjContra = extraWind > 0 ? (0.10 + extraWind * 0.02) * windFactor : 0;
            const isHighAngleFavor = (angleResult !== null && angleResult > 80);
            const windPowerAdjFavor = (extraWind > 0 && !isHighAngleFavor && !isDownwardWind && !isExtraHalf) ? (0.08 + extraWind * 0.02) * windFactor : 0;

            if (!isNaN(vientoValue) && !isNaN(distValue) && isExtraHalf && vientoValue > 15) {
                // Aumenta media barra (+0.50) en esos dos puntos (4:30 y 7:30)
                autoPower = Math.min(4.0, staticPower + 0.50);
                rowContra.classList.add('active-wind');
            } else if (!isNaN(vientoValue) && !isNaN(distValue) && isDownwardWind && vientoValue >= 10) {
                // Viento hacia abajo aplasta la bala: en vez de restar, suma fuerza extra
                const downBonus = (vientoValue - 8) * 0.025;
                autoPower = Math.min(4.0, staticPower + downBonus);
                rowContra.classList.add('active-wind');
            } else if (!isNaN(vientoValue) && vientoValue > 15 && isContra !== null) {
                if (isContra) {
                    autoPower = staticPower + windPowerAdjContra;
                    rowContra.classList.add('active-wind');
                } else {
                    autoPower = Math.max(0, staticPower - windPowerAdjFavor);
                    rowFavor.classList.add('active-wind');
                }
            }

            document.getElementById('dispStaticPower').innerText = staticPower.toFixed(2);
            document.getElementById('dispAutoPower').innerText = autoPower.toFixed(2);

            document.getElementById('valSubida').innerText = (autoPower + 0.15).toFixed(2);
            document.getElementById('valBajada').innerText = Math.max(0, autoPower - 0.10).toFixed(2);
            document.getElementById('valVientoContra').innerText = (staticPower + windPowerAdjContra).toFixed(2);
            document.getElementById('valVientoFavor').innerText = Math.max(0, staticPower - windPowerAdjFavor).toFixed(2);
        } else {
            document.getElementById('dispStaticPower').innerText = '--';
            document.getElementById('dispAutoPower').innerText = '--';
            document.getElementById('valSubida').innerText = '--';
            document.getElementById('valBajada').innerText = '--';
            document.getElementById('valVientoContra').innerText = '--';
            document.getElementById('valVientoFavor').innerText = '--';
        }
    }

    vientoInput.addEventListener('input', calculateResult);
    distanciaInput.addEventListener('input', calculateResult);
    carGroupSelect.addEventListener('change', calculateResult);
    resetButton.addEventListener('click', () => {
        selectedIndex = -1;
        vientoInput.value = '';
        distanciaInput.value = '';
        windArrow.style.display = 'none';
        windCenter.style.display = 'none';
        for (let i = 0; i < numCheckboxes; i++) {
            const node = document.getElementById(`node-${i}`);
            node.setAttribute('r', '6.5');
            node.setAttribute('fill', specialIndices.includes(i) ? '#ef4444' : (blueIndices.includes(i) ? '#3b82f6' : '#ffffff'));
        }
        calculateResult();
    });

    // 7. Botones rápidos - y + (compatible con toque rápido en cel)
    document.querySelectorAll('.step-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = btn.getAttribute('data-target');
            const input = document.getElementById(targetId);
            if (!input) return;
            const step = parseInt(btn.getAttribute('data-step'), 10) || 0;
            const min = parseInt(input.min, 10) || 0;
            const max = parseInt(input.max, 10) || 60;
            const defaultVal = parseInt(input.placeholder, 10) || 0;
            const current = input.value.trim() === '' ? defaultVal : parseInt(input.value, 10);
            const next = Math.min(max, Math.max(min, current + step));
            input.value = next;
            calculateResult();
        });
    });
});
