import React, { useEffect, useState, useRef } from 'react'
import { Dialog } from 'primereact/dialog'
import { Dropdown } from 'primereact/dropdown'
import { Button } from 'primereact/button'
import { InputText } from 'primereact/inputtext'
import { InputNumber } from 'primereact/inputnumber'
import { Checkbox } from 'primereact/checkbox'
import { Toast } from 'primereact/toast'
import { CoursesService, StudentCourseService } from '../services/api'

export default function ManageStudentCoursesDialog({ visible, onHide, student, editCourse, onChange }) {
    const [courses, setCourses] = useState([])
    const [selectedCourse, setSelectedCourse] = useState(null)
    const [numOfMonths, setNumOfMonths] = useState(null)
    const [discount, setDiscount] = useState(null)
    const [comments, setComments] = useState('')
    const [transportation, setTransportation] = useState(false)
    const toastRef = useRef(null)

    useEffect(() => {
        if (visible && student) {
            loadCourses()
            if (editCourse) {
                console.log(editCourse);
                
                setSelectedCourse({ courseId: editCourse.courseId, name: editCourse.courseName })
                setNumOfMonths(editCourse.numOfMonths)
                setDiscount(editCourse.discount)
                setComments(editCourse.comments)
                setTransportation(editCourse.transportation)
            } else {
                resetForm()
            }
        }
    }, [visible, student, editCourse])

    async function loadCourses() {
        try {
            const res = await CoursesService.getAll()
            const current = student?.courses || []
if (editCourse) {
    const courseInList = res.data.find(c => c.courseId === editCourse.courseId);
    setSelectedCourse(courseInList);
}

            const available = res.data.filter(c =>
                !current.some(sc => sc.courseId === c.courseId) || (editCourse && editCourse.courseId === c.courseId)
            )

            setCourses(available)
        } catch (e) {
            console.error(e)
            toastRef.current?.show({
                severity: 'error',
                summary: 'שגיאה',
                detail: 'לא ניתן לטעון חוגים'
            })
        }
    }

    function resetForm() {
        setSelectedCourse(null)
        setNumOfMonths(null)
        setDiscount(null)
        setComments('')
        setTransportation(false)
    }

    function onCourseSelect(course) {
        setSelectedCourse(course)
        setNumOfMonths(course.months || 1)
    }

    async function saveCourse() {
        if (!selectedCourse || !student) return

        const payload = {
            studentId: student.studentId,
            courseId: selectedCourse.courseId,
            numOfMonths,
            discount,
            comments,
            transportation
        }

        try {
            if (editCourse) {
                await StudentCourseService.update(editCourse.id, payload)
                toastRef.current?.show({
                    severity: 'success',
                    summary: 'הצלחה',
                    detail: `החוג "${selectedCourse.name}" עודכן בהצלחה`
                })
            } else {
                await StudentCourseService.create(payload)
                toastRef.current?.show({
                    severity: 'success',
                    summary: 'הצלחה',
                    detail: `החוג "${selectedCourse.name}" נוסף בהצלחה`
                })
            }

            onChange?.()
            onHide?.()
        } catch (e) {
            console.error(e)
            toastRef.current?.show({
                severity: 'error',
                summary: 'שגיאה',
                detail: editCourse ? 'לא ניתן לעדכן את החוג' : 'לא ניתן להוסיף את החוג'
            })
        }
    }

    async function removeCourse(course) {
        try {
            await StudentCourseService.delete(course.id)
            toastRef.current?.show({
                severity: 'success',
                summary: 'נמחק',
                detail: `החוג "${course.name}" הוסר`
            })
            onChange?.()
        } catch (e) {
            console.error(e)
            toastRef.current?.show({
                severity: 'error',
                summary: 'שגיאה',
                detail: 'לא ניתן להסיר את החוג'
            })
        }
    }

    if (!student) return null

    return (
        <>
            <Toast ref={toastRef} />
            <Dialog
                header={editCourse ? "עריכת חוג" : "הוספת חוג"}
                visible={visible}
                onHide={onHide}
                style={{ width: '450px' }}
            >
                <div className="p-fluid flex flex-column gap-3">
                    <Dropdown
                        value={selectedCourse}
                        options={courses}
                        onChange={e => onCourseSelect(e.value)}
                        optionLabel="name"
                        placeholder="בחר חוג"
                    />

                    <InputNumber
                        value={numOfMonths}
                        onValueChange={e => setNumOfMonths(e.value)}
                        min={1}
                        placeholder="מספר חודשים"
                    />

                    <InputNumber
                        value={discount}
                        onValueChange={e => setDiscount(e.value)}
                        min={0}
                        max={100}
                        suffix="%"
                        placeholder="הנחה"
                    />

                    <div className="flex align-items-center gap-2">
                        <Checkbox
                            inputId="transportation"
                            checked={transportation}
                            onChange={e => setTransportation(e.checked)}
                        />
                        <label htmlFor="transportation">הסעה</label>
                    </div>

                    <InputText
                        value={comments}
                        onChange={e => setComments(e.target.value)}
                        placeholder="הערות"
                    />

                    <div className="flex justify-end">
                        <Button
                            label={editCourse ? "עדכן חוג" : "הוסף חוג"}
                            onClick={saveCourse}
                            disabled={!selectedCourse}
                        />
                    </div>
                </div>
            </Dialog>
        </>
    )
}
