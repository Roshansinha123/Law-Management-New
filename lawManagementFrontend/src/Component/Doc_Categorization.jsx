import React, { useState } from 'react';
import jsPDF from 'jspdf';
import { saveAs } from 'file-saver';
import { Document, Packer, Paragraph, TextRun } from 'docx';

const Doc_Categorization = () => {
  const [formData, setFormData] = useState({
    documentId: 'Id',
    uploadedFile: 'Image',
    category: 'Category1',
    tags: ['Tag1', 'Tag2'],
    keywords: ['Keyword1', 'Keyword2'],
    dateUploaded: '',
    lastAccessed: '',
    caseId: 'id1',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleDownloadPDF = () => {
    const pdf = new jsPDF();
    pdf.setFontSize(16);
    pdf.text('Document Information', 20, 20);

    pdf.setFontSize(12);
    pdf.text(`Document ID: ${formData.documentId}`, 20, 40);
    pdf.text(`Uploaded File: ${formData.uploadedFile}`, 20, 50);
    pdf.text(`Category: ${formData.category}`, 20, 60);
    pdf.text(`Tags: ${formData.tags.join(', ')}`, 20, 70);
    pdf.text(`Keywords: ${formData.keywords.join(', ')}`, 20, 80);
    pdf.text(`Date Uploaded: ${formData.dateUploaded}`, 20, 90);
    pdf.text(`Last Accessed: ${formData.lastAccessed}`, 20, 100);
    pdf.text(`Linked Case ID: ${formData.caseId}`, 20, 110);

    pdf.save('document.pdf');
  };

  const handleDownloadDoc = async () => {
    const doc = new Document({
      sections: [
        {
          properties: {},
          children: [
            new Paragraph({
              children: [
                new TextRun({
                  text: 'Document Information',
                  bold: true,
                  size: 32,
                }),
              ],
            }),
            new Paragraph(`Document ID: ${formData.documentId}`),
            new Paragraph(`Uploaded File: ${formData.uploadedFile}`),
            new Paragraph(`Category: ${formData.category}`),
            new Paragraph(`Tags: ${formData.tags.join(', ')}`),
            new Paragraph(`Keywords: ${formData.keywords.join(', ')}`),
            new Paragraph(`Date Uploaded: ${formData.dateUploaded}`),
            new Paragraph(`Last Accessed: ${formData.lastAccessed}`),
            new Paragraph(`Linked Case ID: ${formData.caseId}`),
          ],
        },
      ],
    });

    const blob = await Packer.toBlob(doc);
    saveAs(blob, 'document.docx');
  };

  return (
    <div className="p-6 bg-white shadow rounded-2xl max-w-md mx-auto">
      <h2 className="text-xl font-semibold mb-4">Document Information</h2>

      <form>
        <div className="mb-4">
          <label className="block text-gray-600">Document ID</label>
          <p>{formData.documentId}</p>
        </div>

        <div className="mb-4">
          <label className="block text-gray-600">Uploaded File</label>
          <div>{formData.uploadedFile}</div>
        </div>

        <div className="mb-4 flex gap-x-3">
          <label className="text-gray-600">Detected Category</label>
          <select name="category" value={formData.category} onChange={handleChange}>
            <option value="category1">category1</option>
            <option value="category2">category2</option>
          </select>
        </div>

        <div className="mb-4">
          <label className="block text-gray-600">Auto-Generated Tags</label>
          <ul className="list-disc list-inside text-gray-800">
            {formData.tags.map((tag, index) => (
              <li key={index}>{tag}</li>
            ))}
          </ul>
        </div>

        <div className="mb-4">
          <label className="block text-gray-600">Detected Keywords</label>
          <ul className="list-disc list-inside text-gray-800">
            {formData.keywords.map((keyword, index) => (
              <li key={index}>{keyword}</li>
            ))}
          </ul>
        </div>

        <div className="mb-4 grid grid-cols-2 gap-4">
          <div>
            <label className="block text-gray-600">Date Uploaded</label>
            <input type="date" name="dateUploaded" value={formData.dateUploaded} onChange={handleChange} className="w-full p-2 border rounded-lg" />
          </div>
          <div>
            <label className="block text-gray-600">Last Accessed</label>
            <input type="date" name="lastAccessed" value={formData.lastAccessed} onChange={handleChange} className="w-full p-2 border rounded-lg" />
          </div>
        </div>

        <div className="mb-4 flex gap-x-3">
          <label className="text-gray-600">Linked Case ID</label>
          <select name="caseId" value={formData.caseId} onChange={handleChange}>
            <option value="id1">id1</option>
            <option value="id2">id2</option>
          </select>
        </div>
      </form>
      <div className='space-x-4'>
        <button onClick={handleDownloadPDF} className=" cursor-pointer bg-blue-500 text-white px-4 py-2 rounded-lg">
          Download PDF
        </button>
        <button onClick={handleDownloadDoc} className="cursor-pointer bg-blue-500 text-white px-4 py-2 rounded-lg">
          Download DOCX
        </button>
      </div>

    </div>
  );
};

export default Doc_Categorization;
