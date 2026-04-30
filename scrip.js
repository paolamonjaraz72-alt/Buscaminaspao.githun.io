<scrip>
* {
    box-sizing: border-box;
    font-family: 'Segoe UI', sans-serif;
    user-select: none;
}

body {
    margin: 0;
    background: linear-gradient(135deg, #FDE2E4, #E2ECE9, #BEE1E6);
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 20px;
    color: #6D6875;
}

h1 {
    margin: 10px 0;
    text-shadow: 0 0 8px #FFB5A7;
    color: #8E7DBE;
}

.panel {
    background: rgba(255, 255, 255, 0.6);
    backdrop-filter: blur(10px);
    padding: 15px 20px;
    border-radius: 15px;
    margin-bottom: 10px;
    display: flex;
    gap: 15px;
    align-items: center;
    flex-wrap: wrap;
    justify-content: center;
    border: 2px solid #FEC5BB;
}

.panel-stats {
    background: rgba(255, 255, 255, 0.5);
    backdrop-filter: blur(10px);
    padding: 10px 20px;
    border-radius: 12px;
    margin-bottom: 15px;
    display: flex;
    gap: 25px;
    align-items: center;
    flex-wrap: wrap;
    justify-content: center;
    font-size: 15px;
    border: 2px solid #D8E2DC;
}

.stat {
    background: rgba(190, 225, 230, 0.5);
    padding: 5px 12px;
    border-radius: 8px;
    font-weight: bold;
    color: #6D6875;
}

.stat span {
    color: #F28482;
}

.contador {
    background: #FFFFFF;
    color: #F28482;
    font-family: monospace;
    font-size: 24px;
    padding: 5px 10px;
    border-radius: 5px;
    min-width: 70px;
    text-align: center;
    border: 2px inset #FEC5BB;
}

button, select {
    padding: 8px 12px;
    border: none;
    border-radius: 8px;
    background: linear-gradient(45deg, #FFDAB9, #FEC5BB);
    color: #6D6875;
    cursor: pointer;
    font-weight: bold;
}

button:hover {
    transform: scale(1.05);
    filter: brightness(1.05);
}
select { background: #FFF1E6; color: #6D6875; }

#estado {
    font-size: 28px;
    cursor: pointer;
    width: 40px;
    text-align: center;
}

#tablero {
    display: grid;
    gap: 2px;
    background: #D8E2DC;
    padding: 3px;
    border: 3px outset #FEC5BB;
    border-radius: 5px;
}

.casilla {
    width: 30px;
    height: 30px;
    background: #E8E8E4;
    border: 3px outset #FFFFFF;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: bold;
    font-size: 16px;
    cursor: pointer;
    transition: all 0.1s;
    color: #6D6875;
}

.casilla:hover { background: #F8F9FA; }
.revelada { border: 1px solid #D8E2DC; background: #FAE1DD; cursor: default; }
.bandera { color: #F28482; }
.mina { background: #FFB5A7!important; animation: explotar 0.6s; }

@keyframes explotar {
    0% { transform: scale(1); }
    20% { transform: scale(1.5) rotate(-15deg); }
    40% { transform: scale(1.2) rotate(15deg); }
    60% { transform: scale(1.4) rotate(-10deg); }
    80% { transform: scale(1.1) rotate(5deg); }
    100% { transform: scale(1); }
}

.c1 { color: #A9DEF9; }.c2 { color: #9CADCE; }.c3 { color: #F4ACB7; }
.c4 { color: #C8B6FF; }.c5 { color: #E7C6FF; }.c6 { color: #B8C0FF; }
.c7 { color: #6D6875; }.c8 { color: #ADB5BD; }

#records {
    margin-top: 15px;
    background: rgba(255, 255, 255, 0.6);
    padding: 10px 20px;
    border-radius: 10px;
    font-size: 14px;
    border: 2px solid #BEE1E6;
    color: #6D6875;
}

.modal {
    display: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(253, 226, 228, 0.85);
    backdrop-filter: blur(5px);
    z-index: 1000;
    align-items: center;
    justify-content: center;
}

.modal.mostrar {
    display: flex;
    animation: aparecer 0.3s;
}

@keyframes aparecer {
    from { opacity: 0; transform: scale(0.8); }
    to { opacity: 1; transform: scale(1); }
}

.modal-contenido {
    background: linear-gradient(135deg, #FFF1E6, #FDE2E4);
    padding: 30px 40px;
    border-radius: 20px;
    text-align: center;
    border: 3px solid #FEC5BB;
    box-shadow: 0 0 30px rgba(254, 197, 187, 0.8);
    color: #6D6875;
}

.modal-contenido h2 {
    margin: 0 0 15px 0;
    font-size: 40px;
    text-shadow: 0 0 10px #FFB5A7;
}

.modal-contenido p { font-size: 18px; margin: 10px 0; }
.modal-contenido button { margin-top: 20px; padding: 12px 30px; font-size: 16px; }

.reproductor {
    position: fixed;
    bottom: 20px;
    right: 20px;
    background: rgba(255, 255, 255, 0.7);
    backdrop-filter: blur(10px);
    padding: 12px 18px;
    border-radius: 50px;
    display: flex;
    gap: 10px;
    align-items: center;
    border: 2px solid #FEC5BB;
}

.reproductor button {
    padding: 8px 12px;
    font-size: 18px;
}

.volumen {
    width: 80px;
}

@media (max-width: 600px) {
.casilla { width: 25px; height: 25px; font-size: 14px; }
.reproductor { bottom: 10px; right: 10px; scale: 0.9; }
.panel { padding: 10px; gap: 8px; }
.panel-stats { gap: 15px; font-size: 13px; }
}
</style>