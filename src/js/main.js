
const logoInput = document.getElementById("logoInput");
const logoPreviewBig = document.getElementById("logoPreviewBig");
const titleInput = document.getElementById("titleInput");
const weekInput = document.getElementById("weekInput");
const tableBody = document.getElementById("tableBody");

if (titleInput) {
    titleInput.addEventListener("input", () => {
        const titlePreview = document.getElementById("titlePreview");
        if (titlePreview) {
            titlePreview.textContent = titleInput.value || "EMPLOI DU TEMPS";
        }
    });
}

if (weekInput) {
    weekInput.addEventListener("input", () => {
        const weekPreview = document.getElementById("weekPreview");
        if (weekPreview) {
            weekPreview.textContent = weekInput.value || "Semaine ...";
        }
    });
}

if (logoInput && logoPreviewBig) {
    logoInput.addEventListener("change", function (e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function (ev) {
                logoPreviewBig.src = ev.target.result;
                logoPreviewBig.classList.remove("hidden");
            };
            reader.readAsDataURL(file);
        }
    });
}

function addRow() {
    const day = document.getElementById("day").value.trim();
    const morning = document.getElementById("morning").value.trim();
    const brk = document.getElementById("break").value.trim();
    const afternoon = document.getElementById("afternoon").value.trim();

    if (!day) return alert("Le jour est obligatoire !");

    const row = `
                <tr class="tr_edt">
                    <td>${day}</td>
                    <td>${morning}</td>
                    <td>${brk || "Pause (12h-13h)"}</td>
                    <td>${afternoon}</td>
                </tr>
            `;
    tableBody.innerHTML += row;

    document.getElementById("day").value = "";
    document.getElementById("morning").value = "";
    document.getElementById("afternoon").value = "";
}

function downloadPNG() {
    const node = document.getElementById("edt");

    const now = new Date();
    const dateHeure = 
        now.getFullYear() + "-" +
        String(now.getMonth() + 1).padStart(2, '0') + "-" +
        String(now.getDate() + 1).padStart(2, '0') + "-" +
        String(now.getHours() + 1).padStart(2, '0') + "-" +
        String(now.getMinutes() + 1).padStart(2, '0') + "-" +
        String(now.getSeconds() + 1).padStart(2, '0')

    function shouldInclude(domNode) {
        return !(domNode.tagName === "IMG" && (!domNode.getAttribute("src") || domNode.getAttribute("src") === ""));
    }

    htmlToImage.toPng(node, {
        cacheBust: true,
        pixelRatio: 3,
        backgroundColor: "#ffffff",
        skipFonts: false,
        filter: shouldInclude,
        onImageErrorHandler: () => true,
        style: {
            width: `${node.scrollWidth}px`,
            height: `${node.scrollHeight}px`
        }
    })
        .then((dataUrl) => {
            const link = document.createElement("a");
            link.download = `EDT_Generator_${dateHeure}.png`;
            link.href = dataUrl;
            link.click();
        })
        .catch((error) => {
            console.error("Export PNG impossible", error);
            alert("L’export PNG a échoué. Veuillez réessayer.");
        });
}




const originale = document.querySelector(".content_gen");
const splash = document.querySelector(".splash");

if (splash && originale) {
    setTimeout(() => {
        splash.style.display = "none";
        originale.style.display = "block";
    }, 3000);
}