import { useEffect, useState } from 'react'
import TableComponent from '../../components/UI/Table/TableComponent';
import { getVisitor } from '../../api/visitor/getVisitor';
import dayjs from "dayjs";
import { useModal } from '../../context/hooks/ModalContextProvider';
import DetailsPage from './DetailsPage';
import { departmentOptions, purposeOfVisitOptions } from '../../constant/visitorMetaData';

const VisitorReport = () => {
  const { openModal  } = useModal();

  const getValue = (options: {label:string, value:string}[] ,value: string): string => {
    const option = options.find(opt => opt.value === value);
    return option ? option.label : value; // fallback to raw value if not found
  };

  const columns = [
    {
      title: "Visitor Name",
      dataIndex: "visitorName",
      key: "visitorName",
      render: (value: string, row: any) => (
        <>
          <span
            className={`absolute right-2 text-white text-center rounded w-12 top-2 text-[0.6rem]
            ${row.status === "approved" ? "bg-green-600" : ""}
            ${row.status === "pending" ? "bg-yellow-600" : ""}
            ${row.status === "rejected" ? "bg-red-600" : ""}
            ${row.status === "checkout" ? "bg-blue-400" : ""}
          `}
          >

            {row.status === "approved"
              ? "Approved"
              : row.status === "pending"
                ? "Pending"
                : row.status === "rejected"
                  ? "Rejected"
                  : row.status === "checkout"
                    ? "Checkout"
                    : null}
          </span>
          {value}
        </>
      ),
    },

    { title: 'Phone Number', dataIndex: 'phoneNumber', key: 'phoneNumber' },
    // { title: 'Email', dataIndex: 'email', key: 'email' },
    { title: 'Badge Number', dataIndex: 'badgeNumber', key: 'badgeNumber' },
    { title: 'Accompanying Visitors', dataIndex: 'numberOfAccompanyingVisitors', key: 'numberOfAccompanyingVisitors' },
    {
      title: 'Visitor Type', dataIndex: 'visitorType', key: 'visitorType', render: (value: string) =>
        value
          ? value.charAt(0).toUpperCase() + value.slice(1).toLowerCase()
          : "",
    },
    {
      title: 'Visitor Type (other)', dataIndex: 'visitorTypeOther', key: 'visitorTypeOther', render: (value: string) =>
        value
          ? value.charAt(0).toUpperCase() + value.slice(1).toLowerCase()
          : "",
    },
    { title: 'Address / Company', dataIndex: 'visitorAddressOrCompany', key: 'visitorAddressOrCompany' },
    {
      title: 'Purpose of Visit', dataIndex: 'purposeOfVisit', key: 'purposeOfVisit',  render: (value: string) => getValue(purposeOfVisitOptions,value),
    },
    {
      title: 'Purpose of Visit (other)', dataIndex: 'purposeOfVisitOther', key: 'purposeOfVisitOther', render: (value: string) =>
        value
          ? value.charAt(0).toUpperCase() + value.slice(1).toLowerCase()
          : "",
    },
    {
      title: 'Whom to Meet', dataIndex: 'whomToMeet', key: 'whomToMeet', render: (value: string) =>
        value
          ? value.charAt(0).toUpperCase() + value.slice(1).toLowerCase()
          : "",
    },
    {
      title: 'Department', dataIndex: 'department', key: 'department',render: (value: string) => getValue(departmentOptions,value),
    
    },
    {
      title: 'Department (other)', dataIndex: 'departmentOther', key: 'departmentOther', render: (value: string) =>
        value
          ? value.charAt(0).toUpperCase() + value.slice(1).toLowerCase()
          : "",
    },
    {
      title: 'Sub-Department', dataIndex: 'subDepartment', key: 'subDepartment', render: (value: string) =>
        value
          ? value?.charAt(0).toUpperCase() + value.slice(1).toLowerCase()
          : "",
    },
    {
      title: "Check-In Time",
      dataIndex: "checkInTime",
      key: "checkInTime",
      render: (value: any) => (
        <span
          className=" px-[0.5px] md:px-2 rounded font-medium text-xs md:text-sm"
          style={{
            backgroundColor: "white",
            color: "#000", // example: Tailwind blue-600
          }}
        >
          {dayjs(value).format("YYYY-MM-DD HH:mm:ss")}
        </span>
      ),
    },
    {
      title: 'Check-Out Time', dataIndex: 'checkOutTime', key: 'checkOutTime', render: (value: any) => (

        value && (

          <span
            className=" px-[0.5px] md:px-2 rounded font-medium text-xs md:text-sm"
            style={{
              backgroundColor: "white",
              color: "#000", // example: Tailwind blue-600
            }}
          >{
              dayjs(value).format("YYYY-MM-DD HH:mm:ss")
            }
          </span>
        )

      ),
    },
    // { title: 'Status', dataIndex: 'status', key: 'status' },

  ];

  const [data, setData] = useState({
    data: [],
    total: 0,
    totalPages: 0
  });


  const [loading, setLoading] = useState(false)
  const fetchData = async () => {
    try {
      setLoading(true)
      const response = await getVisitor();
      if (response) {
        setData({
          data: response?.data,
          total: response.total,
          totalPages: response?.totalPages
        })
        setLoading(false)
      }
    } catch (error) {
      console.log(error)
    }
    finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, []);

  const handlePaginationChange = async (page: number, pageSize: number, filter: any) => {
    try {
      setLoading(true)
      console.log(filter)
      const response = await getVisitor({ page, pageSize, filter });
      if (response) {
        setLoading(false)
        setData({
          data: response?.data,
          total: response.total,
          totalPages: response?.totalPages
        })
      }
    } catch (error) {
      console.log(error)
    }
    finally {
      setLoading(false)
    }
  };

  const rowClick = (row:any) =>{
    openModal(
      <DetailsPage row={row}/>,
      "top",
    
    )
  }

  return (
    <>

      <TableComponent title="Visitor Report" columns={columns} data={data.data} total={data.total} totalPages={data.totalPages} onPaginationChange={handlePaginationChange} loading={loading}
      onRowClick={rowClick}
      />
    </>
  )
}

export default VisitorReport