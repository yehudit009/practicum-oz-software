import "./App.css"
import React, { useState } from "react"
import type { Employee } from "./employeeInterface"
import EmployeesTable from "./componnents/EmployeeTable"
import { Heading, Button, Input, Checkbox, Stack, HStack, Drawer, DrawerBody, DrawerFooter, DrawerHeader, DrawerOverlay, DrawerContent, DrawerCloseButton, useDisclosure, useToast, } from "@chakra-ui/react"

function App() {
  const [currentEmployee, setCurrentEmployee] = useState<Employee | null>(null)
  const [name, setName] = useState("")
  const [role, setRole] = useState("")
  const [isActive, setIsActive] = useState(true)
  const [hasError, setHasError] = useState(false)

  const { isOpen, onOpen, onClose } = useDisclosure()
  const toast = useToast()
  const API_URL = "http://localhost:3000/employees"

  const openAddDrawer = () => {
    setCurrentEmployee(null)
    setName("")
    setRole("")
    setIsActive(true)
    onOpen()
  }

  const openEditDrawer = (emp: Employee) => {
    setCurrentEmployee(emp)
    setName(emp.name)
    setRole(emp.role)
    setIsActive(emp.isActive)
    onOpen()
  }

  const saveEmployee = async () => {
    try {
      if (currentEmployee) {
        const updated = { ...currentEmployee, name, role, isActive }
        await fetch(`${API_URL}/${currentEmployee.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(updated),
        })
        toast({
          title: "Employee updated.",
          description: `${name} was updated successfully.`,
          status: "success",
          duration: 3000,
          isClosable: true,
          position: "top-right",
        })
      } else {
        const newEmp = { name, role, isActive }
        await fetch(API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(newEmp),
        })
        toast({
          title: "Employee added.",
          description: `${name} was added successfully.`,
          status: "success",
          duration: 3000,
          isClosable: true,
          position: "top-right",
        })
      }
      onClose()
    } catch (error) {
      toast({
        title: "Error",
        description: `Failed to save employee. ${error}`,
        status: "error",
        duration: 3000,
        isClosable: true,
        position: "top-right",
      })
    }
  }

  const deleteEmployee = async (id: number) => {
    try {
      await fetch(`${API_URL}/${id}`, { method: "DELETE" })
    } catch (error) {
      toast({
        title: "Error",
        description: `Failed to delete employee. ${error}`,
        status: "error",
        duration: 3000,
        isClosable: true,
        position: "top-right",
      })
    }
  }

  return (
    <div className="App">
      <Heading mb={4}>Employees</Heading>
      {!hasError && (
        <HStack spacing={4} mb={4}>
          <Button colorScheme="teal" onClick={openAddDrawer}>
            Add Employee
          </Button>
        </HStack>
      )}

      <EmployeesTable
        apiUrl={API_URL}
        onEdit={openEditDrawer}
        onDelete={deleteEmployee}
        setHasError={setHasError}
      />

      {!hasError && (
        <Drawer placement="right" onClose={onClose} isOpen={isOpen} size="sm">
          <DrawerOverlay />
          <DrawerContent>
            <DrawerCloseButton />
            <DrawerHeader>{currentEmployee ? "Edit Employee" : "Add Employee"}</DrawerHeader>

            <DrawerBody>
              <Stack spacing={4}>
                <Input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
                <Input placeholder="Role" value={role} onChange={(e) => setRole(e.target.value)} />
                <Checkbox isChecked={isActive} onChange={(e) => setIsActive(e.target.checked)}>
                  Active
                </Checkbox>
              </Stack>
            </DrawerBody>

            <DrawerFooter>
              <Button colorScheme="teal" mr={3} onClick={saveEmployee}>
                Save
              </Button>
              <Button variant="outline" onClick={onClose}>
                Cancel
              </Button>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      )}
    </div>
  )
}

export default App
