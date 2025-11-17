import React, { useState, useRef } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Toast } from 'primereact/toast';
import { Button } from 'primereact/button';
import { StudentCourseService } from '../services/api';
import ManageStudentCoursesDialog from './ManageStudentCoursesDialog';

export default function StudentsTable({ students, onStudentsChange, loading }) {
    const [expandedRows, setExpandedRows] = useState(null);
    const [coursesByStudent, setCoursesByStudent] = useState({});
    const [selectedStudent, setSelectedStudent] = useState(null);
    const [editingCourse, setEditingCourse] = useState(null);
    const [showDialog, setShowDialog] = useState(false);
    const toast = useRef(null);

    const onRowToggle = (e) => setExpandedRows(e.data);

    const onRowExpand = async (e) => {
        const student = e.data;
        if (coursesByStudent[student.studentId]) return;

        try {
            const res = await StudentCourseService.getAllByStudentIdAsync(student.studentId);
            setCoursesByStudent(prev => ({ ...prev, [student.studentId]: res.data }));
        } catch (err) {
            toast.current.show({
                severity: 'error',
                summary: 'שגיאה',
                detail: 'לא ניתן לטעון את החוגים'
            });
        }
    };

    const rowExpansionTemplate = (student) => {
        const courses = coursesByStudent[student.studentId];
        if (!courses) return  <div style={{ padding: '1rem' }}>טוען חוגים...</div>;
!courses ||courses.length===0? <div style={{ padding: '1rem' }}>אין חוגים לתלמיד זה.</div>: <div style={{ padding: '1rem' }}>טוען חוגים...</div>;
        return (
            <div style={{ padding: '1rem' }}>
                <DataTable value={courses}>
                    <Column field="courseName" header="שם חוג" />
                    <Column field="numOfMonths" header="מספר חודשים" />
                    <Column field="transportation" header="הסעה" body={row => row.transportation ? 'כן' : 'לא'} />
                    <Column field="discount" header="הנחה" />
                    <Column field="comments" header="הערות" />
                    <Column
                        header="פעולות"
                        body={row => (
                            <div className="flex gap-2">
                                <Button
                                    icon="pi pi-pencil"
                                    className="p-button-sm p-button-warning"
                                    onClick={() => {
                                        setSelectedStudent(student);
                                        setEditingCourse(row);
                                        setShowDialog(true);
                                    }}
                                />
                                <Button
                                    icon="pi pi-trash"
                                    className="p-button-sm p-button-danger"
                                    onClick={() => removeCourse(row)}
                                />
                            </div>
                        )}
                    />
                </DataTable>
            </div>
        );
    };

    const removeCourse = async (course) => {
        try {
          console.log(course);
          
            await StudentCourseService.delete(course.id);
            toast.current.show({
                severity: 'success',
                summary: 'נמחק',
                detail: `החוג "${course.courseName}" הוסר`
            });
            onStudentsChange();
            setCoursesByStudent({});
        } catch (err) {
            toast.current.show({
                severity: 'error',
                summary: 'שגיאה',
                detail: 'לא ניתן להסיר את החוג'
            });
        }
    };

    const actionsTemplate = (student) => (
        <Button
            label="הוסף חוג"
            icon="pi pi-plus"
            className="p-button-success p-button-sm"
            onClick={() => {
                setSelectedStudent(student);
                setEditingCourse(null);
                setShowDialog(true);
            }}
        />
    );

    return (
        <div>
            <Toast ref={toast} />
            <DataTable
                value={students}
                loading={loading}
                dataKey="studentId"
                expandedRows={expandedRows}
                onRowToggle={onRowToggle}
                onRowExpand={onRowExpand}
                rowExpansionTemplate={rowExpansionTemplate}
            >
                <Column expander style={{ width: '3em' }} />
                <Column field="firstName" header="שם" />
                <Column header="כיתה" body={row => `${row.class || ''} ${row.classNumber || ''}`} />
                <Column header="פעולות" body={actionsTemplate} />
            </DataTable>

            <ManageStudentCoursesDialog
                visible={showDialog}
                onHide={() => setShowDialog(false)}
                student={selectedStudent}
                editCourse={editingCourse}
                onChange={() => {
                    onStudentsChange();
                    setCoursesByStudent({});
                }}
            />
        </div>
    );
}
