import Button from './Button'
import '../index.css'

interface HeaderProps {
    onAdd: () => void;
}

function Header({onAdd}: HeaderProps) {
    return(
        <header className='Header'>
            <h1>Погодная станция</h1>
            <Button variant='primary' onClick={onAdd}>
                + добавить
            </Button>
        </header>
    )
}

export default Header