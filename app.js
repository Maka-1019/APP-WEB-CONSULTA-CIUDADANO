async function generarPDF() {
    const { jsPDF } = window.jspdf;

    const elemento = document.getElementById("lista-ciudadanos");

    // Convertir a imagen
    const canvas = await html2canvas(elemento);
    const imgData = canvas.toDataURL("image/png");

    // Crear PDF
    const pdf = new jsPDF("p", "mm", "a4");
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const imgProps = pdf.getImageProperties(imgData);
    const imgHeight = (imgProps.height * pdfWidth) / imgProps.width;

    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, imgHeight);
    pdf.save("ciudadanos_filtrados.pdf");
}
