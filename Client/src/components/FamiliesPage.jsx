import React, { useEffect, useState } from 'react'
import { Button } from 'primereact/button'
import { DataTable } from 'primereact/datatable'
import { Column } from 'primereact/column'
import { InputText } from 'primereact/inputtext'
import { Toolbar } from 'primereact/toolbar'
import FamilyDetailsDialog from './FamilyDetailsDialog'
import { FamiliesService } from '../services/api'

export default function FamiliesPage() {
  const [families, setFamilies] = useState([])
  const [loading, setLoading] = useState(false)
  const [filter, setFilter] = useState('')
  const [selectedFamily, setSelectedFamily] = useState(null)
  const [showDialog, setShowDialog] = useState(false)

  useEffect(() => { load() }, [])

  async function load() {
    setLoading(true)
    
    try {
      const res = await FamiliesService.getAll()
      setFamilies(res.data)
    } catch (err) {
      console.error(err)
    } finally { setLoading(false) }
  }

  function onSearch(e) { setFilter(e.target.value) }

  function openDetails(family) {
    setSelectedFamily(family)
    setShowDialog(true)
  }

  const filtered = families.filter(f => {
    if (!filter) return true
    const q = filter.toLowerCase()
    return (f.lastName || '').toLowerCase().includes(q) || (f.homePhone || '').toLowerCase().includes(q)
  })

  const left = () => (
    <div className="p-d-flex p-ai-center">
      <Button label="רענן" icon="pi pi-refresh" onClick={load} className="p-button-outlined" />
    </div>
  )

  const right = () => (
    <div className="p-d-flex p-ai-center">
      <span className="p-input-icon-left">
        <i className="pi pi-search" />
        <InputText value={filter} onChange={onSearch} placeholder="חפש משפחה..." />
      </span>
    </div>
  )

  return (
    <div className="page families-page">
      <Toolbar left={left} right={right} />

      <DataTable value={filtered} loading={loading} paginator rows={10} responsiveLayout="scroll" className="p-mt-3">
        <Column field="lastName" header="שם משפחה" sortable></Column>
        <Column
          header="כתובת"
          body={(rowData) => `${rowData.street || ''}  ${rowData.number || ''}`}
        />
        <Column field="homePhone" header="טלפון"></Column>
        <Column field="mobileFather" header="פלאפון אב"></Column>
        <Column field="mobileMother" header="פלאפון אם"></Column>

        <Column header="פעולות" body={(row) => <Button label="הצג" onClick={() => openDetails(row)} />} />
      </DataTable>

      {showDialog && selectedFamily && (
        <FamilyDetailsDialog family={selectedFamily} onHide={() => setShowDialog(false)} onRefresh={load} />
      )}
    </div>
  )
}
