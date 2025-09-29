import { useEffect, useState } from 'react'
import { getOverview } from '../../api/visitor/getOverview';
import { BadgeCheck, ClipboardClock, OctagonX,  UserStar } from 'lucide-react';
import CardComponent from '../../components/UI/CardComponent';
import PieChartComponent from '../../components/UI/Chart/Piechart';
import VisitorsAreaChart from '../../components/UI/Chart/AreaChart';
import DashboardSkeleton from '../../components/skeleton/DashboardSkeleton';
import ReusableDateRangePicker from '../../components/UI/ReusableDateRangePicker';
import ButtonComponent from '../../components/UI/ButtonComponent';



const Overview = () => {
  const today = new Date();
  const [data, setData] = useState({
    cardMetrics: {
      totalVisitors: 0,
      pendingCount: 0,
      approvedCount: 0,
      rejectedCount: 0,
      checkoutCount:0,
      visitorInside:0
    },
    visitorPerDay: [],
    purposeCount: [],

  });

  const [filter, setFilter] = useState<{
    date: [Date, Date] | null;
    filterActive:boolean;
  }>({
    date: null,
    filterActive:false
  });




  const [loading, setLoading] = useState(false)



  const fetchData = async () => {
    try {
      setLoading(true)
      const dateArguments = filter?.date ?? [today , today]
      const response = await getOverview(dateArguments);
      if (response) {

        const { totalVisitors,
          pendingCount,
          approvedCount,
          rejectedCount,
          visitorPerDay,
          checkoutCount,
          visitorInside,
          purposeCount, } = response

        setData({
          cardMetrics: {
            totalVisitors,
            pendingCount,
            approvedCount,
            rejectedCount,
            checkoutCount,
            visitorInside,
          },
          visitorPerDay,
          purposeCount,
        })
        setLoading(false)
      }
    } catch (error) {
      console.log(error)
      setLoading(false)
    }
    finally {
      setLoading(false)

    }
  }

  useEffect(() => {
    fetchData()
  }, [filter.date]);


  const cardMetaConfig = {
    totalVisitors: {
      label: "Total Visitors",
      Icon: <UserStar />,
      count: data.cardMetrics.totalVisitors
    },
    pendingCount: {
      label: "Pending Count",
      Icon: <ClipboardClock />,
      count: data.cardMetrics.pendingCount
    },
    approvedCount: {
      label: "Approved Count",
      Icon: <BadgeCheck />,
      count: data.cardMetrics.approvedCount
    },
    rejectedCount: {
      label: "Rejected Count",
      Icon: <OctagonX />,
      count: data.cardMetrics.rejectedCount
    },
    visitorInside: {
      label: "Visitor Inside",
      Icon: <OctagonX />,
      count: data.cardMetrics.visitorInside
    },
    checkoutCount: {
      label: "Checkout Count",
      Icon: <BadgeCheck />,
      count: data.cardMetrics.checkoutCount
    },
 
  }

  const handleRefresh = () => {
   setFilter((prev)=>({
    ...prev,
    date:null,
    filterActive:false
   }))
  } 

  if (loading) return <DashboardSkeleton />;

  return (
    <>
  <div className="flex items-center gap-4 mb-4">
      <ReusableDateRangePicker
        // label="Select Date Range"
        value={filter?.date}
        onChange={(range) => {
          console.log(range)
          setFilter((prev)=>({
            ...prev,
            date:range,
            filterActive:true
          }));
        }}
        // error={!filter.date ? "Date range is required" : ""}
        placeholder="Choose a date range"
        // format="dd MMM yyyy hh:mm aa" // optional custom format
        showMeridiem
      /> 
      {
        filter?.filterActive && (

          <ButtonComponent label={"Refresh"} className="text-xs" onClick={handleRefresh} />
        )
      }

  </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {Object.entries(cardMetaConfig).map(([key, { label, Icon, count }]) => (
          <CardComponent key={key} Icon={Icon} label={label} count={count} />
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
        <div className="bg-white w-full gap-2 p-4 flex flex-col justify-between items-center rounded-lg">
          <label className='text-start w-full text-gray-800 text-shadow-gray-700 text-2xl font-semibold' >Total Visitor <span className='text-xs'> (Last 7 days)</span></label>
          <VisitorsAreaChart data={data.visitorPerDay} />
        </div>
        <div className="bg-white w-full flex  gap-6 p-4 flex-col justify-between items-center rounded-lg">
          <label className='text-start w-full text-gray-800 text-shadow-gray-700 text-2xl font-semibold' >
            Visit Purpose 
            <span className='text-xs'> (Last 7 days)</span>
            </label>
          <PieChartComponent data={data.purposeCount} />
        </div>
      </div>

    </>
  )
}

export default Overview