import React, { useState, useEffect, useRef } from 'react';
import { Dialog } from 'primereact/dialog';
import { InputText } from 'primereact/inputtext';
import { InputNumber } from 'primereact/inputnumber';
import { Dropdown } from 'primereact/dropdown';
import { Button } from 'primereact/button';
import { Toast } from 'primereact/toast';
import { CoursesService, TeachersService } from '../services/api';

export default function ManageCourseDialog({ visible, onHide, editCourse }) {
    const [course, setCourse] = useState({
        name: '',
        day: '',
        hour: '',
        targetClass: '',
        price: null,
        teacherId: null,
        teacherPayment: null,
        lessonsCount: null,
        months: null
    });

    const [teachers, setTeachers] = useState([]);
    const toast = useRef(null);

    const days = ["ראשון", "שני", "שלישי", "רביעי", "חמישי"];
    const hours = ["13:30", "14:15", "15:00", "16:00"];

    useEffect(() => {
        // טוען מורים
        const loadTeachers = async () => {
            try {
                const res = await TeachersService.getAll();
                // רק מספרים/strings כ-value
                setTeachers(res.data.map(t => ({ label: t.name, value: t.teacherId })));
            } catch (err) {
                toast.current.show({ severity: 'error', summary: 'שגיאה', detail: 'לא ניתן לטעון מורים' });
            }
        };
        loadTeachers();

        if (editCourse) {
            setCourse({
                ...editCourse,
                teacherId: editCourse.teacherId ? { label: editCourse.teacherName, value: editCourse.teacherId } : null,
                day: editCourse.day ? { label: editCourse.day, value: editCourse.day } : '',
                hour: editCourse.hour ? { label: editCourse.hour, value: editCourse.hour } : ''

            });
        } else {
            setCourse({
                name: '',
                day: '',
                hour: '',
                targetClass: '',
                price: null,
                teacherId: null,
                teacherPayment: null,
                lessonsCount: null,
                months: null
            });
        }
    }, [editCourse, visible]);
    const saveCourse = async () => {
        try {
           const data={...course,teacherId:course.teacherId?.value || null,day:course.day?.value || '',hour:course.hour?.value || ''} // המרה חזרה לערכים פשוטים
            if (editCourse) {
                await CoursesService.update(course.courseId, data);
                toast.current.show({ severity: 'success', summary: 'הצלחה', detail: 'החוג עודכן' });
            } else {
                await CoursesService.create(data);
                toast.current.show({ severity: 'success', summary: 'הצלחה', detail: 'חוג נוסף' });
            }
            onHide();
        } catch (err) {
            toast.current.show({ severity: 'error', summary: 'שגיאה', detail: 'לא ניתן לשמור את החוג' });
        }
    };

    return (
        <Dialog
            header={editCourse ? 'עריכת חוג' : 'חוג חדש'}
            visible={visible}
            onHide={onHide}
            style={{ width: '500px' }}
        >
            <Toast ref={toast} />
            <div className="p-fluid flex flex-column gap-3">
                <InputText
                    placeholder="שם חוג"
                    value={course.name}
                    onChange={e => setCourse({ ...course, name: e.target.value })}
                />

                <Dropdown
                    placeholder="יום"
                    value={course.day}
                    options={days.map(d => ({ label: d, value: d }))}
                    onChange={e => setCourse({ ...course, day: e.value })}
                    optionLabel="label"
                    
                />

                <Dropdown
                    placeholder="שעה"
                    value={course.hour}
                    options={hours.map(h => ({ label: h, value: h }))}
                    onChange={e => setCourse({ ...course, hour: e.value })}
                    optionLabel="label"
                />

                <InputText
                    placeholder="כיתות יעד"
                    value={course.targetClass}
                    onChange={e => setCourse({ ...course, targetClass: e.target.value })}
                />

                <InputNumber
                    placeholder="מחיר"
                    value={course.price}
                    onValueChange={e => setCourse({ ...course, price: e.value })}
                    mode="currency"
                    currency="ILS"
                    locale="he-IL"
                />

                <Dropdown
                    placeholder="בחר מורה"
                    value={course.teacherId}
                    options={teachers}
                    onChange={e => setCourse({ ...course, teacherId: e.value })}
                    optionLabel="label"
                />

                <InputNumber
                    placeholder="תשלום מורה"
                    value={course.teacherPayment}
                    onValueChange={e => setCourse({ ...course, teacherPayment: e.value })}
                />

                <InputNumber
                    placeholder="מספר שיעורים"
                    value={course.lessonsCount}
                    onValueChange={e => setCourse({ ...course, lessonsCount: e.value })}
                />

                <InputNumber
                    placeholder="מספר חודשים"
                    value={course.months}
                    onValueChange={e => setCourse({ ...course, months: e.value })}
                />

                <div className="flex justify-end mt-2">
                    <Button
                        label={editCourse ? 'עדכן חוג' : 'הוסף חוג'}
                        onClick={saveCourse}
                        className="p-button-success"
                    />
                </div>
            </div>
        </Dialog>
    );
}
