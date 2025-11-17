import React, { useState, useEffect, useRef } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Button } from 'primereact/button';
import { Toast } from 'primereact/toast';
import ManageTeacherDialog from './ManageTeacherDialog';
import { TeachersService } from '../services/api';

export default function TeachersPage() {
    const [teachers, setTeachers] = useState([]);
    const [selectedTeacher, setSelectedTeacher] = useState(null);
    const [showDialog, setShowDialog] = useState(false);
    const toast = useRef(null);

    const loadTeachers = async () => {
        try {
            const res = await TeachersService.getAll();
            setTeachers(res.data);
        } catch (err) {
            toast.current.show({ severity: 'error', summary: 'שגיאה', detail: 'לא ניתן לטעון מורים' });
        }
    };

    useEffect(() => { loadTeachers(); }, []);

    const handleDialogClose = () => {
        setShowDialog(false);
        setSelectedTeacher(null);
        loadTeachers();
    };

    const deleteTeacher = async (teacher) => {
        if (!window.confirm(`בטוח שברצונך למחוק את המורה "${teacher.name}"?`)) return;
        try {
            await TeachersService.delete(teacher.teacherId);
            toast.current.show({ severity: 'success', summary: 'נמחק', detail: 'המורה נמחקה בהצלחה' });
            loadTeachers();
        } catch (err) {
            toast.current.show({ severity: 'error', summary: 'שגיאה', detail: 'לא ניתן למחוק את המורה' });
        }
    };

    return (
        <div>
            <Toast ref={toast} />

            <Button
                label="הוסף מורה חדש"
                icon="pi pi-plus"
                className="p-button-success mb-3"
                onClick={() => setShowDialog(true)}
            />

            <DataTable value={teachers} responsiveLayout="scroll">
                <Column field="name" header="שם" />
                <Column field="phone" header="טלפון" />
                <Column field="email" header="מייל" />
                <Column
                    header="פעולות"
                    body={(row) => (
                        <div className="flex gap-2">
                            <Button
                                icon="pi pi-pencil"
                                className="p-button-warning p-button-sm"
                                onClick={() => { setSelectedTeacher(row); setShowDialog(true); }}
                            />
                            <Button
                                icon="pi pi-trash"
                                className="p-button-danger p-button-sm"
                                onClick={() => deleteTeacher(row)}
                            />
                        </div>
                    )}
                />
            </DataTable>

            {showDialog && (
                <ManageTeacherDialog
                    visible={showDialog}
                    onHide={handleDialogClose}
                    editTeacher={selectedTeacher}
                />
            )}
        </div>
    );
}
