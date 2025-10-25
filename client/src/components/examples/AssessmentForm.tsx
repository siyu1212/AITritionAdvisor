import AssessmentForm from '../AssessmentForm';

export default function AssessmentFormExample() {
  return (
    <AssessmentForm 
      onSubmit={(data) => console.log('Form submitted:', data)} 
    />
  );
}
