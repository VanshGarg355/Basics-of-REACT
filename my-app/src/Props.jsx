// props = read-only properties that are shared between components. A parent component can send data to a child component.
// <Component key=value />


// propTypes = a mechanism that ensures that the passed value is of the correct datatype.
// age: PropTypes. number


// defaultProps = default values for props in case they are not passed from the parent component
// name : "Guest"

import PropTypes from 'prop-types';


// Student Component
function Student(props) {

    return (
        <div>

            <h1 style={{ color: 'blue', fontSize: '1em' }}>
                Student Name: {props.name}
            </h1>

            <h2 style={{ color: 'green', fontSize: '1em' }}>
                Student Age: {props.age}
            </h2>

            <h2 style={{ color: 'green', fontSize: '1em' }}>
                isStudent: {props.isStudent ? 'Yes' : 'No'}
            </h2>

        </div>
    );
}


// PROPTYPES: Define expected datatypes of props
Student.propTypes = {
    name: PropTypes.string,
    age: PropTypes.number,
    isStudent: PropTypes.bool
};


// DEFAULT PROPS: Define default values
Student.defaultProps = {
    name: "Guest",
    age: 10,
    isStudent: false
};  


// Export component to use in other files
export default Student;
