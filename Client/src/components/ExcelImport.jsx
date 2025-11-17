import React, { useState, useRef } from 'react';
import { Button } from 'primereact/button';
import { Toast } from 'primereact/toast';
import { ExcelImportService } from '../services/api';

export default function ExcelImport() {
    const [file, setFile] = useState(null);
    const [progress, setProgress] = useState(0);
    const toast = useRef(null);

    const handleUpload = async () => {
        if (!file) {
            toast.current.show({ severity: 'warn', summary: 'אזהרה', detail: 'בחר קובץ לפני העלאה' });
            return;
        }

        try {
            await ExcelImportService.importExcel(file, (e) => {
                const percent = Math.round((e.loaded * 100) / e.total);
                setProgress(percent);
            });
            toast.current.show({ severity: 'success', summary: 'הצלחה', detail: 'הקובץ הועלה בהצלחה!' });
            setFile(null);
            setProgress(0);
        } catch (error) {
            toast.current.show({ severity: 'error', summary: 'שגיאה', detail: error.response?.data || error.message });
            setProgress(0);
        }
    };

    return (
        <div>
            <Toast ref={toast} />
            <input type="file" onChange={(e) => setFile(e.target.files[0])} />
            <Button label="העלה קובץ" onClick={handleUpload} />
            {progress > 0 && <p>Progress: {progress}%</p>}
        </div>
    );
}
