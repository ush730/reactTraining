import React, {Component} from 'react';

class CreateContent extends Component {

    render(){
        console.log('ReadContent render');
        return(
            <article>
                <h2>Create</h2>
                <form action='create process' method='post'
                onSubmit={function(e){
                    e.preventDefault();
                    this.props.onSubmit(
                        e.target.title.value,
                        e.target.desc.value
                    )
                    // debugger;
                    // alert('submit!!');
                }.bind(this)}
                >
                    <p><input type='input' name='title'
                    placeholder='title'></input>
                    </p>
                    <p>
                        <textarea name='desc'
                                  placeholder='description'></textarea>
                    </p>
                    <p>
                        <input type='submit'></input>
                    </p>

                </form>

                {/* <h2>HTML</h2>
        HTML is HyperText Markup Language. */}
            </article>
        );
    }
}

export default CreateContent;