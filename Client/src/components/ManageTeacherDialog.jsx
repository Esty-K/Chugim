import React, { useState, useEffect, useRef } from 'react';
import { Dialog } from 'primereact/dialog';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
import { Toast } from 'primereact/toast';
import { TeachersService } from '../services/api';

export default function ManageTeacherDialog({ visible, onHide, editTeacher }) {
    const [teacher, setTeacher] = useState({ name: '', phone: '', email: '' });
    const toast = useRef(null);

    // טוען את הערכים הקיימים כשעורכים מורה
    useEffect(() => {
        if (editTeacher) {
            setTeacher({
                name: editTeacher.name || '',
                phone: editTeacher.phone || '',
                email: editTeacher.email || ''
            });
        } else {
            setTeacher({ name: '', phone: '', email: '' });
        }
    }, [editTeacher, visible]);

    const saveTeacher = async () => {
        try {
            if (editTeacher) {
                await TeachersService.update(editTeacher.teacherId, teacher);
                toast.current.show({ severity: 'success', summary: 'הצלחה', detail: 'המורה עודכנה' });
            } else {
                await TeachersService.create(teacher);
                toast.current.show({ severity: 'success', summary: 'הצלחה', detail: 'מורה נוספה' });
            }
            onHide();
        } catch (err) {
            toast.current.show({ severity: 'error', summary: 'שגיאה', detail: 'לא ניתן לשמור את המורה' });
        }
    };

    return (
        <Dialog
            header={editTeacher ? 'עריכת מורה' : 'מורה חדשה'}
            visible={visible}
            onHide={onHide}
            style={{ width: '400px' }}
        >
            <Toast ref={toast} />
            <div className="p-fluid flex flex-column gap-2">
                <InputText
                    placeholder="שם"
                    value={teacher.name}
                    onChange={e => setTeacher({ ...teacher, name: e.target.value })}
                />
                <InputText
                    placeholder="טלפון"
                    value={teacher.phone}
                    onChange={e => setTeacher({ ...teacher, phone: e.target.value })}
                />
                <InputText
                    placeholder="מייל"
                    value={teacher.email}
                    onChange={e => setTeacher({ ...teacher, email: e.target.value })}
                />

                <div className="flex justify-end mt-2">
                    <Button label={editTeacher ? 'עדכן מורה' : 'הוסף מורה'} onClick={saveTeacher} />
                </div>
            </div>
        </Dialog>
    );
}
