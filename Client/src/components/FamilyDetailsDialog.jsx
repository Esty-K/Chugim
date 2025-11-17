import React, { useEffect, useState } from 'react'
import { Dialog } from 'primereact/dialog'
import { Button } from 'primereact/button'
import StudentsTable from './StudentsTable'
import { FamiliesService, StudentsService } from '../services/api'

export default function FamilyDetailsDialog({ family, onHide, onRefresh }) {
  const [details, setDetails] = useState(family)
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => { loadStudents() }, [family])

  async function loadStudents() {
    setLoading(true)
    try {
  console.log();
  
      const res = await StudentsService.getStudentsByFamilyId(family.familyId)
      setStudents(res.data)
    } catch (e) { console.error(e) }
    finally { setLoading(false) }
  }

  return (
    <Dialog header={`משפחה: ${details.lastName}`} visible modal style={{ width: '80vw' }} onHide={onHide} draggable={false} resizable={false}>
      <div className="family-details-grid">
        <div className="family-info">
          <p><strong>כתובת:</strong> {`${details.street} ${details.number}`}</p>
          <p><strong>טלפון:</strong> {details.homePhone}</p>
          <p><strong>פלאפון אב:</strong> {details.mobileFather}</p>
          <p><strong>פלאפון אם:</strong> {details.mobileMother}</p>
        </div>
        <div className="family-students">
          <h3>תלמידים</h3>
          <StudentsTable students={students} familyId={family.familyId} onStudentsChange={loadStudents} loading={loading} />
        </div>
      </div>
      <div className="p-d-flex p-jc-end p-mt-3">
        <Button label="סגור" onClick={onHide} className="p-button-secondary" />
      </div>
    </Dialog>
  )
}
