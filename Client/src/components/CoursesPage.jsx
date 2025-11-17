import React, { useEffect, useState, useRef } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Button } from 'primereact/button';
import { Toast } from 'primereact/toast';
import ManageCourseDialog from './ManageCourseDialog';
import { CoursesService } from '../services/api';

export default function CoursesPage() {
    const [courses, setCourses] = useState([]);
    const [selectedCourse, setSelectedCourse] = useState(null);
    const [showDialog, setShowDialog] = useState(false);
    const toast = useRef(null);

    const loadCourses = async () => {
        try {
            const res = await CoursesService.getAll();
            setCourses(res.data);
        } catch (err) {
            toast.current.show({ severity: 'error', summary: 'שגיאה', detail: 'לא ניתן לטעון חוגים' });
        }
    };

    useEffect(() => { loadCourses(); }, []);

    const handleDialogClose = () => {
        setShowDialog(false);
        setSelectedCourse(null);
        loadCourses();
    };

    return (
        <div>
            <Toast ref={toast} />

            <Button
                label="הוסף חוג חדש"
                icon="pi pi-plus"
                className="p-button-success mb-3"
                onClick={() => setShowDialog(true)}
            />

            <DataTable value={courses} responsiveLayout="scroll">
                <Column field="name" header="שם" />
                <Column field="day" header="יום" />
                <Column field="hour" header="שעה" />
                <Column field="targetClass" header="כיתה יעד" />
                <Column field="price" header="מחיר" />
                <Column field="teacherName" header="מורה" />
                <Column field="teacherPayment" header="תשלום מורה" />
                <Column field="lessonsCount" header="מספר שיעורים" />
                <Column field="months" header="חודשים" />
                <Column
                    header="פעולות"
                    body={(row) => (
                        <div className="flex gap-2">
                            <Button
                                icon="pi pi-pencil"
                                className="p-button-warning p-button-sm"
                                onClick={() => { setSelectedCourse(row); setShowDialog(true); }}
                            />
                        </div>
                    )}
                />
            </DataTable>

            {showDialog && (
                <ManageCourseDialog
                    visible={showDialog}
                    onHide={handleDialogClose}
                    editCourse={selectedCourse}
                />
            )}
        </div>
    );
}
