import ButtonComponent from '../ButtonComponent';

type CategoryFormProps = {
    setStep: (step: number) => void; // step is a number
    setActiveCategory: (category: string) => void;
  }

const CategoryForm = ({setStep , setActiveCategory}:CategoryFormProps) => {

const nextStep = () => {
    setStep(2); // Call with a number
  }

  return (
    <div className="flex flex-col text-center items-center gap-4  bg-white  rounded">
    <h1 className='text-lg font-semibold'>Select Visitor Type</h1>
    <div className="flex flex-col gap-6 w-full md:w-1/4 justify-center">

      <ButtonComponent label={'Visitor'} onClick={() => {
        setActiveCategory("visitor");
        nextStep();

      }} />
      <ButtonComponent label={"Candidate"} onClick={() => {
        setActiveCategory("candidate");
        nextStep();

      }} />
    </div>
  </div>  )
}

export default CategoryForm